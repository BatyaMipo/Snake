import type { Direction, Point } from '../types/game';

export const GRID_SIZE = 20;
export const CELL_SIZE = 20;
export const BOARD_SIZE = GRID_SIZE * CELL_SIZE;
export const INITIAL_SPEED_MS = 170;
export const MIN_SPEED_MS = 80;

export const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 9, y: 10 },
  { x: 8, y: 10 },
];

export const OPPOSITES: Record<Direction, Direction> = {
  UP: 'DOWN',
  DOWN: 'UP',
  LEFT: 'RIGHT',
  RIGHT: 'LEFT',
};

export const DIRECTION_VECTORS: Record<Direction, Point> = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 },
};

export const randomFood = (snake: Point[]): Point => {
  let next: Point;
  do {
    next = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
  } while (snake.some((part) => part.x === next.x && part.y === next.y));
  return next;
};

export const isOutOfBounds = (point: Point): boolean =>
  point.x < 0 || point.y < 0 || point.x >= GRID_SIZE || point.y >= GRID_SIZE;

export const isSelfCollision = (snake: Point[], head: Point): boolean =>
  snake.some((part) => part.x === head.x && part.y === head.y);

// Increase game speed as score goes up.
export const speedForScore = (score: number): number =>
  Math.max(MIN_SPEED_MS, INITIAL_SPEED_MS - score * 4);
