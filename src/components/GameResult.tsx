import React from 'react';
import { useGameStore } from '../stores/useGameStore';

export const GameResult: React.FC = () => {
  const { winner, resetGame, startGame } = useGameStore();

  const handleRestart = () => {
    resetGame();
    setTimeout(() => {
      startGame();
    }, 100);
  };

  const handleReset = () => {
    resetGame();
  };

  return (
    <div className="game-result-overlay">
      <div className="game-result-container">
        <div className="game-result-title">战斗结束!</div>
        <div className="game-result-winner">
          {winner === '平局' ? (
            <span className="draw-text">{winner}</span>
          ) : (
            <span className="winner-text">{winner} 获胜!</span>
          )}
        </div>
        <div className="game-result-buttons">
          <button className="pixel-button restart" onClick={handleRestart}>
            再来一局
          </button>
          <button className="pixel-button reset" onClick={handleReset}>
            返回首页
          </button>
        </div>
      </div>
    </div>
  );
};
