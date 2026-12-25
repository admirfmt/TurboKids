export class Input {
  constructor() {
    this.keys = new Set();
    this.pressed = new Set();
    this.mouse = {
      x: -1,
      y: -1,
      down: false,
      clicked: false,
    };
    this.touch = {
      enabled: false,
      jumpPulse: false,
      shoot: false,
      zonesActive: false,
    };
    this.onGesture = () => { };
    this.onBlur = () => { };
    this.canvas = null;
  }

  consumeClick() {
    const had = this.mouse.clicked;
    this.mouse.clicked = false;
    return had;
  }
}

export const input = new Input();