import { COLORS, POWERUP } from "../config/constants.js";

export const UPGRADE = Object.freeze({
  SNOWBALL_QUANTITY: 0,
  SNOWBALL_SPEED: 1,
  SPEED: 2,
  JUMP: 3,
  EXCHANGE: 4,
  SHIELD: 5,
});

export const UPGRADES_INFO = [
  {
    levelMax: 6,
    color: COLORS.snow,
    desc: "Increase snowball quantity up to",
    action: [1, 2, 3, 4, 5, 6],
    price: [0, 600, 1000, 1600, 2400, 3200],
    parentPowerup: POWERUP.SNOWBALL
  },
  {
    levelMax: 6,
    color: COLORS.snow,
    desc: "Increase snowball speed up to",
    action: [100, 110, 120, 130, 140, 150],
    price: [0, 650, 1100, 1650, 2350, 3100],
    parentPowerup: POWERUP.SNOWBALL
  },
  {
    levelMax: 6,
    color: COLORS.speed,
    desc: "Upgrade Speed Boost up to",
    action: [100, 110, 120, 130, 140, 150],
    price: [0, 750, 1250, 1800, 2400, 3350],
    parentPowerup: POWERUP.SPEED
  },
  {
    levelMax: 6,
    color: COLORS.jump,
    desc: "Upgrade Mega Jump power up to",
    action: [100, 110, 120, 130, 140, 150],
    price: [0, 950, 1400, 1950, 2600, 3550],
    parentPowerup: POWERUP.JUMP
  },
  {
    levelMax: 6,
    color: COLORS.exchange,
    desc: "Increase Exchange Rocket speed up to",
    action: [100, 110, 120, 130, 140, 150],
    price: [0, 950, 1400, 1950, 2600, 3550],
    parentPowerup: POWERUP.EXCHANGE
  },
  {
    levelMax: 6,
    color: COLORS.shield,
    desc: "Upgrade Shield's time up to",
    action: [100, 120, 140, 160, 180, 200],
    price: [0, 1000, 1500, 2150, 2900, 3750],
    parentPowerup: POWERUP.SHIELD
  }];