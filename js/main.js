import { Game } from "./core/Game.js";
import { MenuScene } from "./scenes/MenuScene.js";

const game = new Game();

game.register('menu', MenuScene);
game.register('play', PlayScene);
game.start('menu', {
  screen: 'intro'
});