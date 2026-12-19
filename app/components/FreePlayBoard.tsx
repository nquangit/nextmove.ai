'use client';

import { useMemo, useState, type JSX } from 'react';
import {
  Chessboard,
  ChessboardProvider,
  SparePiece,
  fenStringToPositionObject,
  type PieceDropHandlerArgs,
  type PositionDataType,
} from 'react-chessboard';
import { Chess, validateFen } from 'chess.js';
import { Bot, Clipboard, Eraser, FlipHorizontal2, RotateCcw, Upload } from 'lucide-react';
import { useTranslation } from '../contexts/LanguageContext';
import styles from './FreePlayBoard.module.css';

type Side = 'w' | 'b';
type Orientation = 'white' | 'black';

const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const PIECES = ['P', 'N', 'B', 'R', 'Q', 'K'] as const;

function hasPiece(position: PositionDataType, square: string, pieceType: string): boolean {
  return position[square]?.pieceType === pieceType;
}

export function positionToFen(position: PositionDataType, sideToMove: Side): string {
  const ranks: string[] = [];

  for (let rank = 8; rank >= 1; rank--) {
    let row = '';
    let empty = 0;

    for (const file of 'abcdefgh') {
      const pieceType = position[`${file}${rank}`]?.pieceType;
      if (!pieceType) {
        empty++;
        continue;
      }

      if (empty) {
        row += empty;
        empty = 0;
      }

      const piece = pieceType[1];
      row += pieceType[0] === 'w' ? piece : piece.toLowerCase();
    }

    ranks.push(row + (empty || ''));
  }

  let castling = '';
  if (hasPiece(position, 'e1', 'wK')) {
    if (hasPiece(position, 'h1', 'wR')) castling += 'K';
    if (hasPiece(position, 'a1', 'wR')) castling += 'Q';
  }
  if (hasPiece(position, 'e8', 'bK')) {
    if (hasPiece(position, 'h8', 'bR')) castling += 'k';
    if (hasPiece(position, 'a8', 'bR')) castling += 'q';
  }

  return `${ranks.join('/')} ${sideToMove} ${castling || '-'} - 0 1`;
}

function parseSandboxFen(fen: string): { position: PositionDataType; sideToMove: Side } | null {
  const fields = fen.trim().split(/\s+/);
  if (fields.length !== 6 || !/^[wb]$/.test(fields[1])) return null;
  if (!/^(-|K?Q?k?q?)$/.test(fields[2]) || !/^(-|[a-h][36])$/.test(fields[3])) return null;
  if (!/^\d+$/.test(fields[4]) || !/^[1-9]\d*$/.test(fields[5])) return null;

  const ranks = fields[0].split('/');
  if (ranks.length !== 8) return null;
  if (!ranks.every((rank) => /^[prnbqkPRNBQK1-8]+$/.test(rank)
    && !/\d\d/.test(rank)
    && [...rank].reduce((total, char) => total + (/\d/.test(char) ? Number(char) : 1), 0) === 8)) {
    return null;
  }

  return {
    position: fenStringToPositionObject(fields[0], 8, 8),
    sideToMove: fields[1] as Side,
  };
}

function PieceTray({ color, label }: { color: Side; label: string }): JSX.Element {
  return (
    <div className={styles.tray} aria-label={label}>
      <span className={styles.trayLabel}>{label}</span>
      <div className={styles.trayPieces}>
        {PIECES.map((piece) => (
          <div className={styles.sparePiece} key={`${color}${piece}`}>
            <SparePiece pieceType={`${color}${piece}`} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function FreePlayBoard({
  onPlayFromPosition,
}: {
  onPlayFromPosition: (fen: string) => void;
}): JSX.Element {
  const { t } = useTranslation();
  const [position, setPosition] = useState<PositionDataType>(() =>
    fenStringToPositionObject(START_FEN, 8, 8));
  const [sideToMove, setSideToMove] = useState<Side>('w');
  const [orientation, setOrientation] = useState<Orientation>('white');
  const [fenInput, setFenInput] = useState(START_FEN);
  const [error, setError] = useState<string | null>(null);
  const fen = useMemo(() => positionToFen(position, sideToMove), [position, sideToMove]);

  const resetPosition = () => {
    setPosition(fenStringToPositionObject(START_FEN, 8, 8));
    setSideToMove('w');
    setFenInput(START_FEN);
    setError(null);
  };

  const handlePieceDrop = ({ piece, sourceSquare, targetSquare }: PieceDropHandlerArgs): boolean => {
    if (!targetSquare) {
      if (!piece.isSparePiece) {
        setPosition((current) => {
          const next = { ...current };
          delete next[sourceSquare];
          return next;
        });
        setError(null);
      }
      return true;
    }

    setPosition((current) => {
      const next = { ...current };
      if (!piece.isSparePiece) delete next[sourceSquare];
      next[targetSquare] = { pieceType: piece.pieceType };
      return next;
    });
    setError(null);
    return true;
  };

  const loadFen = () => {
    const parsed = parseSandboxFen(fenInput);
    if (!parsed) {
      setError(t('freePlay.invalidFen'));
      return;
    }

    setPosition(parsed.position);
    setSideToMove(parsed.sideToMove);
    setError(null);
  };

  const playFromPosition = () => {
    const validation = validateFen(fen);
    if (!validation.ok) {
      setError(`${t('freePlay.invalidPosition')} ${validation.error ?? ''}`.trim());
      return;
    }

    try {
      const game = new Chess(fen);
      const otherSide = sideToMove === 'w' ? 'b' : 'w';
      const otherKing = game.findPiece({ type: 'k', color: otherSide })[0];
      if (otherKing && game.isAttacked(otherKing, sideToMove)) {
        setError(`${t('freePlay.invalidPosition')} ${t('freePlay.opponentInCheck')}`);
        return;
      }
      if (game.isGameOver()) {
        setError(t('freePlay.gameOver'));
        return;
      }
    } catch (caught) {
      const detail = caught instanceof Error ? caught.message : '';
      setError(`${t('freePlay.invalidPosition')} ${detail}`.trim());
      return;
    }

    setError(null);
    onPlayFromPosition(fen);
  };

  return (
    <ChessboardProvider
      options={{
        id: 'free-play-board',
        position,
        boardOrientation: orientation,
        onPieceDrop: handlePieceDrop,
        allowDragOffBoard: true,
        allowDrawingArrows: false,
        showAnimations: false,
        boardStyle: { borderRadius: '8px' },
        darkSquareStyle: { backgroundColor: '#779556' },
        lightSquareStyle: { backgroundColor: '#ebecd0' },
      }}
    >
      <section className={styles.layout} aria-label={t('freePlay.title')}>
        <div className={styles.boardColumn}>
          <PieceTray color="b" label={t('freePlay.blackPieces')} />
          <div className={styles.board}>
            <Chessboard />
          </div>
          <PieceTray color="w" label={t('freePlay.whitePieces')} />
        </div>

        <div className={styles.controls}>
          <h2 className={styles.title}>{t('freePlay.title')}</h2>

          <div className={styles.toolbar}>
            <button className="btn-secondary" type="button" onClick={resetPosition}>
              <RotateCcw size={18} aria-hidden="true" />
              {t('freePlay.initialPosition')}
            </button>
            <button
              className="btn-secondary"
              type="button"
              onClick={() => { setPosition({}); setError(null); }}
            >
              <Eraser size={18} aria-hidden="true" />
              {t('freePlay.clearBoard')}
            </button>
            <button
              className="btn-secondary"
              type="button"
              onClick={() => setOrientation((current) => current === 'white' ? 'black' : 'white')}
            >
              <FlipHorizontal2 size={18} aria-hidden="true" />
              {t('freePlay.flipBoard')}
            </button>
          </div>

          <fieldset className={styles.sidePicker}>
            <legend>{t('freePlay.sideToMove')}</legend>
            <label>
              <input
                type="radio"
                name="free-play-side"
                value="w"
                checked={sideToMove === 'w'}
                onChange={() => { setSideToMove('w'); setError(null); }}
              />
              {t('freePlay.white')}
            </label>
            <label>
              <input
                type="radio"
                name="free-play-side"
                value="b"
                checked={sideToMove === 'b'}
                onChange={() => { setSideToMove('b'); setError(null); }}
              />
              {t('freePlay.black')}
            </label>
          </fieldset>

          <div className={styles.fenGroup}>
            <label htmlFor="free-play-current-fen">{t('freePlay.currentFen')}</label>
            <div className={styles.inputRow}>
              <input id="free-play-current-fen" value={fen} readOnly spellCheck={false} />
              <button
                className="btn-secondary"
                type="button"
                onClick={() => { void navigator.clipboard.writeText(fen).catch(() => undefined); }}
              >
                <Clipboard size={18} aria-hidden="true" />
                {t('freePlay.copy')}
              </button>
            </div>
          </div>

          <div className={styles.fenGroup}>
            <label htmlFor="free-play-fen-input">{t('freePlay.fenInput')}</label>
            <div className={styles.inputRow}>
              <input
                id="free-play-fen-input"
                value={fenInput}
                onChange={(event) => setFenInput(event.target.value)}
                onKeyDown={(event) => { if (event.key === 'Enter') loadFen(); }}
                placeholder={t('freePlay.fenPlaceholder')}
                spellCheck={false}
              />
              <button className="btn-secondary" type="button" onClick={loadFen}>
                <Upload size={18} aria-hidden="true" />
                {t('freePlay.load')}
              </button>
            </div>
          </div>

          {error && <p className={styles.error} role="alert">{error}</p>}

          <button className={`btn-primary ${styles.playButton}`} type="button" onClick={playFromPosition}>
            <Bot size={20} aria-hidden="true" />
            {t('freePlay.playWithAi')}
          </button>
        </div>
      </section>
    </ChessboardProvider>
  );
}
