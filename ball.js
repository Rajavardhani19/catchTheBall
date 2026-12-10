const r = require("raylib");

function create() {
  return {
    x: r.GetRandomValue(10, r.GetScreenWidth() - 30),
    y: 0,
    radius: 10,
    velocity: 4,
  };
}

function drawScoreBoard({ lossCount, score }) {
  r.DrawText(`Score: ${score}`, r.GetScreenWidth() - 100, 50, 16, r.BLACK);

  let x = r.GetScreenWidth() - 100;
  for (let index = 0; index < lossCount; index++) {
    r.DrawCircle(x, 100, 10, r.PINK);
    x += 30;
  }
}

function moveTheBalls(balls) {
  for (const ball of balls) {
    ball.y += ball.velocity;
    if (ball.y === 200) balls.push(create());
  }
}

function update(balls) {
  moveTheBalls(balls);
}

function draw(balls) {
  for (const ball of balls) r.DrawCircle(ball.x, ball.y, ball.radius, r.PINK);
}

module.exports = {
  create,
  update,
  draw,
  drawScoreBoard,
};
