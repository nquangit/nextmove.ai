'use client';

import { Loader2 } from 'lucide-react';
import type { EngineLine } from '../hooks/useStockfish';
import type { MoveAnalysis, MoveRating } from '../hooks/useMoveAnalysis';
import { useTranslation } from '../contexts/LanguageContext';
import { pvToSan, formatPawns } from '../utils/chessFormat';
import type { IntentTag, MoveIntent, ThreatInfo } from '../utils/opponentIntent';

interface EngineInsightsProps {
  fen: string;                 // position the lines were computed for (the human is to move)
  lines: EngineLine[] | null;  // null while the engine is still searching
  lastMove?: { san: string; before: string; analysis?: MoveAnalysis };
  opponentMove?: MoveIntent | null;                    // what the opponent's last move does
  threat?: { inCheck: boolean; info: ThreatInfo | null }; // omitted: section hidden; info null: searching
}

const RATING_ICONS: Record<MoveRating, string> = {
  brilliant: '💎',
  great: '✨',
  good: '✓',
  inaccuracy: '?!',
  mistake: '?',
  blunder: '??',
};

export function EngineInsights({ fen, lines, lastMove, opponentMove, threat }: EngineInsightsProps) {
  const { t } = useTranslation();

  const piece = (p: string) => t(`insights.pieces.${p}`);
  const tagText = (tag: IntentTag): string => {
    switch (tag.kind) {
      case 'mate': return t('insights.intent.mate').replace('{n}', String(tag.n));
      case 'gain': return t('insights.intent.gain').replace('{n}', tag.pawns.toFixed(1));
      case 'capture':
      case 'attack':
        return t(`insights.intent.${tag.kind}`).replace('{piece}', piece(tag.piece)).replace('{square}', tag.square);
      case 'pin':
        return t('insights.intent.pin').replace('{piece}', piece(tag.pinned))
          .replace('{square}', tag.pinnedSquare).replace('{behind}', piece(tag.behind));
      case 'fork':
        return t('insights.intent.fork').replace('{targets}', tag.targets.map(x => `${piece(x.piece)} ${x.square}`).join(', '));
      default: return t(`insights.intent.${tag.kind}`);
    }
  };
  const intentText = (intent: MoveIntent) =>
    intent.tags.length ? intent.tags.map(tagText).join(' · ') : t('insights.intent.quiet');

  const scoreText = (line: EngineLine) => {
    if (!line.isMate) return formatPawns(line);
    const n = String(Math.abs(line.mateIn ?? 0));
    return (line.mateIn ?? 0) > 0
      ? t('insights.mateIn').replace('{n}', n)
      : t('insights.matedIn').replace('{n}', n);
  };

  const best = lines?.[0];
  const reply = best ? pvToSan(fen, best.pv.slice(0, 2)).split(' ')[1] : undefined;
  const analysis = lastMove?.analysis;
  const betterMove = analysis?.bestMove && analysis.rating !== 'brilliant' && analysis.rating !== 'great'
    ? pvToSan(lastMove!.before, [analysis.bestMove])
    : null;

  return (
    <section className="engine-insights" aria-live="polite">
      <h3 className="insights-title">{t('insights.title')}</h3>

      {lastMove && (
        <div className="insights-last-move">
          <span className="insights-label">{t('insights.yourLastMove')}</span>
          <span className="insights-move">
            {lastMove.san}
            {analysis && (
              <span className={`move-rating ${analysis.rating}`}>
                {' '}{RATING_ICONS[analysis.rating]} {t(`ratings.${analysis.rating}`)}
              </span>
            )}
          </span>
          {betterMove && betterMove !== lastMove.san && (
            <span className="insights-better">{t('insights.betterWas')}: <strong>{betterMove}</strong></span>
          )}
        </div>
      )}

      {opponentMove && (
        <div className="insights-opponent-move">
          <span className="insights-label">{t('insights.opponentLastMove')}</span>
          <span className="insights-move">{opponentMove.san}</span>{' '}
          <span className="insights-intent">{intentText(opponentMove)}</span>
        </div>
      )}

      {threat && (
        <div className="insights-threat">
          <span className="insights-label">{t('insights.threat')}</span>
          {threat.inCheck ? (
            <span className="insights-threat-move">{t('insights.threatInCheck')}</span>
          ) : !threat.info ? (
            <span className="insights-thinking"><Loader2 size={14} className="spin" /> {t('insights.thinking')}</span>
          ) : threat.info.significant ? (
            <>
              <span className="insights-threat-move">{threat.info.san}</span>{' '}
              <span className="insights-intent">{intentText(threat.info)}</span>
            </>
          ) : (
            <span className="insights-intent">
              {t('insights.threatNone')} ({t('insights.threatIdea')}: {threat.info.san})
            </span>
          )}
        </div>
      )}

      {!best ? (
        <div className="insights-thinking">
          <Loader2 size={14} className="spin" /> {t('insights.thinking')}
        </div>
      ) : (
        <>
          <div className="insights-best">
            <span className="insights-label">{t('insights.bestMove')}</span>
            <span className="insights-best-move">{pvToSan(fen, best.pv.slice(0, 1))}</span>
            <span className="insights-eval" title={t('insights.evaluation')}>{scoreText(best)}</span>
            {reply && (
              <span className="insights-expected">{t('insights.expectedReply')}: <strong>{reply}</strong></span>
            )}
          </div>

          <div className="insights-lines">
            <span className="insights-label">{t('insights.topLines')}</span>
            <ol>
              {(lines ?? []).map((line, i) => (
                <li key={i}>
                  <span className="insights-line-score">{scoreText(line)}</span>
                  <span className="insights-line-moves">
                    {pvToSan(fen, line.pv.slice(0, 5)).split(' ').map((san, j) => (
                      // j === 1: the opponent's reply to this candidate
                      <span key={j} className={j === 1 ? 'insights-reply' : undefined} title={j === 1 ? t('insights.expectedReply') : undefined}>
                        {j > 0 && ' '}{san}
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </>
      )}
    </section>
  );
}
