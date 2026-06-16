import React from 'react';

interface ControlsProps {
  isPlayer1: boolean;
}

export const Controls: React.FC<ControlsProps> = ({ isPlayer1 }) => {
  const color = isPlayer1 ? '#00d9ff' : '#ff2d55';
  const title = isPlayer1 ? '玩家 1' : '玩家 2';
  
  const controls = isPlayer1 ? [
    { key: 'W', action: '上' },
    { key: 'A', action: '左' },
    { key: 'S', action: '下' },
    { key: 'D', action: '右' },
    { key: 'J', action: '攻击' },
    { key: 'K', action: '重击' },
    { key: 'L', action: '防御' },
  ] : [
    { key: '↑', action: '上' },
    { key: '←', action: '左' },
    { key: '↓', action: '下' },
    { key: '→', action: '右' },
    { key: '1', action: '攻击' },
    { key: '2', action: '重击' },
    { key: '3', action: '防御' },
  ];

  return (
    <div className="controls-container" style={{ borderColor: color }}>
      <div className="controls-title" style={{ color }}>
        {title}
      </div>
      <div className="controls-grid">
        {controls.map(({ key, action }) => (
          <div key={key} className="control-item">
            <div className="control-key" style={{ borderColor: color, color }}>
              {key}
            </div>
            <div className="control-action">{action}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
