"use strict";
const canvas = document.querySelector("#portrait");
const context = canvas.getContext("2d");
let pointer = null;
let pressed = false;
let frameCount = 0;
function locate(event) {
  const rect = canvas.getBoundingClientRect();
  pointer = { x: (event.clientX - rect.left) * 600 / rect.width, y: (event.clientY - rect.top) * 600 / rect.height };
}
canvas.addEventListener("pointermove", locate);
canvas.addEventListener("pointerdown", event => {
  locate(event);
  canvas.setPointerCapture(event.pointerId);
  pressed = true;
});
canvas.addEventListener("pointerup", event => {
  pressed = false;
  if (event.pointerType === "touch") pointer = null;
});
canvas.addEventListener("pointerleave", () => { if (!pressed) pointer = null; });
canvas.addEventListener("pointercancel", () => { pressed = false; pointer = null; });
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
function draw() {
  frameCount++;
  context.fillStyle = "#000";
  context.fillRect(0, 0, 600, 600);
  context.textAlign = "center";
  context.textBaseline = "middle";
  const time = frameCount * 0.045;
  const inside = pointer && pointer.x >= 0 && pointer.x < 600 && pointer.y >= 0 && pointer.y < 600;
  for (let row = -1; row < 22; row++) {
    for (let col = -1; col < 12; col++) {
      const x = col * 60 + (row % 2 === 0 ? 0 : 30);
      const y = row * 29 + 14;
      const wave = Math.sin(Math.hypot(x - 300, y - 300) * 0.035 - time);
      const influence = inside ? clamp(1 - Math.hypot(x - pointer.x, y - pointer.y) / 100, 0, 1) : 0;
      const face = influence > 0 ? "(ಥ﹏ಥ)" : "(≧▽≦)";
      const flat = pressed && inside;
      context.font = `${flat ? 15 : 15 + wave * 2 + influence * 3}px monospace`;
      context.fillStyle = flat ? "rgb(255,35,50)" : `rgb(${Math.round(clamp(180 + wave * 50 + influence * 75, 0, 255))},${Math.round(15 + influence * 45)},${Math.round(30 + influence * 40)})`;
      context.fillText(face, x, y);
    }
  }
  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
