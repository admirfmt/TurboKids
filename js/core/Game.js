export class Game {
  constructor() {
    this.scene = null;
  }

  register(name, SceneClass) {
    this.factories.set(name, SceneClass);
  }

  start(firstScene, firstArgs) {
    this.firstScene = [firstScene, firstArgs];
  }
}