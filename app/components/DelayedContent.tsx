'use client';

import { useState, useEffect, ReactNode, Suspense } from 'react';

interface DelayedContentProps {
  children: ReactNode;
  delay?: number;
}

function DelayedContentInner({ children, delay = 800 }: DelayedContentProps) {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsReady(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  if (!isReady) {
    return (
      <div className="loading-page">
        <div className="loading-content">
          <div className="loading-chess-icon">
            <span className="chess-piece white">♔</span>
            <span className="chess-piece black">♚</span>
          </div>
          <div className="loading-text">
            <span className="loading-title">NextMove.AI</span>
            <span className="loading-author">by nquangit</span>
          </div>
          <div className="loading-spinner">
            <div className="spinner-dot"></div>
            <div className="spinner-dot"></div>
            <div className="spinner-dot"></div>
          </div>
        </div>
      </div>
    );
  }

  return <div className="page-fade-in">{children}</div>;
}

export function DelayedContent({ children, delay = 800 }: DelayedContentProps) {
  return (
    <Suspense fallback={
      <div className="loading-page">
        <div className="loading-content">
          <div className="loading-chess-icon">
            <span className="chess-piece white">♔</span>
            <span className="chess-piece black">♚</span>
          </div>
          <div className="loading-text">
            <span className="loading-title">NextMove.AI</span>
            <span className="loading-author">by nquangit</span>
          </div>
          <div className="loading-spinner">
            <div className="spinner-dot"></div>
            <div className="spinner-dot"></div>
            <div className="spinner-dot"></div>
          </div>
        </div>
      </div>
    }>
      <DelayedContentInner delay={delay}>{children}</DelayedContentInner>
    </Suspense>
  );
}
