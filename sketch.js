const r = require("raylib");
const b = require("./ball.js");
function running() {
  return !r.WindowShouldClose();
}

function setup() {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(500, 500, "catch a ball");
  r.SetTargetFPS(50);
  const balls = [b.create()];
  const basket = {
    center: { x: 50, y: 450 },
    radius: 50,
    startAngle: -90,
    endAngle: 90,
    segments: 8,
  };

  return { balls, basket, count: 0 };
}

function IsLeftKeyPressed() {
  return r.IsKeyDown(r.KEY_LEFT);
}
function IsRightKeyPressed() {
  return r.IsKeyDown(r.KEY_RIGHT);
}

function update(world) {
  const { balls, basket } = world;
  b.update(balls);
  if (IsLeftKeyPressed() && basket.center.x - basket.radius != 0)
    basket.center.x -= 5;
  if (IsRightKeyPressed() && basket.center.x + basket.radius != 500)
    basket.center.x += 5;
  if (b.isBallFallenInBasket(balls, basket)) {
    world.count += 1;
    balls.shift();
  }
  if (balls[0].y >= r.GetScreenHeight()) balls.shift();
}

function draw(world) {
  const { balls, basket, count } = world;
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);
  r.DrawRectangleGradientV(0, 0, 500, 500, r.GOLD, r.WHITE);
  b.draw(balls);
  r.DrawCircleSector(
    basket.center,
    basket.radius,
    basket.startAngle,
    basket.endAngle,
    basket.segments,
    r.BLUE,
  );
  r.DrawText(`Score: ${count}`, 400, 50, 16, r.BLACK);
  r.EndDrawing();
}

function teardown() {
  r.CloseWindow();
}

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
