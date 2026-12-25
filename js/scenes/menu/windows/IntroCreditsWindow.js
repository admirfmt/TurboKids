import { renderer } from "../../../core/Renderer.js";
import { MenuWindow } from "../MenuWindow.js";

export class IntroCreditsWindow extends MenuWindow {
  static background = 'ImgWinIntroEmpty';

  draw() {
    renderer.image('MenuState_ImgWinIntroCredits', 205, 160);
  }
}