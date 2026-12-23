import { POWERUP } from "../config/constants.js";

export const LEVELS = [
  {
    distance: 500,
    positionToWin: 8,
    prize: [800, 400, 200, 100, 50, 50, 50, 50],
    desc: "None",
    powerupToUnlock: [POWERUP.SNOWBALL, POWERUP.SPEED, POWERUP.COINS],
    powerupPlacement: [null, 20, 30, 0, 0, 0, 0, 30],
    iconPosition: { x: 92, y: 208 }
  },
  {
    distance: 800,
    positionToWin: 7,
    prize: [1000, 800, 600, 400, 200, 100, 100, 100],
    desc: "None",
    powerupToUnlock: null,
    powerupPlacement: [null, 20, 30, 0, 0, 0, 0, 30],
    iconPosition: [149, 227]
  },
  {
    distance: 800,
    positionToWin: 7,
    prize: [1000, 800, 600, 400, 200, 100, 100, 100],
    desc: "None",
    powerupToUnlock: [POWERUP.JUMP],
    powerupPlacement: [null, 20, 30, 20, 0, 0, 0, 20],
    iconPosition: [168, 173]
  },
  {
    distance: 900,
    positionToWin: 6,
    prize: [1200, 1000, 800, 600, 400, 200, 200, 200],
    desc: "None",
    powerupToUnlock: null,
    powerupPlacement: [null, 20, 30, 20, 0, 0, 0, 20],
    iconPosition: [214, 208]
  },
  {
    distance: 1000,
    positionToWin: 5,
    prize: [1200, 1000, 800, 600, 400, 200, 200, 200],
    desc: "None",
    powerupToUnlock: [POWERUP.EXCHANGE],
    powerupPlacement: [null, 10, 30, 10, 20, 0, 0, 10],
    iconPosition: [246, 150]
  },
  {
    distance: 1000,
    positionToWin: 5,
    prize: [1400, 1200, 1000, 800, 600, 300, 300, 300],
    desc: "None",
    powerupToUnlock: null,
    powerupPlacement: [null, 20, 20, 10, 10, 0, 0, 10],
    iconPosition: [274, 202]
  },
  {
    distance: 1200,
    positionToWin: 4,
    prize: [1400, 1200, 1000, 800, 600, 300, 300, 300],
    desc: "None",
    powerupToUnlock: [POWERUP.SHIELD],
    powerupPlacement: [null, 20, 20, 10, 10, 20, 0, 10],
    iconPosition: [326, 171]
  },
  {
    distance: 1200,
    positionToWin: 3,
    prize: [1600, 1400, 1200, 1000, 800, 400, 400, 400],
    desc: "None",
    powerupToUnlock: null,
    powerupPlacement: [null, 20, 20, 10, 10, 10, 0, 10],
    iconPosition: [334, 234]
  },
  {
    distance: 1500,
    positionToWin: 2,
    prize: [1600, 1400, 1200, 1000, 800, 400, 400, 400],
    desc: "None",
    powerupToUnlock: [POWERUP.TRAP],
    powerupPlacement: [null, 20, 30, 10, 10, 0, 10, 0],
    iconPosition: [376, 195]
  },
  {
    distance: 1500,
    positionToWin: 1,
    prize: [2000, 1600, 1400, 1000, 800, 400, 400, 400],
    desc: "None",
    powerupToUnlock: null,
    powerupPlacement: [null, 20, 30, 10, 10, 10, 5, 0],
    iconPosition: [396, 246]
  }
].map(Object.freeze);

export const LEVELS_COUNT = LEVELS.length;