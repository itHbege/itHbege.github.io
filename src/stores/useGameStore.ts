import { create } from 'zustand';
import { GameState, MechState } from '../types/game';
import {
  PLAYER1_CONFIG,
  PLAYER2_CONFIG,
  GAME_CONFIG,
  ATTACK_CONFIG,
  MECH_CONFIG,
} from '../utils/constants';

const createInitialMech = (config: typeof PLAYER1_CONFIG | typeof PLAYER2_CONFIG): MechState => ({
  id: config.id,
  name: config.name,
  color: config.color,
  x: config.startX,
  y: config.startY,
  health: config.maxHealth,
  maxHealth: config.maxHealth,
  isAttacking: false,
  isHeavyAttacking: false,
  isDefending: false,
  isHurt: false,
  isDead: false,
  facingRight: config.id === 'player1',
  attackCooldown: 0,
  heavyAttackCooldown: 0,
  speed: config.speed,
  attackDamage: config.attackDamage,
  heavyAttackDamage: config.heavyAttackDamage,
});

interface GameStore extends GameState {
  movePlayer: (playerId: string, direction: 'up' | 'down' | 'left' | 'right') => void;
  attackPlayer: (playerId: string, attackType: 'normal' | 'heavy') => void;
  setDefend: (playerId: string, active: boolean) => void;
  takeDamage: (playerId: string, damage: number) => void;
  checkGameOver: () => void;
  startGame: () => void;
  resetGame: () => void;
  tick: () => void;
  updateCooldowns: () => void;
}

export const useGameStore = create<GameStore>((set, get) => ({
  player1: createInitialMech(PLAYER1_CONFIG),
  player2: createInitialMech(PLAYER2_CONFIG),
  isGameOver: false,
  winner: null,
  gameStarted: false,
  timer: GAME_CONFIG.GAME_DURATION,
  gamePaused: false,

  movePlayer: (playerId, direction) => {
    set((state) => {
      const player = playerId === 'player1' ? state.player1 : state.player2;
      const opponent = playerId === 'player1' ? state.player2 : state.player1;

      if (player.isDead || player.isAttacking || player.isHeavyAttacking || player.isDefending) {
        return state;
      }

      let newX = player.x;
      let newY = player.y;
      let facingRight = player.facingRight;

      const minX = 20;
      const maxX = GAME_CONFIG.CANVAS_WIDTH - MECH_CONFIG.WIDTH - 20;
      const minY = 50;
      const maxY = GAME_CONFIG.CANVAS_HEIGHT - GAME_CONFIG.GROUND_HEIGHT - MECH_CONFIG.HEIGHT - 10;

      switch (direction) {
        case 'up':
          newY = Math.max(minY, player.y - player.speed);
          break;
        case 'down':
          newY = Math.min(maxY, player.y + player.speed);
          break;
        case 'left':
          newX = Math.max(minX, player.x - player.speed);
          facingRight = false;
          break;
        case 'right':
          newX = Math.min(maxX, player.x + player.speed);
          facingRight = true;
          break;
      }

      const tooCloseX =
        Math.abs(newX - opponent.x) < MECH_CONFIG.WIDTH + MECH_CONFIG.GAP;
      const tooCloseY =
        Math.abs(newY - opponent.y) < MECH_CONFIG.HEIGHT;

      if (tooCloseX && tooCloseY) {
        const overlapX = (MECH_CONFIG.WIDTH + MECH_CONFIG.GAP) - Math.abs(newX - opponent.x);
        if (newX < opponent.x) {
          newX = Math.max(minX, newX - overlapX / 2);
        } else {
          newX = Math.min(maxX, newX + overlapX / 2);
        }
      }

      if (playerId === 'player1') {
        return { player1: { ...player, x: newX, y: newY, facingRight } };
      } else {
        return { player2: { ...player, x: newX, y: newY, facingRight } };
      }
    });
  },

  attackPlayer: (playerId, attackType) => {
    set((state) => {
      const player = playerId === 'player1' ? state.player1 : state.player2;
      const opponent = playerId === 'player1' ? state.player2 : state.player1;

      if (player.isDead || opponent.isDead) {
        return state;
      }

      const config = attackType === 'normal' ? ATTACK_CONFIG.NORMAL : ATTACK_CONFIG.HEAVY;
      const cooldown = attackType === 'normal' ? 'attackCooldown' : 'heavyAttackCooldown';

      if (player[cooldown] > 0) {
        return state;
      }

      const isAttacking = attackType === 'normal' ? 'isAttacking' : 'isHeavyAttacking';

      const attackX = player.facingRight
        ? player.x + MECH_CONFIG.WIDTH
        : player.x - config.range;
      const attackRange = config.range;

      const opponentCenterX = opponent.x + MECH_CONFIG.WIDTH / 2;
      const opponentCenterY = opponent.y + MECH_CONFIG.HEIGHT / 2;

      const attackHits =
        opponentCenterX >= attackX &&
        opponentCenterX <= attackX + attackRange &&
        Math.abs(opponentCenterY - (player.y + MECH_CONFIG.HEIGHT / 2)) < MECH_CONFIG.HEIGHT / 2;

      if (attackHits) {
        const damage = opponent.isDefending
          ? Math.floor(config.damage * (1 - GAME_CONFIG.DEFENSE_REDUCTION))
          : config.damage;
        const newOpponentHealth = Math.max(0, opponent.health - damage);
        const isOpponentDead = newOpponentHealth <= 0;

        if (playerId === 'player1') {
          return {
            player1: { ...player, [isAttacking]: true, [cooldown]: config.cooldown },
            player2: { ...opponent, health: newOpponentHealth, isHurt: true, isDead: isOpponentDead },
          };
        } else {
          return {
            player2: { ...player, [isAttacking]: true, [cooldown]: config.cooldown },
            player1: { ...opponent, health: newOpponentHealth, isHurt: true, isDead: isOpponentDead },
          };
        }
      }

      if (playerId === 'player1') {
        return { player1: { ...player, [isAttacking]: true, [cooldown]: config.cooldown } };
      } else {
        return { player2: { ...player, [isAttacking]: true, [cooldown]: config.cooldown } };
      }
    });

    setTimeout(() => {
      set((state) => {
        const player = playerId === 'player1' ? state.player1 : state.player2;
        if (playerId === 'player1') {
          return { player1: { ...player, isAttacking: false, isHeavyAttacking: false } };
        } else {
          return { player2: { ...player, isAttacking: false, isHeavyAttacking: false } };
        }
      });
    }, ATTACK_CONFIG[attackType === 'normal' ? 'NORMAL' : 'HEAVY'].animationDuration);

    setTimeout(() => {
      set((state) => {
        const opponent = playerId === 'player1' ? state.player2 : state.player1;
        if (playerId === 'player1') {
          return { player2: { ...opponent, isHurt: false } };
        } else {
          return { player1: { ...opponent, isHurt: false } };
        }
      });
    }, 300);
  },

  setDefend: (playerId, active) => {
    set((state) => {
      if (playerId === 'player1') {
        return { player1: { ...state.player1, isDefending: active } };
      } else {
        return { player2: { ...state.player2, isDefending: active } };
      }
    });
  },

  takeDamage: (playerId, damage) => {
    set((state) => {
      if (playerId === 'player1') {
        const newHealth = Math.max(0, state.player1.health - damage);
        return { player1: { ...state.player1, health: newHealth, isDead: newHealth <= 0 } };
      } else {
        const newHealth = Math.max(0, state.player2.health - damage);
        return { player2: { ...state.player2, health: newHealth, isDead: newHealth <= 0 } };
      }
    });
  },

  checkGameOver: () => {
    const { player1, player2, timer } = get();

    if (player1.isDead) {
      set({ isGameOver: true, winner: player2.name });
    } else if (player2.isDead) {
      set({ isGameOver: true, winner: player1.name });
    } else if (timer <= 0) {
      if (player1.health > player2.health) {
        set({ isGameOver: true, winner: player1.name });
      } else if (player2.health > player1.health) {
        set({ isGameOver: true, winner: player2.name });
      } else {
        set({ isGameOver: true, winner: '平局' });
      }
    }
  },

  startGame: () => {
    set({ gameStarted: true, isGameOver: false, winner: null, timer: GAME_CONFIG.GAME_DURATION });
  },

  resetGame: () => {
    set({
      player1: createInitialMech(PLAYER1_CONFIG),
      player2: createInitialMech(PLAYER2_CONFIG),
      isGameOver: false,
      winner: null,
      gameStarted: false,
      timer: GAME_CONFIG.GAME_DURATION,
      gamePaused: false,
    });
  },

  tick: () => {
    const { gameStarted, isGameOver, gamePaused } = get();
    if (gameStarted && !isGameOver && !gamePaused) {
      set((state) => ({ timer: state.timer - 1 }));
      get().updateCooldowns();
      get().checkGameOver();
    }
  },

  updateCooldowns: () => {
    set((state) => ({
      player1: {
        ...state.player1,
        attackCooldown: Math.max(0, state.player1.attackCooldown - 16),
        heavyAttackCooldown: Math.max(0, state.player1.heavyAttackCooldown - 16),
      },
      player2: {
        ...state.player2,
        attackCooldown: Math.max(0, state.player2.attackCooldown - 16),
        heavyAttackCooldown: Math.max(0, state.player2.heavyAttackCooldown - 16),
      },
    }));
  },
}));
