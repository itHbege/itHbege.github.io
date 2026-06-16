import React, { useEffect, useCallback, useRef } from 'react';
import { useGameStore } from '../stores/useGameStore';
import { MechCharacter } from './MechCharacter';
import { HealthBar } from './HealthBar';
import { Controls } from './Controls';
import { GameResult } from './GameResult';
import { GAME_CONFIG, PLAYER1_KEYS, PLAYER2_KEYS } from '../utils/constants';

export const Game: React.FC = () => {
  const {
    player1,
    player2,
    gameStarted,
    isGameOver,
    timer,
    startGame,
    movePlayer,
    attackPlayer,
    setDefend,
    tick,
  } = useGameStore();

  const gameLoopRef = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!gameStarted || isGameOver) return;

      if (PLAYER1_KEYS.up.includes(e.code)) {
        e.preventDefault();
        movePlayer('player1', 'up');
      } else if (PLAYER1_KEYS.down.includes(e.code)) {
        e.preventDefault();
        movePlayer('player1', 'down');
      } else if (PLAYER1_KEYS.left.includes(e.code)) {
        e.preventDefault();
        movePlayer('player1', 'left');
      } else if (PLAYER1_KEYS.right.includes(e.code)) {
        e.preventDefault();
        movePlayer('player1', 'right');
      } else if (PLAYER1_KEYS.attack.includes(e.code)) {
        e.preventDefault();
        attackPlayer('player1', 'normal');
      } else if (PLAYER1_KEYS.heavyAttack.includes(e.code)) {
        e.preventDefault();
        attackPlayer('player1', 'heavy');
      } else if (PLAYER1_KEYS.defend.includes(e.code)) {
        e.preventDefault();
        setDefend('player1', true);
      }

      if (PLAYER2_KEYS.up.includes(e.code)) {
        e.preventDefault();
        movePlayer('player2', 'up');
      } else if (PLAYER2_KEYS.down.includes(e.code)) {
        e.preventDefault();
        movePlayer('player2', 'down');
      } else if (PLAYER2_KEYS.left.includes(e.code)) {
        e.preventDefault();
        movePlayer('player2', 'left');
      } else if (PLAYER2_KEYS.right.includes(e.code)) {
        e.preventDefault();
        movePlayer('player2', 'right');
      } else if (PLAYER2_KEYS.attack.includes(e.code)) {
        e.preventDefault();
        attackPlayer('player2', 'normal');
      } else if (PLAYER2_KEYS.heavyAttack.includes(e.code)) {
        e.preventDefault();
        attackPlayer('player2', 'heavy');
      } else if (PLAYER2_KEYS.defend.includes(e.code)) {
        e.preventDefault();
        setDefend('player2', true);
      }
    },
    [gameStarted, isGameOver, movePlayer, attackPlayer, setDefend]
  );

  const handleKeyUp = useCallback(
    (e: KeyboardEvent) => {
      if (!gameStarted || isGameOver) return;

      if (PLAYER1_KEYS.defend.includes(e.code)) {
        setDefend('player1', false);
      }
      if (PLAYER2_KEYS.defend.includes(e.code)) {
        setDefend('player2', false);
      }
    },
    [gameStarted, isGameOver, setDefend]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [handleKeyDown, handleKeyUp]);

  useEffect(() => {
    if (gameStarted && !isGameOver) {
      timerRef.current = window.setInterval(() => {
        tick();
      }, 1000);

      return () => {
        if (timerRef.current) {
          clearInterval(timerRef.current);
        }
      };
    }
  }, [gameStarted, isGameOver, tick]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="game-wrapper">
      <div className="game-title">像素机甲对战</div>
      
      <div className="game-container">
        <div className="game-info-bar">
          <HealthBar mech={player1} isLeft={true} />
          
          <div className="game-timer">
            <div className="timer-icon">⏱</div>
            <div className="timer-text">{formatTime(timer)}</div>
          </div>
          
          <HealthBar mech={player2} isLeft={false} />
        </div>

        <div 
          className="game-canvas"
          style={{
            width: GAME_CONFIG.CANVAS_WIDTH,
            height: GAME_CONFIG.CANVAS_HEIGHT,
          }}
        >
          <div className="game-background">
            <div className="stars" />
            <div className="city-silhouette" />
          </div>
          
          <div 
            className="game-ground"
            style={{
              bottom: 0,
              height: GAME_CONFIG.GROUND_HEIGHT,
            }}
          >
            <div className="ground-pattern" />
          </div>

          <MechCharacter mech={player1} />
          <MechCharacter mech={player2} />

          {!gameStarted && !isGameOver && (
            <div className="game-start-screen">
              <div className="start-title">像素机甲对战</div>
              <div className="start-subtitle">POWERED BY PIXEL</div>
              <button className="pixel-button start" onClick={startGame}>
                开始战斗
              </button>
              <div className="start-hint">按任意键开始</div>
            </div>
          )}

          {isGameOver && <GameResult />}
        </div>

        <div className="game-controls">
          <Controls isPlayer1={true} />
          <Controls isPlayer1={false} />
        </div>
      </div>
    </div>
  );
};
