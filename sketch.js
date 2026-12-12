const r = require("raylib");
const ball = require("./ball.js");
const holder = require("./basket.js");
const ballPostition = require("./collision.js");
const gameUI = require("./gameUI.js");

const running = () => {
  return !r.WindowShouldClose();
};

const setup = () => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(800, 800, "catch a ball");
  r.SetTargetFPS(50);

  const balls = [ball.create()];
  const basket = holder.create();
  const game = { score: 0, lossCount: 4, isGameOver: false };
  return { balls, basket, game };
};

const update = ({ balls, basket, game }) => {
  if (game.isGameOver) return;

  ball.update(balls);
  holder.update(basket);

  game.lossCount = ballPostition.isBallOnTheGround(balls, game.lossCount);
  game.score = ballPostition.isBallFallenInBasket(balls, basket, game.score);
  game.isGameOver = game.lossCount === 0;
};

const draw = ({ balls, basket, game }) => {
  r.BeginDrawing();
  r.ClearBackground(r.GOLD);

  ball.draw(balls);
  holder.draw(basket);
  gameUI.drawScoreBoard(game);

  if (game.isGameOver) gameUI.drawGameOver();

  r.EndDrawing();
};

const teardown = () => {
  r.CloseWindow();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
