import { POWERUP } from "../config/constants.js";

export const POWERUPS_INFO = Object.freeze([
  // TODO: add images
  { image: null, description: null, score: 30 },
  {
    image: "Powerup_ImgPowerupBulletSnowball",
    description: "Freeze Gun",
    score: 25,
  },
  {
    image: "Powerup_ImgPowerupSpeed",
    description: "Speed Boost",
    score: 50,
  },
  {
    image: "Powerup_ImgPowerupJump",
    description: "Mega Jump",
    score: 100,
  },
  {
    image: "Powerup_ImgPowerupBulletExchange",
    description: "Exchange Rocket",
    score: 200,
  },
  {
    image: "Powerup_ImgPowerupShield",
    description: "Shield",
    score: 100,
  },
  {
    image: "Powerup_ImgPowerupBulletTrap",
    description: "Roots Trap",
    score: 300,
  },
  { image: null, description: null, score: 5 },
]);

export const MARATHON_PLACEMENT = Object.freeze([
  null, 20, 30, 10, 10, 10, 5, 5,
]);
export { POWERUP };