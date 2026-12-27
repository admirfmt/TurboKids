import { LEVELS } from "../data/levels.js";
import { progress } from "../systems/Progress.js";
import { Scene } from "./Scene.js";

const STATE = Object.freeze({
  START: 'start',
  PLAY: 'play',
  PAUSE: 'pause',
  FINISH: 'finish'
});
export class PlayScene extends Scene {
  constructor(game, { mode }) {
    super(game);
    this.isChampionship = mode === 'champioship';
    this.state = STATE.START;
    this.levelIndex = progress.currentLevel;

    const level = LEVELS[this.levelIndex];
    this.distanceMeters = level.distance;
    this.positionToWin = level.positionToWin;
    this.elapsed = 0;
    this.scrollX = 0;
    this.snowOffset = 0;
    this.cameraOffset = 0;
    this.positionPulse = 0;
    this.combo = {
      timer: 0,
      multiplier: 1
    };

  }
}