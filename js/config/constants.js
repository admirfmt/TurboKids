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
  yellowHover: "#ffd493",
  violet: "#4d365c",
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

export const PHYSICS = Object.freeze({
  GRAVITY: 420,
  MAX_FALL_SPEED: 300,
  DRAG_X: 50,
  METERS_PER_PIXEL: 0.07,
  SPEED_NORMAL: 220,
  SPEED_FROZEN: 60,
  JUMP_FIRST: 220,
  JUMP_DOUBLE: 200,
  JUMP_POWERUP: 400,
});

export const RACE = Object.freeze({
  Y_START: 250,
  Y_MIN: 120,
  Y_MAX: 280,
  TOTAL_CHARACTERS: 8,
  TOTAL_BOTS: 7,
  MAX_PICKUPS: 45,
  CAMERA_LEFT: 150,
  MARATHON_PLAYERS: 50,
  MARATHON_UNLOCK_LEVELS: 5,
});