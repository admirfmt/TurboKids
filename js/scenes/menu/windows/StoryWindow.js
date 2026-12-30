import { ui } from "../../../core/Ui.js";
import { MenuWindow } from "../MenuWindow.js";

export class StoryWindow extends MenuWindow {
  static background = 'ImgWinIntroStory';

  draw() {
    if (ui.imageButton('MenuState_ImgButtonOk', 613, 345, {
      tip: 'OK'
    }))
      this.menu.show('main');
  }

  onConfirm() {
    this.menu.show('main');
  }
}