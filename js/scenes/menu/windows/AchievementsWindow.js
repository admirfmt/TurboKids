import { COLORS } from "../../../config/constants.js";
import { renderer } from "../../../core/Renderer.js";
import { ui } from "../../../core/Ui.js";
import { ACHIEVEMENTS_COUNT } from "../../../data/achievements.js";
import { achievements } from "../../../systems/AchievementManager.js";
import { AchievementList } from "../AchievementList.js";
import { MenuWindow } from "../MenuWindow.js";

export class AchievementsWindow extends MenuWindow {
  static background = "ImgWinAchievements";

  constructor(menu) {
    super(menu);
    this.list = new AchievementList({
      x: 100,
      y: 90,
      width: 482,
      height: 205,
      columns: 2
    });
  }

  get scrollTarget() {
    return this.list;
  }

  onShow() {
    this.list.reset();
  }

  draw() {
    this.list.draw();
    renderer.text(achievements.unlockedCount, 376, 309, {
      size: 18,
      align: 'right',
      glow: COLORS.blueLight
    });
    renderer.text(ACHIEVEMENTS_COUNT, 390, 316, {
      size: 18,
      glow: COLORS.blueLight,
      glowWidth: 5
    });
    if (ui.imageButton('MenuState_ImgButtonOk', 544, 305, {
      tip: 'OK'
    }))
      this.menu.show(this.menu.achievementsReturn);
  }

  onConfirm() {
    this.menu.show('levels');
  }
}