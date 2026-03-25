import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Trophy, RotateCcw, Play } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const BASE_SPEED = 120;

type Point = { x: number; y: number };

export function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  
  const directionRef = useRef(direction);
  
  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setFood(generateFood(INITIAL_SNAKE));
    setIsPaused(false);
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (document.activeElement?.tagName === 'BUTTON' || document.activeElement?.tagName === 'INPUT') {
      return;
    }

    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
      e.preventDefault();
    }

    if (e.key === ' ' && !gameOver) {
      setIsPaused(p => !p);
      return;
    }

    if (isPaused || gameOver) return;

    const currentDir = directionRef.current;
    
    switch (e.key) {
      case 'ArrowUp':
      case 'w':
      case 'W':
        if (currentDir.y === 0) setDirection({ x: 0, y: -1 });
        break;
      case 'ArrowDown':
      case 's':
      case 'S':
        if (currentDir.y === 0) setDirection({ x: 0, y: 1 });
        break;
      case 'ArrowLeft':
      case 'a':
      case 'A':
        if (currentDir.x === 0) setDirection({ x: -1, y: 0 });
        break;
      case 'ArrowRight':
      case 'd':
      case 'D':
        if (currentDir.x === 0) setDirection({ x: 1, y: 0 });
        break;
    }
  }, [isPaused, gameOver]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (isPaused || gameOver) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y,
        };

        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => {
            const newScore = s + 10;
            if (newScore > highScore) setHighScore(newScore);
            return newScore;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const speed = Math.max(40, BASE_SPEED - Math.floor(score / 50) * 10);
    const intervalId = setInterval(moveSnake, speed);

    return () => clearInterval(intervalId);
  }, [isPaused, gameOver, food, score, highScore, generateFood]);

  return (
    <div className="flex flex-col items-center">
      {/* Score Board */}
      <div className="flex justify-between w-full max-w-[500px] mb-6 px-6 py-4 bg-black border-4 border-fuchsia-500 shadow-[8px_8px_0px_#00ffff]">
        <div className="flex flex-col">
          <span className="text-cyan-400 text-2xl uppercase tracking-widest font-bold">SCORE_</span>
          <span className="text-fuchsia-500 text-6xl font-bold">{score}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-cyan-400 text-2xl uppercase tracking-widest font-bold flex items-center gap-2">
            <Trophy size={24} className="text-fuchsia-500" /> HIGH_
          </span>
          <span className="text-fuchsia-500 text-6xl font-bold">{highScore}</span>
        </div>
      </div>

      {/* Game Grid */}
      <div className="relative bg-black border-4 border-cyan-500 shadow-[8px_8px_0px_#ff00ff] overflow-hidden p-1">
        <div 
          className="grid gap-[1px] bg-[#111]"
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
            width: 'min(90vw, 500px)',
            height: 'min(90vw, 500px)'
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isSnakeHead = snake[0].x === x && snake[0].y === y;
            const isSnakeBody = snake.some((segment, idx) => idx !== 0 && segment.x === x && segment.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div 
                key={i} 
                className={`w-full h-full ${
                  isSnakeHead 
                    ? 'bg-cyan-400 z-10' 
                    : isSnakeBody 
                      ? 'bg-cyan-700' 
                      : isFood 
                        ? 'bg-fuchsia-500 animate-ping' 
                        : 'bg-transparent'
                }`}
              />
            );
          })}
        </div>

        {/* Overlays */}
        {(gameOver || isPaused) && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-20 border-4 border-fuchsia-500 m-2">
            {gameOver ? (
              <>
                <h2 className="text-7xl font-bold text-fuchsia-500 mb-2 uppercase tracking-widest glitch-text" data-text="FATAL_ERROR">FATAL_ERROR</h2>
                <p className="text-cyan-400 text-5xl mb-8">SCORE: {score}</p>
                <button 
                  onClick={resetGame}
                  className="px-8 py-4 bg-black border-4 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-none uppercase tracking-wider font-bold text-4xl"
                >
                  REBOOT_
                </button>
              </>
            ) : (
              <>
                <h2 className="text-6xl font-bold text-cyan-400 mb-8 uppercase tracking-widest glitch-text" data-text="AWAITING_INPUT">AWAITING_INPUT</h2>
                <button 
                  onClick={() => setIsPaused(false)}
                  className="px-10 py-5 bg-black border-4 border-fuchsia-500 text-fuchsia-500 hover:bg-fuchsia-500 hover:text-black transition-none uppercase tracking-wider font-bold text-4xl"
                >
                  EXECUTE
                </button>
                <div className="text-cyan-400 mt-8 text-2xl flex flex-col items-center gap-2">
                  <span>INPUT: [W,A,S,D]</span>
                  <span>HALT: [SPACE]</span>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
