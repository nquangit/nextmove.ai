'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { Chessboard } from 'react-chessboard';
import { Square } from 'chess.js';
import { toJpeg } from 'html-to-image';
import { useChessGame, PlayerColor } from '../hooks/useChessGame';
import { useStockfish } from '../hooks/useStockfish';
import { useMoveAnalysis } from '../hooks/useMoveAnalysis';
import { useChessTimer } from '../hooks/useChessTimer';
import { useChessSound } from '../hooks/useChessSound';
import { useBoardAnnotations } from '../hooks/useBoardAnnotations';
import { useLiveGemini } from '../hooks/useLiveGemini';
import { useGeminiChat, BoardContext, GeminiSettings, toolDeclarations, SYSTEM_PROMPT } from '../hooks/useGeminiChat';
import { useSecureStorage } from '../hooks/useSecureStorage';
import { GameControls } from './GameControls';
import { MoveHistory } from './MoveHistory';
import { PlayerBar } from './PlayerBar';
import { GameConfig } from './GameModeModal';
import { ConfirmModal } from './ConfirmModal';
import { GameOverOverlay } from './GameOverOverlay';
import { AIChatBox } from './AIChatBox';
import { APIKeyModal } from './APIKeyModal';

interface ChessGameProps {
  config: GameConfig;
  onBackToMenu: () => void;
  onNewGame: () => void;
  onResignComplete?: () => void;
}

interface PromotionState {
  from: string;
  to: string;
}

export function ChessGame({ config, onBackToMenu, onNewGame, onResignComplete }: ChessGameProps) {
  const { mode, humanColor, aiDepth, timeControl } = config;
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
  } = useChessGame();
  
  const {
    isReady: stockfishReady,
    isThinking,
    error: stockfishError,
    getBestMove,
    getEvaluation,
  } = useStockfish({ defaultDepth: aiDepth });
  
  const { playSound } = useChessSound(true);
  
  const {
    lastMoveRating,
    analyzeMove,
    moveHistory: analysisHistory,
    settings: analysisSettings,
    clearHistory,
  } = useMoveAnalysis();
  
  // Board annotations for AI suggestions
  const {
    arrows,
    highlights,
    addArrow,
    addHighlight,
    clearAll: clearAnnotations,
    getCustomArrows,
    getCustomSquareStyles: getAnnotationStyles,
  } = useBoardAnnotations();
  
  // AI Chat state
  const { retrieveAndDecrypt, hasStoredKey } = useSecureStorage();
  const [geminiApiKey, setGeminiApiKey] = useState<string | null>(null);
  const [geminiSettings, setGeminiSettings] = useState<GeminiSettings>({ model: 'gemini-2.5-flash' });
  const [showAPIKeyModal, setShowAPIKeyModal] = useState(false);
  const [isLiveMode, setIsLiveMode] = useState(false);

  // Volume ref for visualizer (avoids re-renders)
  const volumeRef = useRef<number>(0);
  const handleVolumeChange = useCallback((level: number) => {
    volumeRef.current = level;
  }, []);

  // Live API Hook
  const liveGemini = useLiveGemini({
    apiKey: geminiApiKey,
    model: 'gemini-2.5-flash-native-audio-preview-09-2025',
    onToolCall: async (name, args) => {
        console.log('Live Tool Call:', name, args);
        if (name === 'drawArrow') {
            const { from, to, color } = args;
            console.log('Drawing arrow:', from, to, color);
            addArrow(from as string, to as string, color as string);
        } else if (name === 'highlightSquare') {
            addHighlight(args.square as string, args.color as string);
        } else if (name === 'clearAnnotations') {
            clearAnnotations();
        } else if (name === 'movePiece') {
            // makeChessMove logic if approved
        }
    },
    systemInstruction: SYSTEM_PROMPT,
    tools: toolDeclarations as any,
    onVolumeChange: handleVolumeChange
  });



  const toggleLiveMode = useCallback(() => {
      setIsLiveMode(prev => !prev);
  }, []);
  
  // Load API key on mount
  useEffect(() => {
    const loadApiKey = async () => {
      if (hasStoredKey()) {
        const key = await retrieveAndDecrypt();
        if (key) setGeminiApiKey(key);
      }
    };
    loadApiKey();
  }, [hasStoredKey, retrieveAndDecrypt]);
  
  // Gemini chat hook
  const {
    messages: chatMessages,
    isThinking: isChatThinking,
    error: chatError,
    sendMessage: sendChatMessage,
    clearHistory: clearChatHistory,
    isConfigured: isChatConfigured,
  } = useGeminiChat(geminiApiKey, geminiSettings, {
    drawArrow: addArrow,
    highlightSquare: addHighlight,
    clearAnnotations,
  });
  
  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null);
  const [legalMoves, setLegalMoves] = useState<string[]>([]);
  const [promotionPending, setPromotionPending] = useState<PromotionState | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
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
  
  const { fen, pgn, turn, isGameOver, status, lastMove, moveHistory, winner, endReason } = gameState;
  const previousFenRef = useRef<string>(fen);
  
  const isHumanTurn = !isAiMode || turn === humanColor;

  // Keep AI updated with board state changes in Live Mode
  useEffect(() => {
    if (isLiveMode && liveGemini.isConnected) {
        const captureAndSend = async () => {
             // Clear prev annotations
             clearAnnotations();

             const lastMoveColor = turn === 'w' ? 'Black' : 'White';
             const lastMoveString = lastMove ? `${lastMove.from}${lastMove.to}` : 'None';
             
             // Capture Board Image
             try {
                const boardElement = document.getElementById('chessboard-container');
                console.log('Board Element:', boardElement);
                if (boardElement) {
                    const dataUrl = await toJpeg(boardElement, {
                        quality: 0.6,
                        // Ensure we capture the whole board
                        width: boardElement.offsetWidth,
                        height: boardElement.offsetHeight
                    });
                    const base64Image = dataUrl.split(',')[1];
                    console.log('Sending Live Context Image');
                    liveGemini.sendImage(base64Image, 'image/jpeg');
                }
             } catch (err) {
                 console.error('Failed to capture board:', err);
             }

             // Only send text prompt (which triggers AI response) on USER's turn
             if (turn === humanColor) {
                  // User's turn - Send analysis request
                  const contextMessage = `SYSTEM_UPDATE: Opponent (${lastMoveColor}) moved ${lastMoveString}. Current PGN: ${pgn}. 
                  I have sent you a screenshot of the current board. Please ANALYZE the opponent's move (explain threats/intent) and suggest the best counter-moves for ${turn === 'w' ? 'White' : 'Black'}.`;
                  
                  console.log('Sending Live Context Update:', contextMessage);
                  liveGemini.sendText(contextMessage);
             }
             // On AI turn: We sent the image via realtimeInput (silent), no text = no response triggered
        };
        captureAndSend();
    }
  }, [fen, pgn, turn, isLiveMode, liveGemini.isConnected, liveGemini.sendText, liveGemini.sendImage, humanColor, lastMove, clearAnnotations]);

  // Effect to toggle connection
  useEffect(() => {
    if (isLiveMode && !liveGemini.isConnected && !liveGemini.isRecording && !liveGemini.error) {
        liveGemini.connect();
    } else if (!isLiveMode && liveGemini.isConnected) {
        liveGemini.disconnect();
    }
  }, [isLiveMode, liveGemini]);
  
  // Responsive board size - fills available height
  const [boardSize, setBoardSize] = useState(520);
  
  useEffect(() => {
    const updateBoardSize = () => {
      // Available width accounting for side panels (~500px total + gaps)
      const availableWidth = window.innerWidth - 560;
      // Use nearly full viewport height minus navbar (~60px)
      const availableHeight = window.innerHeight - 80;
      // Take the smaller dimension to keep it square, with limits
      const size = Math.min(availableWidth, availableHeight, 700);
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
        e.returnValue = 'You have an active game in progress. Are you sure you want to leave?';
        return e.returnValue;
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isGameOver, moveHistory.length]);
  
  // Wrapped makeMove that triggers analysis
  const makeMove = useCallback(async (from: string, to: string, promotion?: string) => {
    const fenBefore = gameState.fen;
    const movingColor = gameState.turn;
    
    const result = makeChessMove(from, to, promotion);
    
    // Play appropriate sound based on move type
    if (result) {
      if (result.san.includes('#')) {
        playSound('gameEnd'); // Checkmate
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
    }
    
    if (result && analysisSettings.enabled && analysisSettings.autoAnalyze && stockfishReady) {
      setIsAnalyzing(true);
      // Get the new FEN after the move
      // We need to wait a tick for the state to update
      setTimeout(async () => {
        try {
          await analyzeMove(
            fenBefore,
            gameState.fen,
            result.san,
            from,
            to,
            movingColor === 'w',
            getEvaluation
          );
        } catch (e) {
          console.error('Analysis failed:', e);
        }
        setIsAnalyzing(false);
      }, 50);
    }
    
    // Switch timer after move
    if (result && timerEnabled) {
      switchTimerPlayer(true);
    }
    
    return result;
  }, [gameState.fen, gameState.turn, makeChessMove, analysisSettings, stockfishReady, analyzeMove, getEvaluation, timerEnabled, switchTimerPlayer, playSound]);
  
  // AI makes a move when it's AI's turn
  useEffect(() => {
    if (!isAiMode || isGameOver || !stockfishReady || isThinking || isAnalyzing) return;
    if (turn === humanColor) return;
    
    const makeAiMove = async () => {
      const bestMove = await getBestMove(fen);
      if (bestMove && bestMove.length >= 4) {
        // Add random delay after getting best move for more natural feel
        const randomDelay = 300 + Math.random() * 700; // 300-1000ms
        await new Promise(resolve => setTimeout(resolve, randomDelay));
        
        const from = bestMove.substring(0, 2);
        const to = bestMove.substring(2, 4);
        const promotion = bestMove.length > 4 ? bestMove[4] : undefined;
        makeMove(from, to, promotion);
      }
    };
    
    const timer = setTimeout(makeAiMove, 200);
    return () => clearTimeout(timer);
  }, [isAiMode, isGameOver, stockfishReady, isThinking, isAnalyzing, turn, humanColor, fen, getBestMove, makeMove]);
  
  // Start timer when first move is made
  useEffect(() => {
    if (timerEnabled && moveHistory.length === 1 && !timerState.isRunning) {
      setActivePlayer('b'); // After white's first move, it's black's turn
      startTimer();
    }
  }, [timerEnabled, moveHistory.length, timerState.isRunning, setActivePlayer, startTimer]);
  
  // Pause timer on game over
  useEffect(() => {
    if (isGameOver && timerEnabled) {
      pauseTimer();
    }
  }, [isGameOver, timerEnabled, pauseTimer]);
  
  // Handle piece selection for move highlighting
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSquareClick = useCallback(({ square }: { piece?: any; square: string }) => {
    if (!isHumanTurn || isThinking || isGameOver || isAnalyzing) return;
    
    const sq = square as Square;
    
    if (selectedSquare) {
      const moves = getLegalMoves(selectedSquare);
      if (moves.includes(sq)) {
        const rank = sq[1];
        if ((turn === 'w' && rank === '8') || (turn === 'b' && rank === '1')) {
          const fromSquare = selectedSquare;
          const toSquare = sq;
          const legalMovesToSquare = getLegalMoves(fromSquare);
          if (legalMovesToSquare.includes(toSquare)) {
            setPromotionPending({ from: fromSquare, to: toSquare });
            setSelectedSquare(null);
            setLegalMoves([]);
            return;
          }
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
  }, [isHumanTurn, isThinking, isGameOver, isAnalyzing, selectedSquare, getLegalMoves, makeMove, turn]);
  
  // Handle drag and drop
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handlePieceDrop = useCallback(({ sourceSquare, targetSquare }: { piece: any; sourceSquare: string; targetSquare: string | null }): boolean => {
    if (!isHumanTurn || isThinking || isGameOver || isAnalyzing || !targetSquare) return false;
    
    const rank = targetSquare[1];
    if ((turn === 'w' && rank === '8') || (turn === 'b' && rank === '1')) {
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
  }, [isHumanTurn, isThinking, isGameOver, isAnalyzing, turn, getLegalMoves, makeMove]);
  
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
    // Actually resign the game - sets game to over state
    resignGame(humanColor);
  }, [resignGame, humanColor]);

  const handleRematch = useCallback(() => {
    resetGame();
    resetTimer();
    clearHistory();
  }, [resetGame, resetTimer, clearHistory]);
  
  const handleUndo = useCallback(() => {
    if (isAiMode) {
      undoMoves(2);
    } else {
      undoMove();
    }
  }, [isAiMode, undoMove, undoMoves]);
  
  const handleResign = useCallback(() => {
    onBackToMenu();
  }, [onBackToMenu]);
  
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
    const fenBoard = fen.split(' ')[0];
    const kingChar = turn === 'w' ? 'K' : 'k';
    let file = 0;
    let rank = 8;
    
    for (const char of fenBoard) {
      if (char === '/') {
        rank--;
        file = 0;
      } else if (/\d/.test(char)) {
        file += parseInt(char);
      } else {
        if (char === kingChar) {
          const kingSquare = String.fromCharCode(97 + file) + rank;
          customSquareStyles[kingSquare] = {
            ...customSquareStyles[kingSquare],
            background: 'rgba(255, 0, 0, 0.5)',
          };
        }
        file++;
      }
    }
  }

  return (
    <div className="chess-game">
      {/* Left: Game Controls */}
      <div className="game-left">
        <GameControls
          turn={turn}
          status={status}
          isThinking={isThinking}
          canUndo={moveHistory.length > 0}
          isAiMode={isAiMode}
          humanColor={humanColor}
          lastMoveRating={lastMoveRating}
          onUndo={handleUndo}
          onResign={handleResignClick}
        />
      </div>
      
      {/* Center: Chess Board with Player Bars */}
      <div className="board-section">
        {/* Opponent's bar (top) */}
        <PlayerBar
          player={humanColor === 'w' ? 'b' : 'w'}
          name={isAiMode ? 'Stockfish AI' : (humanColor === 'w' ? 'Black' : 'White')}
          timerState={timerState}
          formatTime={formatTime}
          timerEnabled={timerEnabled}
          isActive={turn !== humanColor}
        />
        
        <div id="chessboard-container" className="board-wrapper" style={{ width: boardSize, height: boardSize }}>
          {stockfishError && (
            <div className="stockfish-error">
              ⚠️ {stockfishError}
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
              arrows: arrows.map(a => ({
                startSquare: a.from,
                endSquare: a.to,
                color: a.color || 'green',
              })) as any,
              allowDragging: isHumanTurn && !isThinking && !isGameOver && !isAnalyzing,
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
                <p>Promote pawn to:</p>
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
              title="Resign Game?"
              message="Are you sure you want to resign? You will lose this game."
              confirmText="Resign"
              cancelText="Cancel"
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
          name={isAiMode ? 'You' : (humanColor === 'w' ? 'White' : 'Black')}
          timerState={timerState}
          formatTime={formatTime}
          timerEnabled={timerEnabled}
          isActive={turn === humanColor}
        />
      </div>
      
      {/* Right: Move History + AI Chat */}
      <div className="right-panel">
        <MoveHistory moves={analysisHistory} />
        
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
            boardContext={{
              fen,
              turn,
              moveHistory,
              isCheck: status === 'check',
              isCheckmate: status === 'checkmate',
              isStalemate: status === 'stalemate',
              legalMoves: [],
              lastMove: lastMove ? { from: lastMove.from, to: lastMove.to } : undefined,
            }}
            isLiveMode={isLiveMode}
            onToggleLiveMode={toggleLiveMode}
            volumeRef={volumeRef}
            liveStatus={{
                isConnected: liveGemini.isConnected,
                isRecording: liveGemini.isRecording,
                error: liveGemini.error
            }}
          />
        )}
      </div>
      
      {/* API Key Modal */}
      {showAPIKeyModal && (
        <APIKeyModal
          isOpen={showAPIKeyModal}
          onClose={() => setShowAPIKeyModal(false)}
          onKeyConfigured={(key) => setGeminiApiKey(key)}
          currentModel={geminiSettings.model}
          onModelChange={(model) => setGeminiSettings({ model })}
        />
      )}
    </div>
  );
}

