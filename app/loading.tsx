export default function Loading() {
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
