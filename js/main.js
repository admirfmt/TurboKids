import { Game } from "./core/Game.js";

const game = new Game();

game.register('menu', MenuScene);
game.register('play', PlayScene);
game.start('menu', {
  screen: 'intro'
});