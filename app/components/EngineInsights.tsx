'use client';

import { Loader2 } from 'lucide-react';
import type { EngineLine } from '../hooks/useStockfish';
import type { MoveAnalysis, MoveRating } from '../hooks/useMoveAnalysis';
import { useTranslation } from '../contexts/LanguageContext';
import { pvToSan, formatPawns } from '../utils/chessFormat';

interface EngineInsightsProps {
  fen: string;                 // position the lines were computed for (the human is to move)
  lines: EngineLine[] | null;  // null while the engine is still searching
  lastMove?: { san: string; before: string; analysis?: MoveAnalysis };
}

const RATING_ICONS: Record<MoveRating, string> = {
  brilliant: '💎',
  great: '✨',
  good: '✓',
  inaccuracy: '?!',
  mistake: '?',
  blunder: '??',
};

export function EngineInsights({ fen, lines, lastMove }: EngineInsightsProps) {
  const { t } = useTranslation();

  const scoreText = (line: EngineLine) => {
    if (!line.isMate) return formatPawns(line);
    const n = String(Math.abs(line.mateIn ?? 0));
    return (line.mateIn ?? 0) > 0
      ? t('insights.mateIn').replace('{n}', n)
      : t('insights.matedIn').replace('{n}', n);
  };

  const best = lines?.[0];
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
          </div>

          <div className="insights-lines">
            <span className="insights-label">{t('insights.topLines')}</span>
            <ol>
              {(lines ?? []).map((line, i) => (
                <li key={i}>
                  <span className="insights-line-score">{scoreText(line)}</span>
                  <span className="insights-line-moves">{pvToSan(fen, line.pv.slice(0, 5))}</span>
                </li>
              ))}
            </ol>
          </div>
        </>
      )}
    </section>
  );
}
