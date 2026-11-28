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

function drawLossCount(lossCount) {
  let x = 400;
  for (let index = 0; index < lossCount; index++) {
    r.DrawCircle(x, 100, 10, r.PINK);
    x += 30;
  }
}

function update(balls, world) {
  for (const ball of balls) {
    ball.y += 5;
    if (ball.y === 200) balls.push(create());
  }
  if (balls[0].y >= r.GetScreenHeight()) {
    balls.shift();
    world.lossCount -= 1;
  }
  if (isBallFallenInBasket(balls, world.basket)) {
    world.count += 1;
    balls.shift();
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
  drawLossCount,
};
