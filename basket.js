const r = require("raylib");
function create() {
  return {
    center: { x: 50, y: r.GetScreenHeight() - 50 },
    radius: 50,
    startAngle: -90,
    endAngle: 90,
    segments: 30,
    velocity: 8,
  };
}

function draw({ center, radius, startAngle, endAngle, segments }) {
  r.DrawCircleSector(center, radius, startAngle, endAngle, segments, r.BLUE);
}

function IsLeftKeyPressed() {
  return r.IsKeyDown(r.KEY_LEFT);
}

function IsRightKeyPressed() {
  return r.IsKeyDown(r.KEY_RIGHT);
}

function update(basket) {
  if (IsLeftKeyPressed() && basket.center.x - basket.radius != 0)
    basket.center.x -= basket.velocity;
  if (
    IsRightKeyPressed() &&
    basket.center.x + basket.radius != r.GetScreenWidth()
  )
    basket.center.x += basket.velocity;
}

module.exports = { create, draw, update };
