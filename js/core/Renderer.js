import { assets } from "./AssetLoader.js";
import { WIDTH, HEIGHT } from "../config/constants.js";

export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
  }

  resetFrame() {
    this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.ctx.globalAlpha = 1;
  }

  image(key, x, y, alpha = 1) {
    const image = assets.image(key);
    if (!img)
      return;
    const { ctx } = this;
    const previous = ctx.globalAlpha;
    ctx.globalAlpha = previous * alpha;
    ctx.drawImage(img, Math.round(x), Math.round(y));
    ctx.globalAlpha = previous;
  }

  frame(key, cellWidth, cellHeight, index, x, y) {
    const img = assets.image;
    if (!img)
      return;
    const columns = Math.max(1, Math.floor(img.width / cellWidth));
    const sx = (index % columns) * cellWidth;
    const sy = Math.floor(index / columns) * cellHeight;
    this.ctx.drawImage(
      img, sx, sy, cellWidth, cellHeight, Math.round(x), Math.round(y), cellWidth, cellHeight,
    );
  }

  tileX(key, offsetX, y = 0) {
    const img = assets.image(key);
    if (!img || !img.width)
      return;
    let x = offsetX % img.width;
    if (x > 0)
      x -= img.width;
    for (; x < WIDTH; x += img.width)
      this.ctx.drawImage(img, Math.round(x), y);
  }

  tileXY(key, offsetX, offsetY) {
    const img = assets.image(key);
    if (!img || !img.width)
      return;
    let x = offsetX % img.width;
    if (x > 0)
      x -= img.width;
    let y = offsetY % img.height;
    if (y > 0)
      y -= img.height;
    for (let y1 = y; y1 < HEIGHT; y1 += img.height) {
      for (let x1 = x; x1 < WIDTH; x1 += img.width)
        this.ctx.drawImage(img, Math.round(x1), Math.round(y1));
    }
  }

  text(value, x, y, style = {}) {
    const {
      size = 16,
      font = "Tondu",
      color = "#fff",
      glow,
      glowWidth = 6,
      align = "left",
      width = 0,
      alpha = 1,
    } = style;
    const { ctx } = this;
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.font = `${size}px ${font}, sans-serif`;
    ctx.textBaseline = "top";
    const lineHeight = style.lineHeight ?? size * 1.05;
    String(value)
      .split("\n")
      .forEach((line, i) => {
        const w = ctx.measureText(line).width;
        let px = x;
        if (width) {
          if (align === "center")
            px = x + (width - w) / 2;
          else if (align === "right")
            px = x + width - w;
        } else if (align === "center")
          px = x - w / 2;
        else if (align === "right")
          px = x - w;
        const py = y + i * lineHeight;
        if (glow) {
          ctx.lineJoin = "round";
          ctx.miterLimit = 2;
          ctx.lineWidth = glowWidth;
          ctx.strokeStyle = glow;
          ctx.strokeText(line, px, py);
        }
        ctx.fillStyle = color;
        ctx.fillText(line, px, py);
      });
    ctx.restore();
  }

  roundRect(x, y, w, h, r) {
    const { ctx } = this;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
}

export const renderer = new Renderer(document.getElementById("game"));