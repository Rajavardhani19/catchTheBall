function isBallFallenInBasket(ball, basket) {
  if (basket.x > ball.x && ball.x < basket.x + basket.width)
    if (ball.y >= basket.y) return true;
  return false;
}
// const ball={x:}
// const basket={}
