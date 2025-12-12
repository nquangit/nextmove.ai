'use client';

import { useState, useCallback, useMemo } from 'react';
import { Chess, Move, Square } from 'chess.js';

export type GameMode = 'ai' | 'human' | 'assistant';
export type PlayerColor = 'w' | 'b';
export type GameStatus = 
  | 'setup'
  | 'playing' 
  | 'check' 
  | 'checkmate' 
  | 'stalemate' 
  | 'draw' 
  | 'threefold' 
  | 'insufficient' 
  | 'fifty-move'
  | 'resigned'
  | 'timeout';

export type GameEndReason = 'checkmate' | 'stalemate' | 'threefold' | 'insufficient' | 'fifty-move' | 'resigned' | 'timeout' | 'draw';

export interface GameState {
  fen: string;
  pgn: string;
  turn: PlayerColor;
  isGameOver: boolean;
  status: GameStatus;
  lastMove: { from: string; to: string } | null;
  moveHistory: string[];
  inCheck: boolean;
  winner: PlayerColor | null;
  endReason: GameEndReason | null;
}

export interface UseChessGameOptions {
  initialFen?: string;
}

export interface UseChessGameReturn {
  game: Chess;
  gameState: GameState;
  makeMove: (from: string, to: string, promotion?: string) => Move | null;
  undoMove: () => boolean;
  undoMoves: (count: number) => boolean;
  resetGame: (fen?: string) => void;
  getLegalMoves: (square: Square) => string[];
  isLegalMove: (from: string, to: string) => boolean;
  getPieceAt: (square: Square) => { type: string; color: PlayerColor } | null;
  resignGame: (loser: PlayerColor) => void;
  terminateGame: (reason: 'timeout', loser: PlayerColor) => void;
}

function getGameStatus(game: Chess): GameStatus {
  if (game.isCheckmate()) return 'checkmate';
  if (game.isStalemate()) return 'stalemate';
  if (game.isThreefoldRepetition()) return 'threefold';
  if (game.isInsufficientMaterial()) return 'insufficient';
  if (game.isDraw()) return 'fifty-move';
  if (game.inCheck()) return 'check';
  return 'playing';
}

export function useChessGame(options: UseChessGameOptions = {}): UseChessGameReturn {
  const { initialFen } = options;
  
  const [game] = useState(() => new Chess(initialFen));
  const [updateCounter, setUpdateCounter] = useState(0);
  const [manualGameEnd, setManualGameEnd] = useState<{
    status: 'resigned' | 'timeout';
    winner: PlayerColor;
  } | null>(null);
  
  // Force re-render when game state changes
  const forceUpdate = useCallback(() => {
    setUpdateCounter(c => c + 1);
  }, []);
  
  const gameState: GameState = useMemo(() => {
    // This dependency on updateCounter ensures we recalculate when game changes
    void updateCounter;
    
    const history = game.history();
    const lastMoveNotation = history[history.length - 1];
    let lastMove: { from: string; to: string } | null = null;
    
    if (history.length > 0) {
      const moves = game.history({ verbose: true });
      const last = moves[moves.length - 1];
      if (last) {
        lastMove = { from: last.from, to: last.to };
      }
    }
    
  // Check for manual game end (resignation/timeout)
    if (manualGameEnd) {
      return {
        fen: game.fen(),
        pgn: game.pgn(),
        turn: game.turn() as PlayerColor,
        isGameOver: true,
        status: manualGameEnd.status,
        lastMove,
        moveHistory: history,
        inCheck: game.inCheck(),
        winner: manualGameEnd.winner,
        endReason: manualGameEnd.status,
      };
    }
    
    const status = getGameStatus(game);
    const isGameOver = game.isGameOver();
    
    // Determine winner for natural game endings
    let winner: PlayerColor | null = null;
    let endReason: GameEndReason | null = null;
    
    if (isGameOver) {
      if (status === 'checkmate') {
        // In checkmate, the player whose turn it is has lost
        winner = game.turn() === 'w' ? 'b' : 'w';
        endReason = 'checkmate';
      } else if (['stalemate', 'threefold', 'insufficient', 'fifty-move'].includes(status)) {
        endReason = status as GameEndReason;
        // Draw - no winner
      }
    }
    
    return {
      fen: game.fen(),
      pgn: game.pgn(),
      turn: game.turn() as PlayerColor,
      isGameOver,
      status,
      lastMove,
      moveHistory: history,
      inCheck: game.inCheck(),
      winner,
      endReason,
    };
  }, [game, updateCounter, manualGameEnd]);
  
  const makeMove = useCallback((from: string, to: string, promotion?: string): Move | null => {
    try {
      const move = game.move({ from, to, promotion: promotion || 'q' });
      if (move) {
        forceUpdate();
        return move;
      }
      return null;
    } catch {
      return null;
    }
  }, [game, forceUpdate]);
  
  const undoMove = useCallback((): boolean => {
    const move = game.undo();
    if (move) {
      forceUpdate();
      return true;
    }
    return false;
  }, [game, forceUpdate]);
  
  const undoMoves = useCallback((count: number): boolean => {
    let success = true;
    for (let i = 0; i < count; i++) {
      if (!game.undo()) {
        success = false;
        break;
      }
    }
    forceUpdate();
    return success;
  }, [game, forceUpdate]);
  
  const resetGame = useCallback((fen?: string) => {
    game.reset();
    if (fen) {
      game.load(fen);
    }
    setManualGameEnd(null);
    forceUpdate();
  }, [game, forceUpdate]);
  
  const resignGame = useCallback((loser: PlayerColor) => {
    const winner = loser === 'w' ? 'b' : 'w';
    setManualGameEnd({ status: 'resigned', winner });
  }, []);
  
  const terminateGame = useCallback((reason: 'timeout', loser: PlayerColor) => {
    const winner = loser === 'w' ? 'b' : 'w';
    setManualGameEnd({ status: reason, winner });
  }, []);
  
  const getLegalMoves = useCallback((square: Square): string[] => {
    const moves = game.moves({ square, verbose: true });
    return moves.map(m => m.to);
  }, [game]);
  
  const isLegalMove = useCallback((from: string, to: string): boolean => {
    const moves = game.moves({ square: from as Square, verbose: true });
    return moves.some(m => m.to === to);
  }, [game]);
  
  const getPieceAt = useCallback((square: Square): { type: string; color: PlayerColor } | null => {
    const piece = game.get(square);
    if (!piece) return null;
    return { type: piece.type, color: piece.color as PlayerColor };
  }, [game]);
  
  return {
    game,
    gameState,
    makeMove,
    undoMove,
    undoMoves,
    resetGame,
    getLegalMoves,
    isLegalMove,
    getPieceAt,
    resignGame,
    terminateGame,
  };
}
