import { COLORS } from "../config/constants.js";
import { renderer } from "../core/Renderer.js";
import { saveStore } from "../core/SaveStore.js";
import { tweens } from "../core/TweenManager.js";
import { ACHIEVEMENTS_COUNT, ACHIEVEMENTS_INFO } from "../data/achievements.js";

export class AchievementManager {
  constructor() {
    this.states = Array(ACHIEVEMENTS_COUNT).fill("off");
    this.sessionCoins = 0;
    this.notifier = {
      title: "",
      desc: "",
      reward: 0,
      alpha: 0,
      visible: false,
    };
  }

  load() {
    this.states = saveStore.get("ach", Array(ACHIEVEMENTS_COUNT).fill("off"),);
  }

  save() {
    saveStore.set("ach", this.states);
  }

  isUnlocked(id) {
    return this.states[id] === "on";
  }

  get unlockedCount() {
    return this.states.filter((s) => s === "on").length;
  }

  activate(id) {
    if (this.isUnlocked(id))
      return;
    this.states[id] = "on";
    this.save();

    const info = ACHIEVEMENTS_INFO[id];
    Object.assign(this.notifier, {
      title: info.title,
      description: info.desc,
      reward: info.reward,
      visible: true,
      alpha: 0,
    });
    this.sessionCoins += info.reward;
    tweens.to(this.notifier, { alpha: 1 }, 0.3, {
      onComplete: () =>
        tweens.to(this.notifier, { alpha: 0 }, 0.3, {
          delay: 2.5,
          onComplete: () => { this.notifier.visible = false; },
        }),
    });
  }

  check(id, value) {
    if (!this.isUnlocked(id) && value >= ACHIEVEMENTS_INFO[id].need)
      this.activate(id);
  }

  increment(id) {
    if (this.isUnlocked(id))
      return;
    if (this.states[id] === "off")
      this.states[id] = 0;
    this.states[id] += 1;
    if (this.states[id] >= ACHIEVEMENTS_INFO[id].need)
      this.activate(id);
  }

  draw() {
    const n = this.notifier;
    if (!n.visible)
      return;
    const { ctx } = renderer;
    // TODO: remove hardcoded values
    const x = 225;
    const y = 40;
    ctx.save();
    ctx.globalAlpha = n.alpha;
    renderer.image("Achievement_ImgAchNotifier", x, y);
    renderer.image("Achievement_ImgAchIconEnabled", x + 12, y + 9);
    renderer.image("Achievement_ImgCoinsSmall", x + 50, y + 40);
    renderer.text(n.title, x + 50, y + 7, {
      size: 14,
      glow: COLORS.blueLight,
      glowWidth: 3,
    });
    renderer.text(n.desc, x + 48, y + 22, {
      size: 13,
      font: "TimKid",
      color: COLORS.blueDark,
    });
    renderer.text(n.reward, x + 62, y + 36, {
      size: 14
    });
    ctx.restore();
  }
}

export const achievements = new AchievementManager();