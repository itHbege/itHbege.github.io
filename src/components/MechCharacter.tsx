import React from 'react';
import { MechState } from '../types/game';
import { MECH_CONFIG } from '../utils/constants';

interface MechCharacterProps {
  mech: MechState;
}

export const MechCharacter: React.FC<MechCharacterProps> = ({ mech }) => {
  const getAnimationClass = () => {
    if (mech.isDead) return 'animate-dead';
    if (mech.isHurt) return 'animate-hurt';
    if (mech.isAttacking) return 'animate-attack';
    if (mech.isHeavyAttacking) return 'animate-heavy-attack';
    if (mech.isDefending) return 'animate-defend';
    return 'animate-idle';
  };

  const getMechStyle = () => ({
    left: mech.x,
    top: mech.y,
    transform: `scaleX(${mech.facingRight ? 1 : -1})`,
  });

  return (
    <div
      className={`mech-character ${getAnimationClass()}`}
      style={getMechStyle()}
    >
      <div className="mech-body" style={{ borderColor: mech.color }}>
        <div className="mech-head" style={{ backgroundColor: mech.color }}>
          <div className="mech-eye" />
          <div className="mech-eye" />
        </div>
        <div className="mech-torso" style={{ backgroundColor: mech.color }}>
          <div className="mech-core" />
        </div>
        <div className="mech-arm mech-arm-left" style={{ backgroundColor: mech.color }}>
          <div className="mech-hand" style={{ backgroundColor: mech.color }} />
        </div>
        <div className="mech-arm mech-arm-right" style={{ backgroundColor: mech.color }}>
          <div className="mech-hand" style={{ backgroundColor: mech.color }} />
        </div>
        <div className="mech-leg mech-leg-left" style={{ backgroundColor: mech.color }} />
        <div className="mech-leg mech-leg-right" style={{ backgroundColor: mech.color }} />
        
        {mech.isDefending && (
          <div className="mech-shield" style={{ borderColor: mech.color }} />
        )}
        
        {(mech.isAttacking || mech.isHeavyAttacking) && (
          <div className="mech-attack-effect" style={{ backgroundColor: mech.color }} />
        )}
      </div>
      
      <div className="mech-name" style={{ color: mech.color }}>
        {mech.name}
      </div>
    </div>
  );
};
