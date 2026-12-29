import { ui } from "../../../core/Ui.js";
import { MenuWindow } from "../MenuWindow.js";

export class MainWindow extends MenuWindow {
  static background = 'ImgWinMenu';

  draw() {
    if (ui.textButton('CHAMPIONSHIP', 99, 204))
      this.menu.show('levels');
    if (ui.textButton('THE BIG MARATHON', 99, 248))
      this.menu.show('marathon');
    if (ui.imageButton('MenuState_ImgButtonCredits', 634, 10))
      this.menu.show('credits');
    if (ui.imageButton('MenuState_ImgButtonStory', 588, 178))
      this.menu.show('story');
  }

  onConfirm() {
    this.menu.show('levels');
  }
}