const r = require("raylib");
function create() {
  return { x: Math.random() * 300 + 50, y: 0, radius: 10 };
}

function isBallFallenInBasket(balls, basket) {
  for (const ball of balls) {
    return (
      ball.x > basket.center.x - basket.radius &&
      ball.x < basket.center.x + basket.radius &&
      ball.y >= basket.center.y &&
      ball.y <= basket.center.y + ball.radius
    );
  }
}

function update(balls) {
  for (const ball of balls) {
    ball.y += 5;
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
  isBallFallenInBasket,
};
