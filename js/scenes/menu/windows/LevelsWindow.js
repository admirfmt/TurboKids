import { COLORS, POWERUP, RACE } from "../../../config/constants.js";
import { renderer } from "../../../core/Renderer.js";
import { ui } from "../../../core/Ui.js";
import { LEVELS, LEVELS_COUNT } from "../../../data/levels.js";
import { POWERUPS_INFO } from "../../../data/powerups.js";
import { progress } from "../../../systems/Progress.js";
import { MenuWindow } from "../MenuWindow.js";

const FINAL = LEVELS_COUNT - 1;

export class LevelsWindow extends MenuWindow {
  static background = 'ImgWinLevelSelect';

  draw() {
    this.#drawStageIcons();
    this.#drawStageInfo();
    this.#drawPowerupRow();
    this.#drawButtons();
  }

  onConfirm() {
    if (progress.championshipComplete)
      this.menu.show('marathon');
    else if (progress.currentLevel === 0)
      this.menu.show('tutorial');
    else this.menu.startGame('championship');
  }

  #drawStageIcons() {
    LEVELS.forEach((level, i) => {
      const { x, y } = level.iconPosition;
      const isFinal = i === FINAL;
      const state = progress.levelStates[i];
      if (state === 'locked')
        renderer.image(isFinal ? 'Levels_ImgLevelFinalLocked' : 'Levels_ImgLevelLocked', x, y);
      else if (state === 'new') {
        if (ui.imageButton(isFinal ? 'Levels_ImgLevelFinalNew' : 'Levels_ImgLevelNew', x, y, {
          tip: `Stage ${i + 1}`
        }))
          progress.currentLevel = i;
      } else if (isFinal)
        renderer.image('Levels_ImgLevelFinalPassed', x, y);
      else if (progress.championshipComplete)
        renderer.image('Levels_ImgLevelPassed', x, y);
      else if (ui.imageButton('Levels_ImgLevelPassed', x, y, {
        tip: `Stage ${i + 1} Place ${progress.levelPlaces[i]}`
      }))
        progress.currentLevel = i;
      if (i === progress.currentLevel && !progress.championshipComplete) {
        renderer.image('Levels_ImgLevelCurrent',
          isFinal ? x + 9 : x,
          isFinal ? y - 26 : y - 35
        );
      }
    }
    );
  }

  #drawStageInfo() {
    if (progress.championshipComplete) {
      renderer.image('Levels_ImgLevelWinChampionship', 464, 102);
      return;
    }
    const level = LEVELS[progress.currentLevel];
    renderer.text(progress.currentLevel === FINAL ? 'FINAL' : `STAGE ${progress.currentLevel + 1}`, 464, 100, {
      size: 21,
      glow: COLORS.blueLight
    });
    [140, 158, 177].forEach((y, i) => renderer.text(level.prize[i], 559, y, {
      size: 18
    }));
    renderer.text(level.distance, 601, 207, {
      size: 18,
      align: 'right'
    });
    renderer.text(level.positionToWin, 581, 232, {
      size: 38
    });
  }

  #drawPowerupRow() {
    const fresh = LEVELS[progress.newestLevel]?.powerupToUnlock ?? [];
    for (let kind = 1; kind < POWERUP.COUNT - 1; kind++) {
      const x = 309 + 34 * (kind - 1);
      const y = 306;
      const info = POWERUPS_INFO[kind];
      if (progress.isPowerupUnlocked(kind))
        ui.image(info.image, x, y, info.description);
      else ui.image(info.image, x, y, `(Locked)<br>${info.description}`, 0.25);
      if (fresh.includes(kind))
        renderer.image('Levels_ImgNew', x + 1, y + 28);
    }
  }

  #drawButtons() {
    const { menu } = this;
    if (ui.imageButton('MenuState_ImgButtonExit', 100, 300, {
      tip: 'Exit to Menu'
    }))
      menu.show('main');
    if (ui.imageButton('MenuState_ImgButtonAchievements', 160, 300, {
      tip: 'Achievements'
    }))
      menu.showAchievements('levels');
    if (ui.imageButton('MenuState_ImgButtonUpgrades', 220, 300, {
      tip: 'Upgrades'
    }))
      menu.show('upgrades');
    if (progress.championshipComplete) {
      if (ui.imageButton('MenuState_ImgButtonMarathon', 555, 300, {
        tip: 'Go to Marathon'
      }))
        menu.show('marathon');
      if (ui.imageButton('MenuState_ImgButtonRestartChampionship', 484, 236)
        && window.confirm('Restart the championship? All progress will be reset.')) {
        progress.reset();
        menu.game.change('menu', {
          screen: 'levels'
        });
      }
      return;
    }
    if (ui.imageButton('MenuState_ImgButtonMarathon', 395, 113, {
      tip: 'Go to Marathon'
    }))
      menu.show('marathon');
    if (progress.currentLevel === 0) {
      if (ui.imageButton('MenuState_ImgButtonOk', 555, 300, {
        tip: 'OK'
      }))
        menu.show('tutorial');
    } else if (ui.imageButton('MenuState_ImgButtonPlay', 555, 300, {
      tip: 'START'
    }))
      menu.startGame('championship');
    if (progress.newestLevel === RACE.MARATHON_UNLOCK_LEVELS)
      renderer.image('Levels_ImgNew', 403, 148);
  }
}