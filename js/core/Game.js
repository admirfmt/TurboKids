import { progress } from "../systems/Progress.js";
import { assets } from "./AssetLoader.js";
import { audio } from "./AudioManager.js";
import { input } from "./Input.js";
import { renderer } from "./Renderer.js";
import { screenFx } from "./ScreenEffects.js";
import { tweens } from "./TweenManager.js";
import { ui } from "./Ui.js";

const MAX_FRAME_TIME = 1 / 30;

export class Game {
  constructor() {
    this.factories = new Map();
    this.scene = null;
    this.phase = "loading";
    this.loadRatio = 0;
    this.lastTime = 0;
    this.canvas = renderer.canvas;
  }

  register(name, SceneClass) {
    this.factories.set(name, SceneClass);
  }

  change(name, args = {}) {
    const SceneClass = this.factories.get(name);
    if (!SceneClass)
      throw new Error(`Unknown scene: ${name}`);
    input.touch.zonesActive = false;
    this.scene = new SceneClass(this, args);
  }

  start(firstScene, firstArgs) {
    this.firstScene = [firstScene, firstArgs];
    input.attach(this.canvas);
    input.onGesture = () => audio.unlock();
    input.onBlur = () => this.scene?.autoPause?.();
    this.canvas.addEventListener("wheel", (e) => {
      if (this.scene?.onWheel?.(e.deltaY * 0.5))
        e.preventDefault();
    }, { passive: false }
    );
    assets.load((ratio) => {
      this.loadRatio = ratio;
    }).then(() => {
      this.phase = "ready";
    });
    requestAnimationFrame((t) => this.#frame(t));
  }

  #frame(now) {
    requestAnimationFrame((t) => this.#frame(t));
    const dt = Math.min(MAX_FRAME_TIME, (now - this.lastTime) / 1000 || 1 / 60);
    this.lastTime = now;
    renderer.resetFrame();
    if (this.phase !== "running") {
      this.#drawLoading();
      this.#waitForStart();
      input.endFrame();
      return;
    }
    ui.beginFrame();
    ui.enabled = !screenFx.isFading;
    audio.update(dt);
    tweens.update(dt);
    screenFx.update(dt);
    this.scene.update(dt);

    const { ctx } = renderer;
    const [shakeX, shakeY] = screenFx.shakeOffset();
    ctx.save();
    ctx.translate(shakeX, shakeY);
    ui.enabled = !screenFx.isFading;
    this.scene.draw();
    ui.drawTooltip();
    screenFx.draw(ctx);
    ui.endFrame();
    this.canvas.classList.toggle("game--pointer", ui.pointerCursor);
    input.endFrame();
  }

  #waitForStart() {
    if (this.phase !== "ready" || input.hasActivity())
      return;
    progress.load();
    this.phase = "running";
    audio.unlock();
    this.change(...this.firstScene);
  }

  #drawLoading() {
    const { ctx } = renderer;
    // background
    ctx.fillStyle = "#1b1530";
    ctx.fillRect(0, 0, 700, 400);
    // progress
    ctx.fillStyle = "#4d356c";
    ctx.fillRect(200, 190, 300, 14);
    // progress loading
    ctx.fillStyle = "#8bd0f0";
    ctx.fillRect(200, 190, 300 * this.loadRatio, 14);
    // title text
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.font = "20px sans-serif";
    ctx.fillText("TURBO KIDS", 350, 170);
    if (this.phase === "ready") {
      ctx.font = "16px sans-serif";
      ctx.fillText("Click or press any key to start", 350, 240);
    }
    ctx.textAlign = "left";
  }
}