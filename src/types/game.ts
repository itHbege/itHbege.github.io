export interface MechState {
  id: string;
  name: string;
  color: string;
  x: number;
  y: number;
  health: number;
  maxHealth: number;
  isAttacking: boolean;
  isHeavyAttacking: boolean;
  isDefending: boolean;
  isHurt: boolean;
  isDead: boolean;
  facingRight: boolean;
  attackCooldown: number;
  heavyAttackCooldown: number;
  speed: number;
  attackDamage: number;
  heavyAttackDamage: number;
}

export interface GameState {
  player1: MechState;
  player2: MechState;
  isGameOver: boolean;
  winner: string | null;
  gameStarted: boolean;
  timer: number;
  gamePaused: boolean;
}

export interface AttackConfig {
  damage: number;
  range: number;
  cooldown: number;
  animationDuration: number;
}

export interface KeyState {
  up: boolean;
  down: boolean;
  left: boolean;
  right: boolean;
  attack: boolean;
  heavyAttack: boolean;
  defend: boolean;
}

export type GameAction =
  | { type: 'MOVE_PLAYER1'; direction: 'up' | 'down' | 'left' | 'right' }
  | { type: 'MOVE_PLAYER2'; direction: 'up' | 'down' | 'left' | 'right' }
  | { type: 'ATTACK_PLAYER1'; attackType: 'normal' | 'heavy' }
  | { type: 'ATTACK_PLAYER2'; attackType: 'normal' | 'heavy' }
  | { type: 'DEFEND_PLAYER1'; active: boolean }
  | { type: 'DEFEND_PLAYER2'; active: boolean }
  | { type: 'TAKE_DAMAGE'; playerId: string; damage: number }
  | { type: 'CHECK_GAME_OVER' }
  | { type: 'START_GAME' }
  | { type: 'RESET_GAME' }
  | { type: 'TICK' };
