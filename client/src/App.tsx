import { useEffect, useMemo, useRef, useState } from 'react';
import { GameCanvas } from './components/GameCanvas';
import { GameControls } from './components/GameControls';
import { GameOverOverlay } from './components/GameOverOverlay';
import { useSnakeGame } from './hooks/useSnakeGame';
import { getScores, postScore, type ScoreEntry } from './utilities/api';
import { playEatSound, playGameOverSound } from './utilities/audio';
import type { Direction } from './types/game';
import './style.css';

const PLAYER_NAME = 'Player';

const App = () => {
  const { snake, food, score, status, speed, setDirection, startGame, resetGame } = useSnakeGame();
  const [highScores, setHighScores] = useState<ScoreEntry[]>([]);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const lastScoreRef = useRef(0);

  useEffect(() => {
    getScores().then(setHighScores).catch(() => undefined);
  }, []);

  useEffect(() => {
    if (!soundEnabled) return;
    if (score > lastScoreRef.current) playEatSound();
    lastScoreRef.current = score;
  }, [score, soundEnabled]);

  useEffect(() => {
    if (status !== 'gameOver') return;
    if (soundEnabled) playGameOverSound();
    if (score <= 0) return;

    postScore(PLAYER_NAME, score)
      .then(getScores)
      .then(setHighScores)
      .catch(() => undefined);
  }, [score, soundEnabled, status]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const map: Partial<Record<string, Direction>> = {
        ArrowUp: 'UP',
        ArrowDown: 'DOWN',
        ArrowLeft: 'LEFT',
        ArrowRight: 'RIGHT',
      };
      const direction = map[event.key];
      if (direction) {
        event.preventDefault();
        setDirection(direction);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setDirection]);

  const speedLabel = useMemo(() => `${Math.round(1000 / speed)} cells/sec`, [speed]);

  return (
    <main className="app">
      <header className="top-bar">
        <h1>Snake Arena</h1>
        <div className="stats">
          <span>Score: {score}</span>
          <span>Speed: {speedLabel}</span>
          <label>
            <input type="checkbox" checked={soundEnabled} onChange={() => setSoundEnabled((prev) => !prev)} />
            Sound
          </label>
        </div>
      </header>

      <section className="game-area">
        <div className="board-wrap">
          <GameCanvas snake={snake} food={food} />
          {status === 'gameOver' && <GameOverOverlay score={score} onRestart={resetGame} />}
        </div>
        <GameControls onStart={startGame} onRestart={resetGame} onMove={setDirection} canStart={status === 'idle'} />
      </section>

      <section className="leaderboard">
        <h2>High Scores</h2>
        {highScores.length === 0 ? (
          <p>No scores yet.</p>
        ) : (
          <ol>
            {highScores.map((entry, index) => (
              <li key={`${entry.name}-${entry.createdAt}-${index}`}>
                <span>{entry.name}</span>
                <strong>{entry.score}</strong>
              </li>
            ))}
          </ol>
        )}
      </section>
    </main>
  );
};

export default App;
