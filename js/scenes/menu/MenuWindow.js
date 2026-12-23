export class MenuWindow {
  static background = '';

  constructor(menu) {
    this.menu = menu;
  }

  onShow() { }
  draw() { }
  onConfirm() { }

  get scrollTarget() {
    return null;
  }
}