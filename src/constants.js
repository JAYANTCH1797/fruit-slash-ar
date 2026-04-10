export const GAME_STATE = {
  LOADING: 'loading',
  START_SCREEN: 'start',
  PLAYING: 'playing',
  GAME_OVER: 'gameover'
};

export const ITEMS = {
  FRUITS: [
    { emoji: '🍎', type: 'fruit', points: 10, glowColor: '#ff2a2a', radius: 40 },
    { emoji: '🍊', type: 'fruit', points: 10, glowColor: '#ff9900', radius: 35 },
    { emoji: '🍉', type: 'fruit', points: 15, glowColor: '#00ff44', radius: 45 },
    { emoji: '🍌', type: 'fruit', points: 10, glowColor: '#ffe600', radius: 40 },
    { emoji: '🍇', type: 'fruit', points: 10, glowColor: '#9900ff', radius: 35 },
    { emoji: '🍓', type: 'fruit', points: 15, glowColor: '#ff0055', radius: 30 },
    { emoji: '🍍', type: 'fruit', points: 25, glowColor: '#ffcc00', radius: 45 },
    { emoji: '🥭', type: 'fruit', points: 20, glowColor: '#ffaa00', radius: 40 }
  ],
  INSECTS: [
    { emoji: '🪲', type: 'bad', points: 0, glowColor: '#8800ff', radius: 30 },
    { emoji: '🕷️', type: 'bad', points: 0, glowColor: '#ff0000', radius: 35 },
    { emoji: '🪰', type: 'bad', points: 0, glowColor: '#55aa00', radius: 25 }
  ],
  NON_EDIBLE: [
    { emoji: '🥾', type: 'bad', points: 0, glowColor: '#775533', radius: 40 },
    { emoji: '💣', type: 'bad', points: 0, glowColor: '#ff2222', radius: 45 }
  ]
};

export const CONFIG = {
  MAX_LIVES: 3,
  HAND_TRACKING: {
    SWIPE_THRESHOLD: 0.015, // minimum velocity scalar per frame
    TRAIL_LENGTH: 15, // number of points to keep in trail
    LANDMARK_INDEX: 0 // PALM_BASE is typically 0, or we can use Palm Center
  },
  DIFFICULTY: {
    BASE_SPAWN_INTERVAL: 1500, // ms
    MIN_SPAWN_INTERVAL: 400, // ms
    BASE_GRAVITY: 0.1,
    MAX_GRAVITY_MULTIPLIER: 2.5
  }
};
