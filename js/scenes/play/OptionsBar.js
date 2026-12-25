import { audio } from "../../core/AudioManager.js";
import { ui } from "../../core/Ui.js";

const X = 563;
const Y = 374;
const STEP = 24;

export class OptionsBar {
  draw() {
    if (ui.imageButton('Options_ImgOptionsSound', X + STEP * 3 + 12, Y, {
      alpha: audio.soundOn ? 0.8 : 0.3,
      tip: 'Sound'
    }))
      audio.toogleSound();
    if (ui.imageButton('Options_ImgOptionsMusic', X + STEP * 4 + 12, Y, {
      alpha: audio.musicOn ? 0.8 : 0.3,
      tip: 'Music'
    }))
      audio.toogleMusic();
  }
}