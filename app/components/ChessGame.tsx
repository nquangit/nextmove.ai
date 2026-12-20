'use client';

import { useState, useCallback, useEffect, useRef, useMemo } from 'react';
import { Chessboard } from 'react-chessboard';
import { Chess, Square } from 'chess.js';
import { useChessGame, PlayerColor } from '../hooks/useChessGame';
import { useStockfish, EngineLine } from '../hooks/useStockfish';
import { useMoveAnalysis, AnalysisSettings, MoveAnalysis } from '../hooks/useMoveAnalysis';
import { useChessTimer } from '../hooks/useChessTimer';
import { useChessSound } from '../hooks/useChessSound';
import { useBoardAnnotations } from '../hooks/useBoardAnnotations';
import { useAIChat } from '../hooks/useAIChat';
import { loadAISettings, getApiKey, AISettings } from '../utils/aiConfig';
import { useTranslation } from '../contexts/LanguageContext';
import { pvToSan, formatPawns } from '../utils/chessFormat';
import { GameControls } from './GameControls';
import { MoveHistory } from './MoveHistory';
import { PlayerBar } from './PlayerBar';
import { GameConfig } from './GameModeModal';
import { ConfirmModal } from './ConfirmModal';
import { GameOverOverlay } from './GameOverOverlay';
import { AIChatBox } from './AIChatBox';
import { APIKeyModal } from './APIKeyModal';
import { EngineInsights } from './EngineInsights';
import { useOpponentThreat } from '../hooks/useOpponentThreat';
import { describeMove, describeThreat } from '../utils/opponentIntent';

interface ChessGameProps {
  config: GameConfig;
  analysisSettings: AnalysisSettings;
  onBackToMenu: () => void;
  onNewGame: () => void;
}

interface PromotionState {
  from: string;
  to: string;
}

const COACH_LINES = 3;
const COACH_DEPTH = 18; // ~1.2s for 3 lines with Stockfish 19 lite
const HINT_ARROW_COLOR = 'rgba(37, 99, 235, 0.8)'; // engine hint: blue, distinct from the coach's arrows
const THREAT_ARROW_COLOR = 'rgba(220, 38, 38, 0.75)'; // opponent's threat: red

// English on purpose: this text goes to the LLM, not the UI
function formatLineScore(line: EngineLine): string {
  if (line.isMate) {
    return line.mateIn! > 0 ? `mate in ${line.mateIn}` : `gets mated in ${Math.abs(line.mateIn!)}`;
  }
  return formatPawns(line)!;
}

export function ChessGame({ config, analysisSettings, onBackToMenu, onNewGame }: ChessGameProps) {
  const { t } = useTranslation();
  const { mode, humanColor, aiDepth, aiSkill, aiRandomTop, timeControl, startFen } = config;
  const isAiMode = mode === 'ai' || mode === 'assistant';
  const isAssistantMode = mode === 'assistant';

  const {
    gameState,
    makeMove: makeChessMove,
    undoMove,
    undoMoves,
    resetGame,
    getLegalMoves,
    resignGame,
    terminateGame,
  } = useChessGame({ initialFen: startFen });

  // Two workers: the opponent's search never cancels or delays move analysis / coach lookups
  const engine = useStockfish({ defaultDepth: aiDepth, skillLevel: aiSkill });
  const analyzer = useStockfish({ defaultDepth: analysisSettings.analysisDepth });
  const { getTopLines } = analyzer; // stable callback; the analyzer object itself changes every render
  const { isThinking, isReady: engineReady, getBestMove, getTopLines: getEngineTopLines, stopCalculation } = engine;

  const { playSound } = useChessSound(true);

  const {
    lastMoveRating,
    analyzeMove,
    analyses,
    clearHistory,
  } = useMoveAnalysis(analysisSettings);

  // Board annotations for AI suggestions
  const {
    arrows,
    addArrow,
    addHighlight,
    clearAll: clearAnnotations,
    getCustomSquareStyles: getAnnotationStyles,
  } = useBoardAnnotations();

  // AI coach state (ChessGame only mounts client-side, after a mode is picked)
  const [aiSettings, setAiSettings] = useState<AISettings>(() => loadAISettings());
  const [aiApiKey, setAiApiKey] = useState<string | null>(() => getApiKey(loadAISettings().providerId));
  const [showAPIKeyModal, setShowAPIKeyModal] = useState(false);

  const { fen, turn, isGameOver, status, lastMove, moveHistory, moves, winner, endReason } = gameState;

  // Engine facts for the coach: top lines plus the verdict on the last move
  const analysesRef = useRef<Record<number, MoveAnalysis>>({});

  const getEngineContext = useCallback(async (positionFen: string): Promise<string | null> => {
    const lines = await getTopLines(positionFen, COACH_LINES, COACH_DEPTH);
    if (!lines || lines.length === 0) return null;

    const parts = [
      `Stockfish top lines (depth ${COACH_DEPTH}, scores in pawns from the side to move's view):`,
      ...lines.map((line, i) => `${i + 1}. ${pvToSan(positionFen, line.pv.slice(0, 6))} (${formatLineScore(line)})`),
    ];

    // Last two plies: the user's move and the opponent's reply. Read from the ref, not state:
    // the analyzer queue has finished these analyses by now, but React may not have re-rendered yet.
    if (moves.length > 0 && moves[moves.length - 1].after === positionFen) {
      for (const ply of [moves.length - 2, moves.length - 1]) {
        const analysis = ply >= 0 ? analysesRef.current[ply] : undefined;
        if (!analysis) continue;
        const who = moves[ply].color === 'w' ? 'White' : 'Black';
        const best = analysis.bestMove ? pvToSan(moves[ply].before, [analysis.bestMove]) : null;
        parts.push(
          `${who}'s move ${analysis.move} was rated "${analysis.rating}" (lost ${analysis.cpLoss} centipawns)` +
          (best && best !== analysis.move ? `; engine preferred ${best}.` : '.')
        );
      }
    }
    return parts.join('\n');
  }, [getTopLines, moves]);

  const aiTools = useMemo(() => ({
    drawArrow: addArrow,
    highlightSquare: addHighlight,
    clearAnnotations,
  }), [addArrow, addHighlight, clearAnnotations]);

  const {
    messages: chatMessages,
    isThinking: isChatThinking,
    error: chatError,
    sendMessage: sendChatMessage,
    clearHistory: clearChatHistory,
    isConfigured: isChatConfigured,
  } = useAIChat({
    settings: aiSettings,
    apiKey: aiApiKey,
    tools: aiTools,
    getEngineContext,
  });

  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null);
  const [legalMoves, setLegalMoves] = useState<string[]>([]);
  const [promotionPending, setPromotionPending] = useState<PromotionState | null>(null);
  const [showResignConfirm, setShowResignConfirm] = useState(false);

  // Chess timer
  const handleTimeExpired = useCallback((player: PlayerColor) => {
    terminateGame('timeout', player);
  }, [terminateGame]);

  const {
    timerState,
    startTimer,
    pauseTimer,
    resetTimer,
    switchPlayer: switchTimerPlayer,
    setActivePlayer,
    formatTime,
    isEnabled: timerEnabled,
  } = useChessTimer({
    initialTime: timeControl.initialTime,
    increment: timeControl.increment,
    onTimeExpired: handleTimeExpired,
  });

  const isHumanTurn = !isAiMode || turn === humanColor;

  // Latest position for async callbacks (the AI's search resolves after renders)
  const liveRef = useRef({ fen, isGameOver });
  useEffect(() => {
    liveRef.current = { fen, isGameOver };
  }, [fen, isGameOver]);

  // Responsive board size - fills available height
  const [boardSize, setBoardSize] = useState(520);

  useEffect(() => {
    const updateBoardSize = () => {
      // Below 1000px the panels stack (see globals.css), so the board takes the full width
      // clientWidth, not innerWidth: on mobile innerWidth grows with any horizontal overflow
      const width = document.documentElement.clientWidth;
      if (width <= 1000) {
        const gutter = width <= 640 ? 16 : 64; // page + game padding
        setBoardSize(Math.min(width - gutter, 640));
        return;
      }
      // Side panels next to the board (widths match the .chess-game grid in globals.css)
      const side = width >= 1400 ? 240 + Math.min(520, width * 0.28) : 220 + 320;
      // Height: navbar + both player bars + gaps take ~230px
      const size = Math.min(width - side - 64, window.innerHeight - 230, 760);
      setBoardSize(Math.max(350, size));
    };

    updateBoardSize();
    window.addEventListener('resize', updateBoardSize);
    return () => window.removeEventListener('resize', updateBoardSize);
  }, []);

  // Warn before leaving page during active game
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (!isGameOver && moveHistory.length > 0) {
        e.preventDefault();
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isGameOver, moveHistory.length]);

  // Wrapped makeMove that triggers analysis
  const makeMove = useCallback((from: string, to: string, promotion?: string) => {
    const ply = moves.length;
    const result = makeChessMove(from, to, promotion);
    if (!result) return null;

    // Play appropriate sound based on move type
    if (result.san.includes('#')) {
      playSound('gameEnd');
    } else if (result.san.includes('+')) {
      playSound('check');
    } else if (result.san.includes('O-O')) {
      playSound('castle');
    } else if (result.san.includes('=')) {
      playSound('promote');
    } else if (result.captured) {
      playSound('capture');
    } else {
      playSound('move');
    }

    // Coach arrows describe the previous position
    clearAnnotations();

    if (analysisSettings.enabled && analysisSettings.autoAnalyze) {
      analyzeMove(ply, result.before, result.after, result.san, from, to, analyzer.getEvaluation)
        .then(analysis => { if (analysis) analysesRef.current[ply] = analysis; });
    }

    if (timerEnabled) {
      switchTimerPlayer(true);
    }

    return result;
  }, [moves.length, makeChessMove, playSound, clearAnnotations, analysisSettings, analyzeMove, analyzer.getEvaluation, timerEnabled, switchTimerPlayer]);

  // AI makes a move when it's AI's turn. One request per position: re-renders while the
  // engine is busy must not queue a second search for the same FEN.
  const aiRequestedFenRef = useRef<string | null>(null);
  useEffect(() => {
    if (!isAiMode || isGameOver || !engineReady || turn === humanColor) return;
    if (aiRequestedFenRef.current === fen) return;
    aiRequestedFenRef.current = fen;

    (async () => {
      let bestMove: string | null;
      if (aiRandomTop) {
        const candidates = (await getEngineTopLines(fen, aiRandomTop) ?? []).map(l => l.pv[0]).filter(Boolean);
        bestMove = candidates[Math.floor(Math.random() * candidates.length)] ?? null;
      } else {
        bestMove = await getBestMove(fen);
      }
      // Random delay for a more natural feel
      await new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 700));
      // The position may have changed meanwhile (undo, rematch, resign)
      if (!bestMove || liveRef.current.fen !== fen || liveRef.current.isGameOver) return;
      makeMove(bestMove.slice(0, 2), bestMove.slice(2, 4), bestMove[4]);
    })();
  }, [isAiMode, isGameOver, engineReady, getBestMove, getEngineTopLines, aiRandomTop, turn, humanColor, fen, makeMove]);

  // Start timer when first move is made
  useEffect(() => {
    if (timerEnabled && moveHistory.length === 1 && !timerState.isRunning) {
      setActivePlayer(turn); // side to move after the first move (Black, unless a custom start)
      startTimer();
    }
  }, [timerEnabled, moveHistory.length, timerState.isRunning, setActivePlayer, startTimer, turn]);

  // Pause timer on game over
  useEffect(() => {
    if (isGameOver && timerEnabled) {
      pauseTimer();
    }
  }, [isGameOver, timerEnabled, pauseTimer]);

  const canInteract = isHumanTurn && !isThinking && !isGameOver;

  // Engine hint for the human's turn: best move arrow + top lines (no API key needed)
  const showHint = analysisSettings.showBestMove && isHumanTurn && !isGameOver;
  const [hint, setHint] = useState<{ fen: string; lines: EngineLine[] } | null>(null);
  // Depend on the stable callback, not the `analyzer` object (a new object every render)
  useEffect(() => {
    if (!showHint) return;
    let cancelled = false;
    getTopLines(fen, COACH_LINES, analysisSettings.analysisDepth).then(lines => {
      if (!cancelled && lines) setHint({ fen, lines });
    });
    return () => { cancelled = true; };
  }, [showHint, getTopLines, fen, analysisSettings.analysisDepth]);
  const activeHint = showHint && hint?.fen === fen ? hint : null;
  const hintMove = activeHint?.lines[0]?.pv[0];

  // What the opponent would play if it were their turn again, and what their last move does
  const threatLine = useOpponentThreat(getTopLines, fen, showHint, analysisSettings.analysisDepth);
  const threatInCheck = status === 'check';
  const threat = useMemo(
    () => (activeHint && threatLine ? describeThreat(fen, activeHint.lines[0], threatLine) : null),
    [activeHint, threatLine, fen],
  );
  const threatMove = threat?.significant ? threat.uci : undefined;
  const opponentLast = showHint ? moves[moves.length - 1] : undefined;
  const opponentMove = useMemo(
    () => (opponentLast ? describeMove(opponentLast.before, opponentLast.from + opponentLast.to + (opponentLast.promotion ?? '')) : null),
    [opponentLast],
  );

  // The human's most recent move, for the insights panel
  const lastHumanPly = (() => {
    for (let ply = moves.length - 1; ply >= 0; ply--) {
      if (!isAiMode || moves[ply].color === humanColor) return ply;
    }
    return -1;
  })();

  const boardContext = {
    fen,
    turn,
    moveHistory,
    isCheck: status === 'check',
    isCheckmate: status === 'checkmate',
    isStalemate: status === 'stalemate',
    lastMove: lastMove ?? undefined,
  };

  // Auto coach: once per position, when it is the human's turn again after a move
  const autoCoachFenRef = useRef<string | null>(null);
  useEffect(() => {
    if (!analysisSettings.autoCoach || !isAssistantMode || !isChatConfigured) return;
    if (!isHumanTurn || isGameOver || moves.length === 0 || isChatThinking) return;
    if (autoCoachFenRef.current === fen) return;
    autoCoachFenRef.current = fen;
    sendChatMessage(t('aiAssistant.autoPrompt'), boardContext);
  });

  // Handle piece selection for move highlighting
  const handleSquareClick = useCallback(({ square }: { square: string }) => {
    if (!canInteract) return;

    const sq = square as Square;

    if (selectedSquare) {
      const moves = getLegalMoves(selectedSquare);
      if (moves.includes(sq)) {
        const rank = sq[1];
        const isPawn = isPawnAt(fen, selectedSquare);
        if (isPawn && ((turn === 'w' && rank === '8') || (turn === 'b' && rank === '1'))) {
          setPromotionPending({ from: selectedSquare, to: sq });
          setSelectedSquare(null);
          setLegalMoves([]);
          return;
        }

        makeMove(selectedSquare, sq);
        setSelectedSquare(null);
        setLegalMoves([]);
        return;
      }

      if (selectedSquare === sq) {
        setSelectedSquare(null);
        setLegalMoves([]);
        return;
      }
    }

    const moves = getLegalMoves(sq);
    if (moves.length > 0) {
      setSelectedSquare(sq);
      setLegalMoves(moves);
    } else {
      setSelectedSquare(null);
      setLegalMoves([]);
    }
  }, [canInteract, selectedSquare, getLegalMoves, makeMove, turn, fen]);

  // Handle drag and drop
  const handlePieceDrop = useCallback(({ sourceSquare, targetSquare }: { sourceSquare: string; targetSquare: string | null }): boolean => {
    if (!canInteract || !targetSquare) return false;

    const rank = targetSquare[1];
    const isPawn = isPawnAt(fen, sourceSquare);
    if (isPawn && ((turn === 'w' && rank === '8') || (turn === 'b' && rank === '1'))) {
      const moves = getLegalMoves(sourceSquare as Square);
      if (moves.includes(targetSquare)) {
        setPromotionPending({ from: sourceSquare, to: targetSquare });
        return false;
      }
    }

    const result = makeMove(sourceSquare, targetSquare);
    setSelectedSquare(null);
    setLegalMoves([]);
    return result !== null;
  }, [canInteract, turn, fen, getLegalMoves, makeMove]);

  const handlePromotion = useCallback((piece: string) => {
    if (!promotionPending) return;
    makeMove(promotionPending.from, promotionPending.to, piece);
    setPromotionPending(null);
  }, [promotionPending, makeMove]);

  const handleResignClick = useCallback(() => {
    setShowResignConfirm(true);
  }, []);

  const handleResignConfirm = useCallback(() => {
    setShowResignConfirm(false);
    // Local 2-player: the side to move is the one resigning
    resignGame(isAiMode ? humanColor : turn);
  }, [resignGame, isAiMode, humanColor, turn]);

  const handleRematch = useCallback(() => {
    aiRequestedFenRef.current = null;
    stopCalculation();
    resetGame(startFen);
    resetTimer();
    clearHistory();
    analysesRef.current = {};
    autoCoachFenRef.current = null;
    clearAnnotations();
    clearChatHistory();
  }, [stopCalculation, resetGame, startFen, resetTimer, clearHistory, clearAnnotations, clearChatHistory]);

  const handleUndo = useCallback(() => {
    aiRequestedFenRef.current = null;
    stopCalculation();
    clearAnnotations();
    if (isAiMode) {
      // While the AI is still to move only the human's last move is taken back
      undoMoves(turn === humanColor ? 2 : 1);
    } else {
      undoMove();
    }
  }, [stopCalculation, clearAnnotations, isAiMode, turn, humanColor, undoMove, undoMoves]);

  // Custom square styles for highlighting
  const customSquareStyles: Record<string, React.CSSProperties> = {};

  if (selectedSquare) {
    customSquareStyles[selectedSquare] = {
      background: 'rgba(255, 255, 0, 0.4)',
    };
  }

  legalMoves.forEach(square => {
    customSquareStyles[square] = {
      background: 'radial-gradient(circle, rgba(0, 0, 0, 0.2) 25%, transparent 25%)',
    };
  });

  if (lastMove) {
    customSquareStyles[lastMove.from] = {
      ...customSquareStyles[lastMove.from],
      background: 'rgba(155, 199, 0, 0.41)',
    };
    customSquareStyles[lastMove.to] = {
      ...customSquareStyles[lastMove.to],
      background: 'rgba(155, 199, 0, 0.41)',
    };
  }

  if (status === 'check' || status === 'checkmate') {
    const kingSquare = findKing(fen, turn);
    if (kingSquare) {
      customSquareStyles[kingSquare] = {
        ...customSquareStyles[kingSquare],
        background: 'rgba(255, 0, 0, 0.5)',
      };
    }
  }

  const colorName = (color: PlayerColor) => color === 'w' ? t('gameMode.white') : t('gameMode.black');

  return (
    <div className="chess-game">
      {/* Left: Game Controls */}
      <div className="game-left">
        <GameControls
          turn={turn}
          status={status}
          isThinking={isThinking}
          canUndo={moveHistory.length > 0 && !isGameOver}
          isAiMode={isAiMode}
          humanColor={humanColor}
          lastMoveRating={lastMoveRating}
          onUndo={handleUndo}
          onResign={handleResignClick}
        />

        {showHint && (
          <EngineInsights
            fen={fen}
            lines={activeHint?.lines ?? null}
            opponentMove={opponentMove}
            threat={{ inCheck: threatInCheck, info: threat }}
            lastMove={lastHumanPly >= 0 ? {
              san: moves[lastHumanPly].san,
              before: moves[lastHumanPly].before,
              analysis: analyses[lastHumanPly],
            } : undefined}
          />
        )}
      </div>

      {/* Center: Chess Board with Player Bars */}
      <div className="board-section">
        {/* Opponent's bar (top) */}
        <PlayerBar
          player={humanColor === 'w' ? 'b' : 'w'}
          name={isAiMode ? t('game.stockfishAI') : colorName(humanColor === 'w' ? 'b' : 'w')}
          timerState={timerState}
          formatTime={formatTime}
          timerEnabled={timerEnabled}
          isActive={turn !== humanColor}
        />

        <div id="chessboard-container" className="board-wrapper" style={{ width: boardSize, height: boardSize }}>
          {engine.error && (
            <div className="stockfish-error">
              ⚠️ {engine.error}
            </div>
          )}

          <Chessboard
            options={{
              position: fen,
              onPieceDrop: handlePieceDrop,
              onSquareClick: handleSquareClick,
              boardOrientation: humanColor === 'b' ? 'black' : 'white',
              squareStyles: {
                ...customSquareStyles,
                ...getAnnotationStyles(),
              },
              arrows: [
                ...arrows.map(a => ({
                  startSquare: a.from,
                  endSquare: a.to,
                  color: a.color || 'green',
                })),
                // Skip the hint when the coach already drew the same move
                ...(hintMove && !arrows.some(a => a.from === hintMove.slice(0, 2) && a.to === hintMove.slice(2, 4))
                  ? [{ startSquare: hintMove.slice(0, 2), endSquare: hintMove.slice(2, 4), color: HINT_ARROW_COLOR }]
                  : []),
                ...(threatMove
                  ? [{ startSquare: threatMove.slice(0, 2), endSquare: threatMove.slice(2, 4), color: THREAT_ARROW_COLOR }]
                  : []),
              ],
              allowDragging: canInteract,
              boardStyle: {
                borderRadius: '8px',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
              },
              darkSquareStyle: { backgroundColor: '#779556' },
              lightSquareStyle: { backgroundColor: '#ebecd0' },
            }}
          />

          {promotionPending && (
            <div className="promotion-modal">
              <div className="promotion-content">
                <p>{t('game.promoteTo')}</p>
                <div className="promotion-pieces">
                  {['q', 'r', 'b', 'n'].map(piece => (
                    <button
                      key={piece}
                      className="promotion-piece"
                      onClick={() => handlePromotion(piece)}
                    >
                      {turn === 'w' ?
                        { q: '♕', r: '♖', b: '♗', n: '♘' }[piece] :
                        { q: '♛', r: '♜', b: '♝', n: '♞' }[piece]
                      }
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {showResignConfirm && (
            <ConfirmModal
              title={t('confirm.resignGame')}
              message={t('confirm.resignMessage')}
              confirmText={t('common.resign')}
              cancelText={t('common.cancel')}
              variant="danger"
              onConfirm={handleResignConfirm}
              onCancel={() => setShowResignConfirm(false)}
            />
          )}

          <GameOverOverlay
            isVisible={isGameOver}
            winner={winner}
            endReason={endReason}
            humanColor={isAiMode ? humanColor : undefined}
            onRematch={handleRematch}
            onNewGame={onNewGame}
            onGoHome={onBackToMenu}
          />
        </div>

        {/* Your bar (bottom) */}
        <PlayerBar
          player={humanColor}
          name={isAiMode ? t('game.you') : colorName(humanColor)}
          timerState={timerState}
          formatTime={formatTime}
          timerEnabled={timerEnabled}
          isActive={turn === humanColor}
        />
      </div>

      {/* Right: Move History + AI Chat */}
      <div className="right-panel">
        <MoveHistory moves={moves} analyses={analyses} />

        {/* AI Chat Box - Only in Assistant mode */}
        {isAssistantMode && (
          <AIChatBox
            messages={chatMessages}
            isThinking={isChatThinking}
            error={chatError}
            isConfigured={isChatConfigured}
            onSendMessage={sendChatMessage}
            onClearHistory={clearChatHistory}
            onOpenSettings={() => setShowAPIKeyModal(true)}
            boardContext={boardContext}
          />
        )}
      </div>

      {/* AI settings modal */}
      {showAPIKeyModal && (
        <APIKeyModal
          isOpen={showAPIKeyModal}
          onClose={() => setShowAPIKeyModal(false)}
          settings={aiSettings}
          onSave={(settings, key) => {
            setAiSettings(settings);
            setAiApiKey(key);
          }}
        />
      )}
    </div>
  );
}

// Only pawns promote; other pieces reaching the last rank must not open the picker
function isPawnAt(fen: string, square: string): boolean {
  return new Chess(fen).get(square as Square)?.type === 'p';
}

function findKing(fen: string, color: PlayerColor): string | null {
  const kingChar = color === 'w' ? 'K' : 'k';
  const rows = fen.split(' ')[0].split('/');
  for (let r = 0; r < 8; r++) {
    let file = 0;
    for (const char of rows[r]) {
      if (/\d/.test(char)) {
        file += parseInt(char);
      } else {
        if (char === kingChar) return String.fromCharCode(97 + file) + (8 - r);
        file++;
      }
    }
  }
  return null;
}
