'use client';

import { Fragment, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import { Chessboard, type PieceDropHandlerArgs } from 'react-chessboard';
import { Chess } from 'chess.js';
import {
  ArrowLeft, Bot, ChevronFirst, ChevronLast, ChevronLeft, ChevronRight, FlipHorizontal2, Lightbulb, RotateCcw,
} from 'lucide-react';
import { useTranslation } from '../contexts/LanguageContext';
import { TIME_PRESETS } from '../hooks/useChessTimer';
import type { GameConfig } from '../components/GameModeModal';
import { parseLine } from './lessons/pgn';
import type { Lesson } from './lessons';
import styles from './learn.module.css';

const START_FEN = new Chess().fen();
const LAST_MOVE = 'rgba(255, 213, 79, 0.45)';
const HINT_COLOR = 'rgba(37, 99, 235, 0.8)';
const LESSON_ARROW = 'rgba(34, 197, 94, 0.85)';

interface Step {
  san: string;
  glyph?: string;
  note?: string;
  from: string;
  to: string;
  fen: string;
  color: 'w' | 'b';
  number: number;
}

// Plies a variation shares with the main line reuse the main line's comments.
function buildLine(startFen: string, pgn: string, main?: Step[]) {
  const parsed = parseLine(pgn);
  const game = new Chess(startFen);
  const steps: Step[] = [];
  let shared = Boolean(main);
  for (const [i, m] of parsed.moves.entries()) {
    const number = game.moveNumber();
    const move = game.move(m.san); // lesson data is validated by scripts/check-lessons.mjs
    shared = shared && main?.[i]?.san === move.san;
    const fallback = shared ? main?.[i] : undefined;
    steps.push({
      san: move.san,
      glyph: m.glyph ?? fallback?.glyph,
      note: m.note ?? fallback?.note,
      from: move.from,
      to: move.to,
      fen: game.fen(),
      color: move.color,
      number,
    });
  }
  return { note: parsed.note, steps };
}

const moveLabel = (s: Step) => `${s.number}${s.color === 'w' ? '.' : '...'} ${s.san}${s.glyph ?? ''}`;

export function LessonViewer({ lesson }: { lesson: Lesson }) {
  const { t } = useTranslation();
  const router = useRouter();
  const startFen = lesson.fen ?? START_FEN;
  const side = lesson.side ?? 'w';

  const lines = useMemo(() => {
    if (!lesson.lines.length) return [];
    const main = buildLine(startFen, lesson.lines[0].pgn);
    return lesson.lines.map((l, i) => (i === 0 ? main : buildLine(startFen, l.pgn, main.steps)));
  }, [lesson, startFen]);

  const [lineIdx, setLineIdx] = useState(0);
  const [ply, setPly] = useState(0);
  const [practice, setPractice] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [hint, setHint] = useState(false);
  const [flipped, setFlipped] = useState(false);

  const steps = lines[lineIdx]?.steps ?? [];
  const last = ply > 0 ? steps[ply - 1] : undefined;
  const next = steps[ply] as Step | undefined;
  const fen = last?.fen ?? startFen;
  const done = ply >= steps.length;
  const hasBoard = lines.length > 0 || Boolean(lesson.fen || lesson.arrows);

  const restart = (idx: number, mode: boolean) => {
    setLineIdx(idx);
    setPly(0);
    setPractice(mode);
    setFeedback(null);
    setHint(false);
  };

  // practice: the opponent's moves play themselves
  useEffect(() => {
    if (!practice || !next || next.color === side) return;
    const id = setTimeout(() => setPly((p) => p + 1), 600);
    return () => clearTimeout(id);
  }, [practice, next, side]);

  useEffect(() => {
    if (practice || !steps.length) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input, textarea, select')) return;
      if (e.key === 'ArrowRight') setPly((p) => Math.min(p + 1, steps.length));
      else if (e.key === 'ArrowLeft') setPly((p) => Math.max(p - 1, 0));
      else if (e.key === 'Home') setPly(0);
      else if (e.key === 'End') setPly(steps.length);
      else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [practice, steps.length]);

  const onPieceDrop = ({ sourceSquare, targetSquare }: PieceDropHandlerArgs) => {
    if (!practice || !next || next.color !== side || !targetSquare) return false;
    if (sourceSquare === next.from && targetSquare === next.to) {
      setPly((p) => p + 1);
      setFeedback('correct');
      setHint(false);
      return true;
    }
    setFeedback('wrong');
    return false;
  };

  const playFromHere = () => {
    const config: GameConfig = {
      mode: 'ai',
      humanColor: new Chess(fen).turn(),
      aiDepth: 8,
      aiSkill: 8,
      startFen: fen,
      timeControl: TIME_PRESETS[0],
    };
    sessionStorage.setItem('gameConfig', JSON.stringify(config));
    router.push('/play');
  };

  const arrows = [
    ...(!practice && ply === 0 ? lesson.arrows ?? [] : []).map((a) => ({
      startSquare: a.slice(0, 2),
      endSquare: a.slice(2, 4),
      color: LESSON_ARROW,
    })),
    ...(practice && hint && next ? [{ startSquare: next.from, endSquare: next.to, color: HINT_COLOR }] : []),
  ];

  const sideName = side === 'w' ? t('learn.white') : t('learn.black');
  const practiceStatus = done
    ? t('learn.done')
    : feedback === 'wrong'
      ? t('learn.wrong')
      : next?.color === side
        ? `${feedback === 'correct' ? `${t('learn.correct')} ` : ''}${t('learn.yourTurn')}`
        : '…';

  const header = (
    <header className={styles.lessonHeader}>
      <Link href="/learn" className={styles.back}>
        <ArrowLeft size={16} aria-hidden="true" /> {t('learn.backToList')}
      </Link>
      <div className={styles.cardMeta}>
        <span className={styles.badge}>{t(`learn.categories.${lesson.category}`)}</span>
        <span className={`${styles.badge} ${styles[`level${lesson.level}`]}`}>{t(`learn.levels.${lesson.level}`)}</span>
        {lesson.category === 'openings' && <span className={styles.badge}>{t(`learn.playAs.${side}`)}</span>}
      </div>
      <h1>{lesson.title}</h1>
      {lesson.tag && <p className={styles.tag}>{lesson.tag}</p>}
    </header>
  );

  const intro = (
    <div className={styles.prose}>
      <ReactMarkdown>{lesson.intro}</ReactMarkdown>
    </div>
  );

  const ideas = lesson.ideas?.length ? (
    <section>
      <h2 className={styles.panelTitle}>{t('learn.keyIdeas')}</h2>
      <ul className={styles.ideas}>
        {lesson.ideas.map((idea) => <li key={idea}>{idea}</li>)}
      </ul>
    </section>
  ) : null;

  if (!hasBoard) {
    return (
      <div className={styles.textLesson}>
        {header}
        {intro}
        {ideas}
      </div>
    );
  }

  return (
    <>
      {header}
      <div className={styles.lessonLayout}>
        <div className={styles.boardCol}>
          <div className={styles.board}>
            <Chessboard
              options={{
                id: 'lesson-board',
                position: fen,
                boardOrientation: (side === 'w') !== flipped ? 'white' : 'black',
                onPieceDrop,
                allowDragging: practice && next?.color === side,
                arrows,
                squareStyles: last ? { [last.from]: { background: LAST_MOVE }, [last.to]: { background: LAST_MOVE } } : {},
                boardStyle: { borderRadius: '8px' },
                darkSquareStyle: { backgroundColor: '#779556' },
                lightSquareStyle: { backgroundColor: '#ebecd0' },
              }}
            />
          </div>
          <div className={styles.controls}>
            {!practice && steps.length > 0 && (
              <>
                <button className="btn-secondary" onClick={() => setPly(0)} disabled={ply === 0} title={t('learn.first')} aria-label={t('learn.first')}><ChevronFirst size={18} /></button>
                <button className="btn-secondary" onClick={() => setPly(ply - 1)} disabled={ply === 0} title={t('learn.prev')} aria-label={t('learn.prev')}><ChevronLeft size={18} /></button>
                <button className="btn-primary" onClick={() => setPly(ply + 1)} disabled={done} title={t('learn.next')} aria-label={t('learn.next')}><ChevronRight size={18} /></button>
                <button className="btn-secondary" onClick={() => setPly(steps.length)} disabled={done} title={t('learn.last')} aria-label={t('learn.last')}><ChevronLast size={18} /></button>
              </>
            )}
            {practice && (
              <>
                <button className="btn-secondary" onClick={() => setHint(true)} disabled={done || next?.color !== side}><Lightbulb size={18} aria-hidden="true" /> {t('learn.hint')}</button>
                <button className="btn-secondary" onClick={() => restart(lineIdx, true)}><RotateCcw size={18} aria-hidden="true" /> {t('learn.restart')}</button>
              </>
            )}
            <button className="btn-secondary" onClick={() => setFlipped(!flipped)} title={t('learn.flip')} aria-label={t('learn.flip')}><FlipHorizontal2 size={18} /></button>
          </div>
        </div>

        <aside className={styles.panel}>
          {lines.length === 0 && intro}
          {lines.length > 0 && (
            <div className={styles.modeSwitch} role="group">
              <button className={!practice ? styles.modeActive : ''} aria-pressed={!practice} onClick={() => restart(lineIdx, false)}>{t('learn.viewMode')}</button>
              <button className={practice ? styles.modeActive : ''} aria-pressed={practice} onClick={() => restart(lineIdx, true)}>{t('learn.practiceMode')}</button>
            </div>
          )}

          {lines.length > 0 && (
            <section className={styles.explain} aria-live="polite">
              {practice && (
                <p className={`${styles.status} ${feedback === 'wrong' ? styles.statusWrong : feedback === 'correct' || done ? styles.statusOk : ''}`}>
                  {ply === 0 && !feedback ? `${t('learn.practiceIntro').replace('{side}', sideName)} ` : ''}
                  {practiceStatus}
                </p>
              )}
              {last ? (
                <>
                  <h2 className={styles.moveTitle}>{moveLabel(last)}</h2>
                  <p>{last.note ?? t('learn.noNote')}</p>
                </>
              ) : (
                <>
                  {intro}
                  <p>{lines[lineIdx]?.note ?? (practice ? '' : t('learn.startHint'))}</p>
                </>
              )}
            </section>
          )}

          {steps.length > 0 && (
            <section>
              <h2 className={styles.panelTitle}>{t('learn.moves')}</h2>
              <div className={styles.moveList}>
                {steps.slice(0, practice ? ply : steps.length).map((s, i) => (
                  <Fragment key={i}>
                    {(s.color === 'w' || i === 0) && <span className={styles.moveNo}>{s.number}{s.color === 'w' ? '.' : '...'}</span>}
                    <button
                      className={`${styles.move} ${i === ply - 1 ? styles.moveActive : ''} ${s.note ? styles.moveNoted : ''}`}
                      onClick={() => !practice && setPly(i + 1)}
                    >
                      {s.san}{s.glyph}
                    </button>
                  </Fragment>
                ))}
              </div>
            </section>
          )}

          {lesson.lines.length > 1 && (
            <section>
              <h2 className={styles.panelTitle}>{t('learn.lines')}</h2>
              <div className={styles.lineChips}>
                {lesson.lines.map((l, i) => (
                  <button key={l.name} className={`${styles.chip} ${i === lineIdx ? styles.chipActive : ''}`} onClick={() => restart(i, practice)}>
                    {l.name}
                  </button>
                ))}
              </div>
            </section>
          )}

          {ideas}

          {!new Chess(fen).isGameOver() && (
            <button className={`btn-secondary ${styles.playButton}`} onClick={playFromHere}>
              <Bot size={18} aria-hidden="true" /> {t('learn.playFromHere')}
            </button>
          )}
        </aside>
      </div>
    </>
  );
}
