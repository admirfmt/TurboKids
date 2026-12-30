import { Scene } from "./Scene.js";
import { OptionsBar } from "./play/OptionsBar.js";
import { AchievementsWindow } from "./menu/windows/AchievementsWindow.js";
import { audio } from "../core/AudioManager.js";
import { progress } from "../systems/Progress.js";
import { tweens } from "../core/TweenManager.js";
import { screenFx } from "../core/ScreenEffects.js";
import { IntroCreditsWindow } from "./menu/windows/IntroCreditsWindow.js";
import { IntroStoryWindow } from "./menu/windows/IntroStoryWindow.js";
import { MainWindow } from "./menu/windows/MainWindow.js";
import { input } from "../core/Input.js";
import { renderer } from "../core/Renderer.js";
import { ui } from "../core/Ui.js";
import { CreditsWindow } from "./menu/windows/CreditsWindow.js";
import { StoryWindow } from "./menu/windows/StoryWindow.js";
import { LevelsWindow } from "./menu/windows/LevelsWindow.js";
import { MarathonWindow } from "./menu/windows/MarathonWindow.js";
import { UpgradesWindow } from "./menu/windows/UpgradesWindow.js";

const WINDOWS = {
  achievements: AchievementsWindow,
  credits: CreditsWindow,
  introCredits: IntroCreditsWindow,
  introStory: IntroStoryWindow,
  levels: LevelsWindow,
  main: MainWindow,
  marathon: MarathonWindow,
  story: StoryWindow,
  upgrades: UpgradesWindow
};

const SNOW_LAYERS = [
  ['ImgSnowMenu1', -20, 40],
  ['ImgSnowMenu2', -14, 55],
  ['ImgSnowMenu3', -14, 22],
  ['ImgSnowMenu4', -7, 28],
  ['ImgSnowMenu5', -14, 14],
  ['ImgSnowMenu5', 7, 7]
];

const FADE_TIME = 0.3;
const INTRO_CREDITS_TIME = 3;
const INTRO_TOTAL_TIME = 8;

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

  showAchievements(returnTo) {
    this.achievementsReturn = returnTo;
    this.show('achievements');
  }

  startGame(mode) {
    audio.play('SndVoiceStart');
    audio.fadeOutMusic(0.8);
    screenFx.fade(0.8, () => this.game.change('play', { mode }));
  }

  update(dt) {
    this.time += dt;
    if (this.isIntro) {
      this.#updateIntro(dt);
      return;
    }
    if (screenFx.isFading)
      return;
    if (input.wasPressed('KeyM')) {
      audio.play('SndMouseClick');
      audio.toogleMusic();
    }
    if (input.wasPressed('KeyX', 'Space')) {
      audio.play('SndMouseClick');
      this.windows[this.activeKey].onConfirm();
    }
  }

  #updateIntro(dt) {
    this.introTime += dt;
    if (this.activeKey === 'introCredits' && this.introTime > INTRO_CREDITS_TIME) {
      screenFx.flash(0.4);
      audio.play('SndPhoto');
      this.show('introStory');
    } else if (this.activeKey === 'introStory' && this.introTime > INTRO_TOTAL_TIME)
      this.#endIntro();
    if ((input.consumeClick() || input.wasPressed('KeyX', 'Space')) && this.introTime > 0.5)
      this.#endIntro();
  }

  #endIntro() {
    this.isIntro = false;
    screenFx.flash(0.4);
    audio.play('SndPhoto');
    audio.playMenuMusic();
    audio.play('SndVoiceMenu');
    this.show('main');
  }

  draw() {
    renderer.image('MenuState_ImgBackgroundMenu', 0, 0);
    const t = this.time;
    for (const [image, vx, vy] of SNOW_LAYERS)
      renderer.tileXY(`MenuState_${image}`, vx * t, vy * t);
    renderer.tileX(`PlayState_ImgPanoramaShadow`, -t * 14);

    const { ctx } = renderer;
    for (const [key, window] of Object.entries(this.windows)) {
      const alpha = this.alphas[key];
      if (alpha < 0.01)
        continue;
      ctx.save();
      ctx.globalAlpha = alpha;
      ui.enabled = key === this.activeKey && !screenFx.isFading && !this.isIntro;
      renderer.image(`MenuState_${window.constructor.background}`, 0, 0);
      window.draw();
      ctx.restore();
    }
    ui.enabled = !screenFx.isFading;
    if (!this.isIntro)
      this.options.draw();
  }
}