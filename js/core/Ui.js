import { assets } from "./AssetLoader.js";
import { renderer } from "./Renderer.js";
import { audio } from "./AudioManager.js";
import { input } from "./Input.js";
import { COLORS } from "../config/constants.js";

const { ctx } = renderer;

export class Ui {
  constructor() {
    this.enabled = true;
    this.tip = null;
    this.hot = null;
    this.lastHot = null;
    this.pointerCursor = false;
  }

  beginFrame() {
    this.tip = null;
    this.hot = null;
    this.pointerCursor = false;
  }

  endFrame() {
    this.lastHot = this.hot;
  }

  isHover(x, y, w, h) {
    const { mouse } = input;
    return (this.enabled && mouse.x >= x && mouse.x < x + w && mouse.y >= y && mouse.y < y + h);

  }

  setToolTip(text, x, y) {
    this.tip = { text, x, y };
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

  image(key, x, y, tip, alpha = 1) {
    const img = assets.image(key);
    if (!img)
      return;
    renderer.image(key, x, y, alpha);
    if (tip && this.isHover(x, y, img.width, img.height))
      this.setToolTip(tip, x, y);
  }

  textButton(label, x, y, scale = 1) {
    const hover = this.isHover(x, y, 170 * scale, 40 * scale);
    renderer.text(label, x, y + 3 * scale,
      {
        size: 22 * scale,
        glow: hover ? COLORS.yellowHover : COLORS.violet,
        glowWidth: 8 * scale
      }
    );
    if (hover)
      this.#markHot(`t${label}${x}${y}`);
    return hover && this.#consumeClick();
  }

  drawTooltip() {
    const tip = this.tip;
    if (!tip)
      return;
    let { x } = tip;
    let width = Math.min(144, Math.max(50, tip.text.length * 10));
    if (["Pause", "Restart", "Exit", "Sound", "Music"].includes(tip.text)) {
      width = 60;
      x -= 22;
    }
    ctx.save();
    ctx.font = "13px TimKid.sans-serif";
    const lines = this.#wrap(tip.text, width - 8);
    const height = lines.length * 14 + 6;
    const left = Math.min(Math.max(x, 2), 700 - width - 2);
    const top = Math.max(2, tip.y - height - 2);

    ctx.globalAlpha = 0.85;
    ctx.fillStyle = "#3b3156";
    renderer.roundRect(left, top, width, height, 10);
    ctx.fill();

    ctx.globalAlpha = 1;
    ctx.fillStyle = "#eeeeee";
    ctx.texBaseline = "top";
    ctx.textAlign = "center";
    lines.forEach((line, i) => ctx.fillText(line, left + width / 2, top + 3 + i * 14));
    ctx.restore();
  }

  #wrap(text, maxWidth) {
    const lines = [];
    let current = "";
    for (const word of text.replace(/<br>/g, " \n ").split(" ")) {
      if (word === "\n") {
        lines.push(current);
        current = "";
        continue;
      }

      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width > maxWidth && current) {
        lines.push(current);
        current = word;
      } else current = candidate;
    }
    lines.push(current);
    return lines;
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