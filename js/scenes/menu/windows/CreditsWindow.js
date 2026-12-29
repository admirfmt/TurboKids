import { ui } from "../../../core/Ui.js";
import { MenuWindow } from "../MenuWindow.js";

// Original creators
const LINKS = [
  ['EUGENE YAILENKO', 201, 125, 1.3, 'http://yailenko.com/'],
  ['KEVIN HANSEN', 202, 204, 0.9, 'http://vorpal86.snesorama.us/'],
  ['JEWELBEAT.COM', 199, 262, 0.9, 'http://www.jewelbeat.com/'],
  ['POW STUDIOS', 427, 205, 0.6, 'http://powstudios.com/'],
  ['SILVEIRA NETO', 427, 223, 0.6, 'http://silveiraneto.net/'],
  ['MOY STUDIOS', 427, 240, 0.6, 'http://moy-studio.deviantart.com/'],
  ['MR.BEAST', 427, 257, 0.6, 'http://mrbeast.org/'],
  ['FATCOW', 427, 273, 0.6, 'http://fatcow.com/free-icons'],
  ['AILS', 427, 290, 0.6, 'http://ails.deviantart.com/']
];
export class CreditsWindow extends MenuWindow {
  static background = 'ImgWinCredits';

  draw() {
    for (const [label, x, y, scale, url] of LINKS)
      if (ui.textButton(label, x, y, scale))
        window.open(url, '_blank', 'noopener');
    if (ui.imageButton('MenuState_ImgButtonOk', 500, 305, {
      tip: 'OK'
    }))
      this.menu.show('main');
  }

  onConfirm() {
    this.menu.show('main');
  }
}