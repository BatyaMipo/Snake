type GameOverOverlayProps = {
  score: number;
  onRestart: () => void;
};

export const GameOverOverlay = ({ score, onRestart }: GameOverOverlayProps) => (
  <div className="game-over-overlay">
    <h2>Game Over</h2>
    <p>Your score: {score}</p>
    <button type="button" onClick={onRestart}>
      Play again
    </button>
  </div>
);
