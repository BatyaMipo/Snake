import type { Direction } from '../types/game';

type GameControlsProps = {
  onStart: () => void;
  onRestart: () => void;
  onMove: (direction: Direction) => void;
  canStart: boolean;
};

export const GameControls = ({ onStart, onRestart, onMove, canStart }: GameControlsProps) => (
  <div className="controls">
    <div className="buttons">
      <button type="button" onClick={onStart} disabled={!canStart}>
        Start
      </button>
      <button type="button" onClick={onRestart}>
        Restart
      </button>
    </div>

    {/* Mobile-friendly touch controls */}
    <div className="touch-controls" aria-label="Touch direction controls">
      <button type="button" onClick={() => onMove('UP')} aria-label="Move up">
        ↑
      </button>
      <div>
        <button type="button" onClick={() => onMove('LEFT')} aria-label="Move left">
          ←
        </button>
        <button type="button" onClick={() => onMove('DOWN')} aria-label="Move down">
          ↓
        </button>
        <button type="button" onClick={() => onMove('RIGHT')} aria-label="Move right">
          →
        </button>
      </div>
    </div>
  </div>
);
