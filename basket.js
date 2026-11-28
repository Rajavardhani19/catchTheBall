const r = require("raylib");

function IsLeftKeyPressed() {
  return r.IsKeyDown(r.KEY_LEFT);
}
function IsRightKeyPressed() {
  return r.IsKeyDown(r.KEY_RIGHT);
}
function update(basket) {
  if (IsLeftKeyPressed() && basket.center.x - basket.radius != 0)
    basket.center.x -= 5;
  if (IsRightKeyPressed() && basket.center.x + basket.radius != 500)
    basket.center.x += 5;
}
module.exports = { update };
