import { RACE } from "../../../config/constants.js";
import { renderer } from "../../../core/Renderer.js";
import { ui } from "../../../core/Ui.js";
import { progress } from "../../../systems/Progress.js";
import { MenuWindow } from "../MenuWindow.js";

export class MarathonWindow extends MenuWindow {
  static background = 'ImgWinMarathon';

  draw() {
    const { menu } = this;
    if (ui.imageButton('MenuState_ImgButtonExit', 100, 300, {
      tip: 'Exit to Menu'
    }))
      menu.show('main');
    if (ui.imageButton('MenuState_ImgButtonAchievements', 160, 300, {
      tip: 'Achievements'
    }))
      menu.showAchievements('marathon');
    renderer.text(RACE.MARATHON_PLAYERS, 545, 107, {
      size: 30
    });
    renderer.text(progress.marathonBest.toFixed(2), 310, 314, {
      size: 24
    });
    if (progress.marathonBest === 0)
      renderer.image('MenuState_ImgMarathonPassed', 395, 245);
    if (ui.imageButton('MenuState_ImgButtonChampionship', 395, 113, {
      tip: 'Go to Championship'
    }))
      menu.show('levels');
    if (progress.marathonUnlocked) {
      if (ui.imageButton('MenuState_ImgButtonPlay', 555, 300, {
        tip: 'START'
      }))
        menu.startGame('marathon');
    } else ui.imageButton('MenuState_ImgButtonLock', 555, 300, {
      tip: `Complete ${RACE.MARATHON_UNLOCK_LEVELS} stages of championship to unlock this mode`
    });
  }

  onConfirm() {
    if (progress.marathonUnlocked)
      this.menu.startGame('marathon');
  }
}