export const GAME_CONFIG = {
  CANVAS_WIDTH: 900,
  CANVAS_HEIGHT: 500,
  GROUND_HEIGHT: 80,
  GAME_DURATION: 90,
  DEFENSE_REDUCTION: 0.7,
};

export const MECH_CONFIG = {
  WIDTH: 60,
  HEIGHT: 80,
  GAP: 40,
};

export const ATTACK_CONFIG = {
  NORMAL: {
    damage: 12,
    range: 70,
    cooldown: 300,
    animationDuration: 200,
  },
  HEAVY: {
    damage: 28,
    range: 90,
    cooldown: 800,
    animationDuration: 400,
  },
};

export const PLAYER1_CONFIG = {
  id: 'player1',
  name: '风暴',
  color: '#00d9ff',
  secondaryColor: '#0066ff',
  startX: 150,
  startY: GAME_CONFIG.CANVAS_HEIGHT - GAME_CONFIG.GROUND_HEIGHT - MECH_CONFIG.HEIGHT - 20,
  maxHealth: 100,
  speed: 5,
  attackDamage: ATTACK_CONFIG.NORMAL.damage,
  heavyAttackDamage: ATTACK_CONFIG.HEAVY.damage,
};

export const PLAYER2_CONFIG = {
  id: 'player2',
  name: '雷霆',
  color: '#ff2d55',
  secondaryColor: '#ff6600',
  startX: GAME_CONFIG.CANVAS_WIDTH - 150 - MECH_CONFIG.WIDTH,
  startY: GAME_CONFIG.CANVAS_HEIGHT - GAME_CONFIG.GROUND_HEIGHT - MECH_CONFIG.HEIGHT - 20,
  maxHealth: 120,
  speed: 4,
  attackDamage: ATTACK_CONFIG.NORMAL.damage + 2,
  heavyAttackDamage: ATTACK_CONFIG.HEAVY.damage + 4,
};

export const COLORS = {
  BACKGROUND: '#1a1a2e',
  GROUND: '#16213e',
  GROUND_LINE: '#0f3460',
  NEON_BLUE: '#00d9ff',
  NEON_RED: '#ff2d55',
  NEON_YELLOW: '#ffd700',
  NEON_GREEN: '#00ff88',
  TEXT: '#ffffff',
  TEXT_DIM: '#888888',
};

export const PLAYER1_KEYS = {
  up: ['KeyW', 'ArrowUp'],
  down: ['KeyS', 'ArrowDown'],
  left: ['KeyA', 'ArrowLeft'],
  right: ['KeyD', 'ArrowRight'],
  attack: ['KeyJ', 'Digit1'],
  heavyAttack: ['KeyK', 'Digit2'],
  defend: ['KeyL', 'Digit3'],
};

export const PLAYER2_KEYS = {
  up: ['ArrowUp'],
  down: ['ArrowDown'],
  left: ['ArrowLeft'],
  right: ['ArrowRight'],
  attack: ['Digit1'],
  heavyAttack: ['Digit2'],
  defend: ['Digit3'],
};
