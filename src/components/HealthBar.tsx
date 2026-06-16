import React from 'react';
import { MechState } from '../types/game';

interface HealthBarProps {
  mech: MechState;
  isLeft: boolean;
}

export const HealthBar: React.FC<HealthBarProps> = ({ mech, isLeft }) => {
  const healthPercent = (mech.health / mech.maxHealth) * 100;
  
  const getHealthColor = () => {
    if (healthPercent > 60) return '#00ff88';
    if (healthPercent > 30) return '#ffd700';
    return '#ff2d55';
  };

  return (
    <div className={`health-bar-container ${isLeft ? 'left' : 'right'}`}>
      <div className="health-bar-label" style={{ color: mech.color }}>
        {mech.name}
      </div>
      <div className="health-bar-frame">
        <div 
          className="health-bar-fill"
          style={{
            width: `${healthPercent}%`,
            backgroundColor: getHealthColor(),
            borderColor: mech.color,
            marginLeft: isLeft ? 0 : 'auto',
            marginRight: isLeft ? 'auto' : 0,
          }}
        />
      </div>
      <div className="health-bar-text">
        {mech.health} / {mech.maxHealth}
      </div>
    </div>
  );
};
