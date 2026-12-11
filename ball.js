const r = require("raylib");

function create() {
  return {
    x: r.GetRandomValue(10, r.GetScreenWidth() - 30),
    y: 0,
    radius: 10,
    velocity: 4,
  };
}

function update(balls) {
  for (const ball of balls) {
    ball.y += ball.velocity;
    if (ball.y === 200) balls.push(create());
  }
}

function draw(balls) {
  for (const ball of balls) r.DrawCircle(ball.x, ball.y, ball.radius, r.PINK);
}

module.exports = {
  create,
  update,
  draw,
};
