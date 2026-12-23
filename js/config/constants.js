// Global constants
export const WIDTH = 700;
export const HEIGHT = 400;

export const COLORS = Object.freeze({
  speed: "#ffcc33",
  shield: "#4de148",
  jump: "#e8bbfd",
  snow: "#cee9ff",
  trap: "#baf131",
  exchange: "#ff9933",
  blueDark: "#346897",
  blueLight: "#3f7daf",
});

export const POWERUP = Object.freeze({
  NONE: 0,
  SNOWBALL: 1,
  SPEED: 2,
  JUMP: 3,
  EXCHANGE: 4,
  SHIELD: 5,
  TRAP: 6,
  COINS: 7,
  COUNT: 8,
});

export const AURA = Object.freeze({
  NONE: 0,
  SHIELD: 1,
  FREEZE: 2,
  TRAP: 3,
});

export const RUN_STATE = Object.freeze({
  NORMAL: 0,
  SPEED: 1,
});

export const JUMP_STATE = Object.freeze({
  NONE: 0,
  FIRST: 1,
  DOUBLE: 2,
  POWERUP: 3,
});