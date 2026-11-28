const r = require("raylib");
const b = require("./ball.js");
const c = require("./basket.js");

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
  return { balls, basket, count: 0, lossCount: 3 };
}

function update(world) {
  const { balls, basket } = world;
  if (world.lossCount === 0) {
    return gameOver();
  }
  b.update(balls, world);
  c.update(basket);
}

function gameOver() {
  r.DrawText("GameOver", 200, 200, 22, r.BLACK);
}

function draw(world) {
  const { balls, basket, count, lossCount } = world;
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);
  // r.DrawRectangleGradientV(0, 0, 500, 500, r.GOLD, r.WHITE);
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
  b.drawLossCount(lossCount);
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
