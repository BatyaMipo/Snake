import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Direction, GameStatus, Point } from '../types/game';
import {
  DIRECTION_VECTORS,
  INITIAL_SNAKE,
  OPPOSITES,
  randomFood,
  speedForScore,
  isOutOfBounds,
  isSelfCollision,
} from '../utilities/game';

type SnakeGameState = {
  snake: Point[];
  food: Point;
  score: number;
  status: GameStatus;
  direction: Direction;
};

const initialState = (): SnakeGameState => ({
  snake: INITIAL_SNAKE,
  food: randomFood(INITIAL_SNAKE),
  score: 0,
  status: 'idle',
  direction: 'RIGHT',
});

export const useSnakeGame = () => {
  const [state, setState] = useState<SnakeGameState>(initialState);
  const [nextDirection, setNextDirection] = useState<Direction>('RIGHT');

  const speed = useMemo(() => speedForScore(state.score), [state.score]);

  const setDirection = useCallback((direction: Direction) => {
    setNextDirection((current) => {
      if (OPPOSITES[current] === direction) return current;
      return direction;
    });
  }, []);

  const resetGame = useCallback(() => {
    const reset = initialState();
    setState({ ...reset, status: 'running' });
    setNextDirection('RIGHT');
  }, []);

  const startGame = useCallback(() => {
    setState((prev) => (prev.status === 'idle' ? { ...prev, status: 'running' } : prev));
  }, []);

  useEffect(() => {
    if (state.status !== 'running') return;

    const timer = window.setInterval(() => {
      setState((prev) => {
        const desiredDirection = OPPOSITES[prev.direction] === nextDirection ? prev.direction : nextDirection;
        const move = DIRECTION_VECTORS[desiredDirection];
        const currentHead = prev.snake[0];
        const nextHead = { x: currentHead.x + move.x, y: currentHead.y + move.y };

        if (isOutOfBounds(nextHead) || isSelfCollision(prev.snake, nextHead)) {
          return { ...prev, status: 'gameOver' };
        }

        const ateFood = nextHead.x === prev.food.x && nextHead.y === prev.food.y;
        const nextSnake = [nextHead, ...prev.snake];
        if (!ateFood) {
          nextSnake.pop();
        }

        return {
          snake: nextSnake,
          food: ateFood ? randomFood(nextSnake) : prev.food,
          score: ateFood ? prev.score + 1 : prev.score,
          status: prev.status,
          direction: desiredDirection,
        };
      });
    }, speed);

    return () => window.clearInterval(timer);
  }, [nextDirection, speed, state.status]);

  return {
    ...state,
    speed,
    setDirection,
    startGame,
    resetGame,
  };
};
