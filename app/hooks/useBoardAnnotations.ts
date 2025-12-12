'use client';

import { useState, useCallback } from 'react';

export interface Arrow {
  from: string;
  to: string;
  color?: string;
}

export interface Highlight {
  square: string;
  color?: string;
}

export interface BoardAnnotations {
  arrows: Arrow[];
  highlights: Highlight[];
}

export function useBoardAnnotations() {
  const [arrows, setArrows] = useState<Arrow[]>([]);
  const [highlights, setHighlights] = useState<Highlight[]>([]);

  const addArrow = useCallback((from: string, to: string, color: string = 'green') => {
    setArrows(prev => {
      // Don't add duplicate arrows
      const exists = prev.some(a => a.from === from && a.to === to);
      if (exists) return prev;
      return [...prev, { from, to, color }];
    });
  }, []);

  const removeArrow = useCallback((from: string, to: string) => {
    setArrows(prev => prev.filter(a => !(a.from === from && a.to === to)));
  }, []);

  const addHighlight = useCallback((square: string, color: string = 'yellow') => {
    setHighlights(prev => {
      const exists = prev.some(h => h.square === square);
      if (exists) return prev;
      return [...prev, { square, color }];
    });
  }, []);

  const removeHighlight = useCallback((square: string) => {
    setHighlights(prev => prev.filter(h => h.square !== square));
  }, []);

  const clearArrows = useCallback(() => {
    setArrows([]);
  }, []);

  const clearHighlights = useCallback(() => {
    setHighlights([]);
  }, []);

  const clearAll = useCallback(() => {
    setArrows([]);
    setHighlights([]);
  }, []);

  // Convert to react-chessboard format
  const getCustomArrows = useCallback((): [string, string, string?][] => {
    return arrows.map(a => [a.from, a.to, a.color]);
  }, [arrows]);

  const getCustomSquareStyles = useCallback((): Record<string, React.CSSProperties> => {
    const styles: Record<string, React.CSSProperties> = {};
    highlights.forEach(h => {
      const colorMap: Record<string, string> = {
        yellow: 'rgba(255, 255, 0, 0.4)',
        green: 'rgba(0, 255, 0, 0.4)',
        red: 'rgba(255, 0, 0, 0.4)',
        blue: 'rgba(0, 0, 255, 0.4)',
      };
      styles[h.square] = {
        backgroundColor: colorMap[h.color || 'yellow'] || h.color,
      };
    });
    return styles;
  }, [highlights]);

  return {
    arrows,
    highlights,
    addArrow,
    removeArrow,
    addHighlight,
    removeHighlight,
    clearArrows,
    clearHighlights,
    clearAll,
    getCustomArrows,
    getCustomSquareStyles,
  };
}
