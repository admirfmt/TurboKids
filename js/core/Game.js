import { renderer } from "./Renderer.js";

export class Game {
  constructor() {
    this.factories = new Map();
    this.scene = null;
    this.phase = "loading";
    this.loadRatio = 0;
    this.lastTime = 0;
    this.canvas = renderer.canvas;
  }

  register(name, SceneClass) {
    this.factories.set(name, SceneClass);
  }

  start(firstScene, firstArgs) {
    this.firstScene = [firstScene, firstArgs];
  }
}