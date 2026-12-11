const r = require("raylib");

const drawGameOver = () => {
  r.DrawText(
    "GameOver",
    r.GetScreenWidth() / 2,
    r.GetScreenHeight() / 2,
    35,
    r.BLACK,
  );
};

const drawScoreBoard = ({ lossCount, score }) => {
  let x = r.GetScreenWidth() - 100;

  r.DrawText(`Score: ${score}`, x, 50, 16, r.BLACK);
  for (let index = 0; index < lossCount; index++) {
    r.DrawCircle(x + index * 30, 100, 10, r.PINK);
  }
};

module.exports = { drawGameOver, drawScoreBoard };
