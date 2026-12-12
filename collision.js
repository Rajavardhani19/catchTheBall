const r = require("raylib");

const isBallCollideWithBasket = (ball, basket) => {
  return (
    ball.x > basket.center.x - basket.radius &&
    ball.x < basket.center.x + basket.radius &&
    ball.y + ball.radius >= basket.center.y &&
    ball.y + ball.radius <= basket.center.y + ball.radius
  );
};

const isBallFallenInBasket = (balls, basket, score) => {
  let cs = score;
  for (const ball of balls) {
    if (isBallCollideWithBasket(ball, basket)) {
      cs++;
      balls.shift();
    }
  }
  return cs;
};

const isBallOnTheGround = (balls, lossCount) => {
  if (balls[0].y >= r.GetScreenHeight()) {
    balls.shift();
    lossCount--;
  }
  return lossCount;
};

module.exports = { isBallFallenInBasket, isBallOnTheGround };
