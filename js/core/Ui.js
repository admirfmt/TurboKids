import { assets } from "./AssetLoader.js";
import { renderer } from "./Renderer.js";
import { audio } from "./AudioManager.js";
import { input } from "./Input.js";

const { ctx } = renderer;

export class Ui {
  constructor() {
    this.enabled = true;
    this.tip = null;
    this.hot = null;
    this.lastHot = null;
    this.pointerCursor = false;
  }

  isHover(x, y, w, h) {
    const { mouse } = input;
    return (this.enabled && mouse.x >= x && mouse.x < x + w && mouse.y >= y && mouse.y < y + h);

  }

  imageButton(key, x, y, { alpha = 1, tip } = {}) {
    const img = assets.image(key);
    if (!img)
      return false;
    const hover = this.isHover(x, y, img.width, img.height);
    const previous = ctx.globalAlpha;
    ctx.drawImage(img, Math.round(x), Math.round(y));
    if (hover) {
      ctx.globalCompositeOperation = "screen";
      ctx.drawImage(img, Math.round(x), Math.round(y));
      ctx.globalCompositeOperation = "source-over";
      this.#markHot(`t${key}${x}${y}`);
      if (tip)
        this.setToolTip(tip, x, y);
    }
    ctx.globalAlpha = previous;
    return hover && this.#consumeClick();
  }

  #markHot(id) {
    this.pointerCursor = true;
    if (this.lastHot !== id)
      audio.play("SndMouseOver");
    this.hot = id;
  }

  #consumeClick() {
    if (!input.consumeClick())
      return false;
    audio.play("SndMouseClick");
    return true;
  }
}

export const ui = new Ui();