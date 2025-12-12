'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { Chessboard } from 'react-chessboard';
import { Square } from 'chess.js';
import { useChessGame, PlayerColor } from '../hooks/useChessGame';
import { useStockfish } from '../hooks/useStockfish';
import { useMoveAnalysis } from '../hooks/useMoveAnalysis';
import { useChessTimer } from '../hooks/useChessTimer';
import { useChessSound } from '../hooks/useChessSound';
import { GameControls } from './GameControls';
import { MoveHistory } from './MoveHistory';
import { PlayerBar } from './PlayerBar';
import { GameConfig } from './GameModeModal';
import { ConfirmModal } from './ConfirmModal';
import { GameOverOverlay } from './GameOverOverlay';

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
  const isAiMode = mode === 'ai';
  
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
  
  const { fen, turn, isGameOver, status, lastMove, moveHistory, winner, endReason } = gameState;
  const previousFenRef = useRef<string>(fen);
  
  const isHumanTurn = !isAiMode || turn === humanColor;
  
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
        
        <div className="board-wrapper" style={{ width: boardSize, height: boardSize }}>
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
              squareStyles: customSquareStyles,
              arePiecesDraggable: isHumanTurn && !isThinking && !isGameOver && !isAnalyzing,
              boardWidth: boardSize,
              boardStyle: {
                borderRadius: '8px',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
              },
              darkSquareStyle: { backgroundColor: '#779556' },
              lightSquareStyle: { backgroundColor: '#ebecd0' },
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
            } as any}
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
      
      {/* Right: Move History */}
      <MoveHistory moves={analysisHistory} />
    </div>
  );
}

