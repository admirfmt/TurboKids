import { WIDTH, HEIGHT } from "../config/constants.js";

export class ScreenEffects {
  constructor() {
    this.fadeState = null;
    this.flashState = null;
    this.shakeState = null;
  }

  get isFading() {
    return this.fadeState != null;
  }

  fade(duration, onDone) {
    this.fadeState = {
      t: 0,
      duration,
      onDone
    };
  }

  flash(duration) {
    this.flashState = {
      t: 0,
      duration
    };
  }

  shake(magnitude, duration) {
    this.shakeState = {
      t: 0,
      duration,
      magnitude
    };
  }

  update(dt) {
    if (this.fadeState) {
      this.fadeState.t += dt;
      if (this.fadeState.t >= this.fadeState.duration) {
        const { onDone } = this.fadeState;
        this.fadeState = null;
        onDone?.();
      }
    }
    if (this.flashState && (this.flashState.t += dt) >= this.flashState.duration)
      this.flashState = null;
    if (this.shakeState && (this.shakeState.t += dt) >= this.shakeState.duration)
      this.shakeState = null;
  }

  shakeOffset() {
    if (!this.shakeState)
      return [0, 0];
    const m = this.shakeState.magnitude * WIDTH;
    return [(Math.random() * 2 - 1) * m, (Math.random() * 2 - 1) * m];
  }

  draw(ctx) {
    if (this.flashState) {
      ctx.fillStyle = `rgba(255,255,255,${1 - this.flashState.t / this.flashState.duration})`;
      ctx.fillRect(0, 0, WIDTH, HEIGHT);
    }
    if (this.fadeState) {
      ctx.fillStyle = `rgba(255,255,255,${Math.min(1, this.fadeState.t / this.fadeState.duration)})`;
      ctx.fillRect(0, 0, WIDTH, HEIGHT);
    }
  }
}

export const screenFx = new ScreenEffects();