import { Scene } from "./Scene.js";
import { OptionsBar } from "./play/OptionsBar.js";
import { AchievementsWindow } from "./menu/windows/AchievementsWindow.js";
import { audio } from "../core/AudioManager.js";
import { progress } from "../systems/Progress.js";
import { tweens } from "../core/TweenManager.js";
import { screenFx } from "../core/ScreenEffects.js";
import { IntroCreditsWindow } from "./menu/windows/IntroCreditsWindow.js";

const WINDOWS = {
  achievements: AchievementsWindow,
  introCredits: IntroCreditsWindow
};

const FADE_TIME = 0.3;

export class MenuScene extends Scene {
  constructor(game, { screen = 'main', result = null } = {}) {
    super(game);
    this.result = result;
    this.time = 0;
    this.introTime = 0;
    this.isIntro = screen == 'intro';
    this.achievementsReturn = 'levels';
    this.options = new OptionsBar();
    this.windows = Object.fromEntries(Object.entries(WINDOWS).map(([key, WindowClass]) => [key, new WindowClass(this)]));
    this.alphas = Object.fromEntries(Object.keys(WINDOWS).map((key) => [key, 0]));
    this.activeKey = null;
    audio.startAmbient();

    if (this.isIntro)
      this.show('introCredits');
    else {
      audio.playMenuMusic();
      this.show(this.#initialWindow(screen));
      if (screen === 'main')
        audio.play('SndVoiceMenu');
      screenFx.flash(0.01);
    }
  }

  #initialWindow(screen) {
    if (screen === 'gameover')
      return progress.championshipComplete ? 'winChampionship' : 'gameover';
    return screen;
  }

  show(key) {
    this.activeKey = key;
    Object.keys(this.alphas).forEach((k) => tweens.to(this.alphas, { [k]: k === key ? 1 : 0 }, FADE_TIME));
    this.windows[key].onShow();
  }
}