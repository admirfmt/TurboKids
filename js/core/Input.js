import { HEIGHT, WIDTH } from "../config/constants.js";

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

  attach(canvas) {
    this.canvas = canvas;
    addEventListener("keydown", (e) => this.#onKeyDown(e));
    addEventListener("keyup", (e) => this.keys.delete(e));
    addEventListener("blur", () => {
      this.keys.clear();
      this.onBlur();
    });
    canvas.addEventListener("mousemove", (e) => this.#updateMouse(e));
    canvas.addEventListener("mousedown", (e) => {
      this.#updateMouse(e);
      this.mouse.down = true;
      this.mouse.clicked = true;
      this.onGesture();
      canvas.focus();
    });
    addEventListener("mouseup", () => {
      this.mouse.down = false;
    });
    canvas.addEventListener("touchstart", (e) => this.#onTouchStart(e), {
      passive: false
    });
    canvas.addEventListener("touchend", (e) => {
      e.preventDefault();
      if (e.touches.length === 0)
        this.touch.shoot = false;
    }, { passive: false },
    );
    canvas.addEventListener("touchmove", (e) => e.preventDefault(), {
      passive: false
    });
  }

  isDown(...codes) {
    return codes.some((c) => this.keys.has(c));
  }

  wasPressed(...codes) {
    return codes.some((c) => this.pressed.has(c));
  }

  consumeClick() {
    const had = this.mouse.clicked;
    this.mouse.clicked = false;
    return had;
  }

  hasActivity() {
    return this.mouse.clicked || this.pressed.size > 0;
  }

  endFrame() {
    this.pressed.clear();
    this.mouse.clicked = false;
    this.touch.jumpPulse = false;
    this.touch.shoot = false;
  }

  #onKeyDown(event) {
    if (!this.keys.has(event.code))
      this.pressed.add(event.code);
    this.keys.add(event.code);
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(event.code))
      event.preventDefault();
    this.onGesture();
  }

  #onTouchStart(event) {
    event.preventDefault();
    this.touch.enabled = true;
    this.onGesture();
    for (const t of event.changedTouches) {
      this.#updateMouse(t);
      this.mouse.clicked = true;
      if (this.touch.zonesActive) {
        if (this.mouse.x < WIDTH / 2)
          this.touch.jumpPulse = true;
        else this.touch.shoot = true;
      }
    }
  }

  #updateMouse(event) {
    const rect = this.canvas.getBoundingClientRect();
    this.mouse.x = ((event.clientX - rect.left) * WIDTH) / rect.width;
    this.mouse.y = ((event.clientY - rect.top) * HEIGHT) / rect.height;
  }
}

export const input = new Input();