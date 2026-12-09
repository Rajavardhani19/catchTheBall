const r = require("raylib");
const ball = require("./ball.js");
const holder = require("./basket.js");
const ballPostition = require("./geometry.js");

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

const checkGameOver = (lossCount) => lossCount === 0;

const update = ({ balls, basket, game }) => {
  if (game.isGameOver) return;

  ball.update(balls);
  holder.update(basket);

  game.lossCount = ballPostition.isBallOnTheGround(balls, game.lossCount);
  game.score = ballPostition.isBallFallenInBasket(balls, basket, game.score);
  game.isGameOver = checkGameOver(game.lossCount);
};

const drawGameOver = () => {
  r.DrawText(
    "GameOver",
    r.GetScreenWidth() / 2,
    r.GetScreenHeight() / 2,
    28,
    r.BLACK,
  );
};

const draw = ({ balls, basket, game }) => {
  r.BeginDrawing();
  r.ClearBackground(r.GOLD);

  if (game.isGameOver) drawGameOver();

  ball.draw(balls);
  holder.draw(basket);
  ball.drawScoreBoard(game);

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
