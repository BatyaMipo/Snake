import { useEffect, useRef } from 'react';
import type { Point } from '../types/game';
import { BOARD_SIZE, CELL_SIZE } from '../utilities/game';

type GameCanvasProps = {
  snake: Point[];
  food: Point;
};

export const GameCanvas = ({ snake, food }: GameCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Draw board background.
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, BOARD_SIZE, BOARD_SIZE);

    // Draw subtle grid.
    ctx.strokeStyle = '#1e293b';
    for (let i = 0; i <= BOARD_SIZE; i += CELL_SIZE) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, BOARD_SIZE);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(BOARD_SIZE, i);
      ctx.stroke();
    }

    // Draw snake.
    snake.forEach((part, index) => {
      ctx.fillStyle = index === 0 ? '#22c55e' : '#16a34a';
      ctx.fillRect(part.x * CELL_SIZE + 1, part.y * CELL_SIZE + 1, CELL_SIZE - 2, CELL_SIZE - 2);
    });

    // Draw food.
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(
      food.x * CELL_SIZE + CELL_SIZE / 2,
      food.y * CELL_SIZE + CELL_SIZE / 2,
      CELL_SIZE / 2.5,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }, [food, snake]);

  return <canvas ref={canvasRef} width={BOARD_SIZE} height={BOARD_SIZE} className="game-canvas" />;
};
