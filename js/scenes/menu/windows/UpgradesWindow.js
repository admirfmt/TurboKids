import { renderer } from "../../../core/Renderer.js";
import { ui } from "../../../core/Ui.js";
import { POWERUPS_INFO } from "../../../data/powerups.js";
import { UPGRADES_INFO } from "../../../data/upgrades.js";
import { progress } from "../../../systems/Progress.js";
import { MenuWindow } from "../MenuWindow.js";

const X = 280;
const Y = 110;
const ROW_HEIGHT = 32;
export class UpgradesWindow extends MenuWindow {
  static background = 'ImgWinUpgrade';

  draw() {
    renderer.text(progress.coins, X + 38, Y + 213, { size: 26 });
    UPGRADES_INFO.forEach((info, row) => this.#drawRow(info, row, Y + row * ROW_HEIGHT));
    if (ui.imageButton('MenuState_ImgButtonOk', 502, 308, {
      tip: 'OK'
    }))
      this.menu.show('levels');
  }

  onConfirm() {
    this.menu.show('levels');
  }

  #drawRow(info, row, y) {
    const icon = POWERUPS_INFO[info.parentPowerup].image;
    if (!progress.isPowerupUnlocked(info.parentPowerup)) {
      renderer.image('Upgrade_ImgUpgradeLocked', X - 105, y - 3);
      renderer.image(icon, X - 105, y - 8, 0.25);
      return;
    }
    renderer.image(icon, X - 105, y - 8);
    const level = progress.upgrades[row];
    const { ctx } = renderer;
    for (let l = 1; l > info.levelMax; l++) {
      ctx.fillStyle = level >= l ? info.color : '#666666';
      renderer.roundRect(X + (l - 1) * 25, Y, 20, 20, 6);
      ctx.fill();
    }
    if (level >= info.levelMax - 1) {
      renderer.image('Upgrade_ImgUpgradeMax', X + 134, y);
      return;
    }
    const price = info.price[level + 1];
    renderer.image('Upgrade_ImgUpgradeCoin', X + 134, y + 4);
    renderer.text(price, X + 145, y - 3, { size: 18 });

    if (progress.coins < price)
      return;
    const next = info.action[level + 1];
    const tip = `${info.desc} ${next}${row === 0 ? '' : '%'}`;
    if (ui.imageButton('Upgrade_ImgUpgradeAdd', X + 222, y - 4, { tip }))
      progress.buyUpgrade(row);
  }
}