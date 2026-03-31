import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const SPEED = 120; // Faster, more jarring

export const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const onSnake = snake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!onSnake) break;
    }
    return newFood;
  }, [snake]);

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 1);
        setFood(generateFood());
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x !== -1) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused(p => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (!gameOver && !isPaused) {
      gameLoopRef.current = setInterval(moveSnake, SPEED);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, gameOver, isPaused]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood({ x: 5, y: 5 });
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
  };

  return (
    <div className="flex flex-col items-center gap-4 p-4 bg-black border-4 border-cyan-400 shadow-[8px_8px_0px_#ff00ff]">
      <div className="flex justify-between w-full items-center border-b-2 border-fuchsia-500 pb-2">
        <div 
          className="text-cyan-400 text-4xl tracking-widest glitch-text"
          data-text={`YIELD: ${score}`}
        >
          YIELD: <span className="text-fuchsia-500">{score}</span>
        </div>
        <button 
          onClick={() => setIsPaused(!isPaused)}
          className="text-2xl px-4 py-1 border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-none uppercase"
        >
          {isPaused ? '[ UNHALT ]' : '[ HALT ]'}
        </button>
      </div>

      <div 
        className="relative bg-black border-2 border-fuchsia-500 overflow-hidden"
        style={{ 
          width: GRID_SIZE * 20, 
          height: GRID_SIZE * 20,
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
        }}
      >
        {/* Grid lines */}
        <div className="absolute inset-0 pointer-events-none opacity-20" 
             style={{ 
               backgroundImage: 'linear-gradient(to right, #ff00ff 1px, transparent 1px), linear-gradient(to bottom, #ff00ff 1px, transparent 1px)',
               backgroundSize: '20px 20px'
             }} 
        />

        {/* Snake */}
        {snake.map((segment, i) => (
          <div 
            key={i}
            className={`${i === 0 ? 'bg-cyan-400' : 'bg-cyan-700'} border border-black`}
            style={{
              gridColumnStart: segment.x + 1,
              gridRowStart: segment.y + 1,
            }}
          />
        ))}

        {/* Food */}
        <div 
          className="bg-fuchsia-500 border border-white animate-pulse"
          style={{
            gridColumnStart: food.x + 1,
            gridRowStart: food.y + 1,
          }}
        />

        {/* Game Over Overlay */}
        {gameOver && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center gap-4 z-10 border-4 border-red-600">
            <h2 className="text-6xl text-red-600 glitch-text" data-text="FATAL_ERROR">FATAL_ERROR</h2>
            <p className="text-cyan-400 text-2xl">DATA_CORRUPTED // YIELD: {score}</p>
            <button 
              onClick={resetGame}
              className="mt-4 px-8 py-2 bg-red-600 text-black text-3xl hover:bg-white transition-none"
            >
              [ REBOOT ]
            </button>
          </div>
        )}

        {/* Start/Pause Overlay */}
        {isPaused && !gameOver && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center gap-4 z-10">
            <button 
              onClick={() => setIsPaused(false)}
              className="px-8 py-2 bg-cyan-400 text-black text-4xl hover:bg-fuchsia-500 transition-none"
            >
              {snake.length === INITIAL_SNAKE.length && score === 0 ? '[ INIT_SEQ ]' : '[ RESUME_PROC ]'}
            </button>
            <p className="text-xl text-fuchsia-500 animate-pulse">AWAITING_INPUT...</p>
          </div>
        )}
      </div>
    </div>
  );
};
