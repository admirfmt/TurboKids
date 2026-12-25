import { COLORS } from "../../config/constants.js";
import { input } from "../../core/Input.js";
import { renderer } from "../../core/Renderer.js";
import { ACHIEVEMENTS_COUNT, ACHIEVEMENTS_INFO } from "../../data/achievements.js";
import { achievements } from "../../systems/AchievementManager.js";

const ROW_HEIGHT = 53;

export class AchievementList {
  constructor({ x, y, width, height, columns }) {
    Object.assign(this, { x, y, width, height, columns });
    this.scroll = 0;
    this.rowsPerColumn = Math.ceil(ACHIEVEMENTS_COUNT / columns);
    this.maxScroll = Math.max(0, this.rowsPerColumn * ROW_HEIGHT - height);
  }

  reset() {
    this.scroll = 0;
  }

  scrollBy(delta) {
    this.scroll = Math.min(this.maxScroll, Math.max(0, this.scroll + delta));
  }

  containsMouse() {
    const { mouse } = input;
    return (
      this.maxScroll > 0 &&
      mouse.x > this.x &&
      mouse.x < this.x + this.width + 14 &&
      mouse.y > this.y &&
      mouse.y < this.y + this.height
    );
  }

  draw() {
    const { ctx } = renderer;
    const columnWidth = Math.floor(this.width / this.columns);
    ctx.save();
    ctx.beginPath();
    ctx.rect(this.x, this.y, this.width + 14, this.height);
    ctx.clip();
    ACHIEVEMENTS_INFO.forEach((info, i) => {
      const cx = this.x + Math.floore(i / this.rowsPerColumn) * columnWidth;
      const cy = this.y + (i % this.rowsPerColumn) * ROW_HEIGHT - this.scroll;
      const on = achievements.isUnlocked(i);
      renderer.image(on ? "Achievement_ImgAchIconEnabled" : "Achievement_ImgAchIconDisabled", cx, cy + 2);
      renderer.image("Achievement_ImgCoinsSmall", cx + 38, cy + 33, on ? 1 : 0.3);
      renderer.text(info.title, cx + 38, cy, {
        size: 14,
        glow: COLORS.blueLight,
        glowWidth: 3,
      });
      renderer.text(info.desc, cx + 36, cy + 15, {
        size: 13,
        font: "TimKid",
        color: COLORS.blueDark,
      });
      renderer.text(info.reward, cx + 50, cy + 29, {
        size: 14,
        alpha: on ? 1 : 0.6,
      });
    });
    ctx.restore();
    if (this.maxScroll > 0)
      this.#drawScrollbar();
  }

  #drawScrollbar() {
    const { ctx } = renderer;
    const x = this.x + this.width + 2;
    ctx.fillStyle = "#36b2c0";
    renderer.roundRect(x, this.y, 10, this.height, 5);
    ctx.fill();
    const total = this.rowsPerColumn * ROW_HEIGHT;
    const thumb = Math.max(20, (this.height * this.height) / total);
    ctx.fillStyle = "#fff";
    renderer.roundRect(x, this.y + ((this.height - thumb) * this.scroll) / this.maxScroll, 10, thumb, 5);
    ctx.fill();
  }
}