
const GAME_RULES = {
  seconds: 30,
  coverage: 0.78,
  accuracy: 0.78
};

let gc, roomLayer, paperLayer, inkLayer, glyphLayer;
let glyphPixels, player;
let gameState = "ready";
let roundDeadline = 0;
let punishmentStartTime = 0;
let pen = { x: 0, y: 0 };
let previousPen = null;
let writing = false;
let targets = [];
let covered = [];
let goodLength = 0;
let badLength = 0;
let verdictCN = "";
let verdictEN = "";
let textureSeed = 831;

const TAP_CYCLE = 1.8;
const TAP_TIME = 0.82;

class Student {
  drawHand(context, x, y, hurt = false) {
    context.save();
    context.translate(Math.round(x), Math.round(y));

    const skin = hurt ? "#b19a76" : "#c0ae89";

    // 手腕和衣袖。
    px(context, -17, 43, 34, 50, skin);
    px(context, -26, 68, 52, 73, "#5b6a60");
    px(context, -21, 68, 42, 9, "#a4a28a");
    px(context, -16, 78, 5, 58, "#788371");

    // 手掌。
    px(context, -32, -10, 64, 57, skin);
    px(context, -28, -6, 4, 47, "#ceba91");
    px(context, 27, 0, 5, 43, "#8b785a");

    // 四根竖直手指。
    const fingers = [
      [-32, -47, 13, 42],
      [-16, -62, 13, 57],
      [0, -67, 13, 62],
      [16, -53, 13, 48]
    ];

    for (const finger of fingers) {
      px(context, ...finger, skin);
      px(
        context,
        finger[0] + 2,
        finger[1],
        finger[2] - 4,
        3,
        "#d1bd96"
      );
    }

    // 侧向拇指，共五根手指。
    px(context, -46, 9, 18, 22, skin);
    px(context, -52, 4, 12, 19, skin);
    px(context, -49, 5, 7, 3, "#d1bd96");

    segment(
      context,
      [[-22, 15], [-8, 8], [13, 12]],
      "#9b8866",
      2
    );

    segment(
      context,
      [[-12, 30], [11, 28], [22, 22]],
      "#9b8866"
    );

    if (hurt) {
      px(context, -28, 0, 57, 4, "#97503d");
      px(context, -25, 8, 52, 3, "#a55a42");
    }

    context.restore();
  }
}

function setup() {
  const renderer = createCanvas(600, 400);
pixelDensity(1);

function fitGameDisplay() {
  const displayScale = Math.max(0.1, Math.min(
    (window.innerWidth - 24) / 600,
    (window.innerHeight - 24) / 400
  ));

  renderer.elt.style.width = (600 * displayScale) + "px";
  renderer.elt.style.height = (400 * displayScale) + "px";

  renderer.elt.style.imageRendering = "pixelated";
  renderer.elt.style.display = "block";
  renderer.elt.style.margin = "auto";
}
fitGameDisplay();
window.addEventListener("resize", fitGameDisplay);

  gc = drawingContext;
  player = new Student();

  roomLayer = newCanvas();
  paperLayer = newCanvas();
  inkLayer = newCanvas();
  glyphLayer = newCanvas();

  prepareRoom();
  preparePaper();
  prepareGlyph();
  clearWriting();

  const element = renderer.elt;
  element.style.touchAction = "none";
  element.style.cursor = "crosshair";

  element.addEventListener("pointerdown", event => {
    event.preventDefault();
    locatePointer(event);
    element.setPointerCapture(event.pointerId);
    handlePress();
  });

  element.addEventListener("pointermove", event => {
    locatePointer(event);
    if (writing) writeStroke();
  });

  for (const eventName of [
    "pointerup",
    "pointercancel",
    "lostpointercapture"
  ]) {
    element.addEventListener(eventName, () => {
      writing = false;
      previousPen = null;
    });
  }
}

function newCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = 600;
  canvas.height = 400;
  return canvas;
}

function px(context, x, y, w, h, colorValue) {
  context.fillStyle = colorValue;
  context.fillRect(
    Math.round(x),
    Math.round(y),
    Math.round(w),
    Math.round(h)
  );
}

function words(
  context,
  content,
  x,
  y,
  size = 12,
  colorValue = "#c6b995",
  alignment = "left",
  english = false
) {
  context.font = english
    ? `${size}px Georgia, "Times New Roman", serif`
    : `${size}px "SimSun", "Songti SC", serif`;

  context.textAlign = alignment;
  context.textBaseline = "middle";
  context.fillStyle = colorValue;
  context.fillText(content, x, y);
}

function bilingual(
  context,
  chinese,
  english,
  x,
  y,
  chineseSize = 12,
  englishSize = 10,
  colorValue = "#c6b995",
  alignment = "left",
  gap = 15
) {
  // Keep only the English interface text. The calligraphy glyph remains part of the artwork.
  const size = Math.max(englishSize, Math.min(chineseSize, english.length > 42 ? 11 : 18));
  words(context, english, x, y + gap / 2, size, colorValue, alignment, true);
}

function segment(context, points, colorValue, width = 1) {
  context.beginPath();

  points.forEach((point, index) => {
    if (index === 0) context.moveTo(point[0], point[1]);
    else context.lineTo(point[0], point[1]);
  });

  context.strokeStyle = colorValue;
  context.lineWidth = width;
  context.stroke();
}

function textureRandom() {
  textureSeed =
    (Math.imul(textureSeed, 1664525) + 1013904223) >>> 0;

  return textureSeed / 4294967296;
}

function smoothStep(value) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

// 将汉字先画在低分辨率画布上，再逐像素放大。
// 不使用平滑缩放，保留像素字边缘。
function pixelBookTitle(context) {
  const tiny = document.createElement("canvas");
  tiny.width = 12;
  tiny.height = 30;

  const tinyContext = tiny.getContext("2d");

  tinyContext.font = '12px "SimSun", "Songti SC", serif';
  tinyContext.textAlign = "center";
  tinyContext.textBaseline = "top";
  tinyContext.fillStyle = "#000";

  tinyContext.fillText("论", 6, 0);
  tinyContext.fillText("语", 6, 17);

  const data = tinyContext.getImageData(0, 0, 12, 30).data;

  for (let y = 0; y < 30; y++) {
    for (let x = 0; x < 12; x++) {
      if (data[(y * 12 + x) * 4 + 3] > 100) {
        px(
          context,
          85 + x * 2,
          199 + y * 2,
          2,
          2,
          "#444b39"
        );
      }
    }
  }
}

function prepareRoom() {
  const context = roomLayer.getContext("2d");

  px(context, 0, 0, 600, 400, "#252d23");

  for (let i = 0; i < 2000; i++) {
    px(
      context,
      textureRandom() * 600,
      textureRandom() * 145,
      1 + textureRandom() * 3,
      3 + textureRandom() * 12,
      textureRandom() > 0.5 ? "#34392c" : "#20281f"
    );
  }

  // 窗棂。
  px(context, 22, 24, 105, 95, "#19231b");
  px(context, 29, 30, 91, 82, "#485145");

  for (let x = 31; x < 124; x += 18) {
    px(context, x, 27, 5, 88, "#252e23");
  }

  for (let y = 34; y < 113; y += 25) {
    px(context, 27, y, 96, 4, "#252e23");
  }

  // 木桌。
  px(context, 0, 121, 600, 279, "#3c3629");

  for (let y = 122; y < 400; y += 3) {
    px(
      context, 0, y, 600, 1,
      textureRandom() > 0.5 ? "#49412f" : "#302f24"
    );
  }

  for (let i = 0; i < 1300; i++) {
    px(
      context,
      textureRandom() * 600,
      122 + textureRandom() * 278,
      8 + textureRandom() * 70,
      1,
      textureRandom() > 0.5 ? "#554832" : "#292c22"
    );
  }

  for (let y = 151; y < 400; y += 73) {
    px(context, 0, y, 600, 3, "#25291f");
  }

  // 像素线装书。
  px(context, 22, 174, 113, 145, "#20291f");
  px(context, 29, 169, 108, 145, "#8d8870");
  px(context, 24, 165, 106, 143, "#3b4940");
  px(context, 28, 170, 6, 132, "#687260");

  for (let y = 183; y < 300; y += 23) {
    segment(
      context,
      [[27, y], [36, y + 4], [27, y + 8]],
      "#b4ac89"
    );
  }

  px(context, 83, 181, 27, 105, "#b4aa88");
  pixelBookTitle(context);
  px(context, 65, 279, 8, 45, "#753e2b");

  // 砚台。
  px(context, 465, 158, 100, 65, "#17211a");
  px(context, 470, 153, 90, 74, "#202b22");
  px(context, 473, 159, 83, 57, "#505344");
  px(context, 480, 165, 69, 42, "#253026");
  px(context, 485, 169, 57, 28, "#111d17");
  px(context, 489, 171, 39, 2, "#656953");

  // 笔架。
  px(context, 473, 251, 79, 7, "#827759");
  px(context, 481, 244, 7, 24, "#827759");
  px(context, 538, 244, 7, 24, "#827759");

  segment(context, [[479, 277], [552, 240]], "#252b20", 8);
  segment(context, [[483, 275], [552, 240]], "#a08a5c", 4);
  segment(context, [[468, 283], [482, 275]], "#c2b08c", 7);
  segment(context, [[464, 286], [472, 280]], "#20291e", 5);

  px(context, 43, 330, 100, 20, "#92896d");

  for (let y = 335; y < 347; y += 5) {
    segment(context, [[52, y], [132, y]], "#6c6249");
  }
}

function preparePaper() {
  const context = paperLayer.getContext("2d");

  px(context, 174, 111, 264, 227, "#22291d");
  px(context, 170, 106, 260, 227, "#b9b08e");
  px(context, 166, 112, 268, 214, "#b9b08e");
  px(context, 176, 102, 247, 234, "#b9b08e");

  for (let i = 0; i < 9500; i++) {
    px(
      context,
      170 + textureRandom() * 259,
      107 + textureRandom() * 224,
      textureRandom() > 0.85 ? 3 : 1,
      1,
      textureRandom() > 0.5
        ? "rgba(247,231,187,.13)"
        : "rgba(74,65,43,.08)"
    );
  }

  segment(
    context,
    [[195, 116], [405, 116], [405, 307], [195, 307], [195, 116]],
    "#95805e"
  );

  segment(
    context,
    [[300, 116], [300, 307]],
    "rgba(133,100,70,.35)"
  );

  segment(
    context,
    [[195, 211], [405, 211]],
    "rgba(133,100,70,.35)"
  );

  bilingual(
    context,
    "描写：永",
    "TRACE THE CHARACTER",
    300, 316,
    10, 8,
    "#706247",
    "center",
    11
  );
}

function prepareGlyph() {
  const context = glyphLayer.getContext("2d");

  context.fillStyle = "#111";
  context.textAlign = "center";
  context.textBaseline = "middle";

  context.font =
    '182px "KaiTi", "STKaiti", "Kaiti SC", "SimSun", "Songti SC", serif';

  context.fillText("永", 300, 214);

  glyphPixels = context.getImageData(0, 0, 600, 400).data;
  targets = [];

  for (let y = 118; y < 305; y += 4) {
    for (let x = 197; x < 404; x += 4) {
      if (glyphAlpha(x, y) > 100) {
        targets.push({ x, y });
      }
    }
  }
}

function glyphAlpha(x, y) {
  x = Math.floor(x);
  y = Math.floor(y);

  if (x < 0 || x >= 600 || y < 0 || y >= 400) return 0;

  return glyphPixels[(y * 600 + x) * 4 + 3];
}

function nearCharacter(x, y) {
  for (let dy = -5; dy <= 5; dy += 2) {
    for (let dx = -5; dx <= 5; dx += 2) {
      if (glyphAlpha(x + dx, y + dy) > 70) return true;
    }
  }

  return false;
}

function clearWriting() {
  inkLayer.getContext("2d").clearRect(0, 0, 600, 400);

  covered = targets.map(() => false);
  goodLength = 0;
  badLength = 0;
  writing = false;
  previousPen = null;
}

function startWritingRound() {
  clearWriting();
  gameState = "writing";
  roundDeadline = performance.now() + GAME_RULES.seconds * 1000;
}

function locatePointer(event) {
  const bounds = event.currentTarget.getBoundingClientRect();

  pen = {
    x: (event.clientX - bounds.left) * 600 / bounds.width,
    y: (event.clientY - bounds.top) * 400 / bounds.height
  };
}

function onPaper(point) {
  return (
    point.x > 195 &&
    point.x < 405 &&
    point.y > 116 &&
    point.y < 307
  );
}

function buttonHit(x, y, w, h) {
  return (
    pen.x >= x &&
    pen.x <= x + w &&
    pen.y >= y &&
    pen.y <= y + h
  );
}

function handlePress() {
  switch (gameState) {
    case "ready":
      if (buttonHit(225, 278, 150, 39)) {
        startWritingRound();
      }
      break;

    case "writing":
      if (buttonHit(460, 357, 116, 38)) {
        submitWriting();
        return;
      }

      if (onPaper(pen)) {
        writing = true;
        previousPen = { ...pen };
        writeStroke();
      }
      break;

    case "punishment":
      if (
        performance.now() - punishmentStartTime > 3700 &&
        buttonHit(225, 303, 150, 39)
      ) {
        startWritingRound();
      }
      break;

    case "passed":
      if (buttonHit(225, 274, 150, 39)) {
        clearWriting();
        gameState = "ready";
      }
      break;
  }
}

function writeStroke() {
  if (gameState !== "writing") return;

  if (performance.now() >= roundDeadline) {
    punish("时辰已到。伸手。", "Time is up. Hold out your hand.");
    return;
  }

  if (!onPaper(pen)) {
    previousPen = null;
    return;
  }

  const a = previousPen || pen;
  const b = pen;
  const strokeLength = Math.hypot(b.x - a.x, b.y - a.y);
  const steps = Math.max(1, Math.ceil(strokeLength / 2));
  const context = inkLayer.getContext("2d");

  context.lineCap = "round";
  context.lineJoin = "round";

  for (let step = 1; step <= steps; step++) {
    const x = a.x + (b.x - a.x) * step / steps;
    const y = a.y + (b.y - a.y) * step / steps;
    const lastX = a.x + (b.x - a.x) * (step - 1) / steps;
    const lastY = a.y + (b.y - a.y) * (step - 1) / steps;

    const valid = nearCharacter(x, y);

    if (valid) goodLength += strokeLength / steps;
    else badLength += strokeLength / steps;

    for (let i = 0; i < targets.length; i++) {
      if (Math.hypot(x - targets[i].x, y - targets[i].y) < 7) {
        covered[i] = true;
      }
    }

    segment(
      context,
      [[lastX, lastY], [x, y]],
      valid ? "rgba(29,36,27,.92)" : "rgba(129,53,36,.84)",
      8
    );
  }

  previousPen = { ...b };
}

function writingScore() {
  return {
    coverage:
      covered.filter(Boolean).length / Math.max(1, covered.length),
    accuracy:
      goodLength / Math.max(1, goodLength + badLength)
  };
}

function submitWriting() {
  if (performance.now() >= roundDeadline) {
    punish("时辰已到。伸手。", "Time is up. Hold out your hand.");
    return;
  }

  const score = writingScore();

  if (
    score.coverage >= GAME_RULES.coverage &&
    score.accuracy >= GAME_RULES.accuracy
  ) {
    gameState = "passed";
    writing = false;
  } else if (score.coverage < GAME_RULES.coverage) {
    punish(
      "字未写完。伸手。",
      "Unfinished. Hold out your hand."
    );
  } else {
    punish(
      "笔迹不正。伸手。",
      "Too many errors. Hold out your hand."
    );
  }
}

function punish(chinese, english) {
  if (gameState !== "writing") return;

  verdictCN = chinese;
  verdictEN = english;
  gameState = "punishment";
  punishmentStartTime = performance.now();
  writing = false;
  previousPen = null;
}

function teacherAnimation(now) {
  const cycle = (now / 1000) % TAP_CYCLE;
  let angle = 0;

  if (cycle >= 0.25 && cycle < 0.65) {
    angle = -0.62 * smoothStep((cycle - 0.25) / 0.40);
  } else if (cycle >= 0.65 && cycle < TAP_TIME) {
    angle = -0.62 * (
      1 - smoothStep((cycle - 0.65) / (TAP_TIME - 0.65))
    );
  }

  return {
    angle,
    sinceHit: cycle - TAP_TIME
  };
}

function teacherBody() {
  px(gc, 190, 43, 221, 80, "#101b14");

  // 半身、肩膀、袖子。
  px(gc, 211, 42, 178, 79, "#3c4433");
  px(gc, 195, 52, 210, 66, "#3c4433");
  px(gc, 174, 61, 57, 55, "#343e2f");
  px(gc, 371, 61, 57, 55, "#343e2f");
  px(gc, 181, 65, 8, 46, "#4b513b");
  px(gc, 414, 65, 7, 46, "#252f23");

  // 交领与衣襟。
  segment(gc, [[256, 43], [299, 81], [325, 45]], "#969174", 9);
  segment(gc, [[262, 43], [299, 76], [319, 45]], "#5c614a", 4);
  segment(gc, [[299, 79], [299, 116]], "#85836a", 5);

  px(gc, 306, 91, 5, 3, "#a09a79");
  px(gc, 306, 104, 5, 3, "#a09a79");

  segment(gc, [[239, 66], [234, 108]], "#2b3527", 3);
  segment(gc, [[360, 66], [365, 108]], "#2b3527", 3);

  px(gc, 168, 117, 268, 8, "#272d20");
  px(gc, 168, 117, 268, 2, "#6a6042");
}

function teacherHands(now) {
  const motion = teacherAnimation(now);

  // 右手摊开。
  px(gc, 390, 75, 41, 23, "#343e2e");
  px(gc, 387, 78, 9, 20, "#828067");
  px(gc, 369, 85, 24, 13, "#a8936c");
  px(gc, 344, 94, 32, 12, "#b6a17c");
  px(gc, 346, 103, 27, 3, "#8c7858");

  for (let i = 0; i < 4; i++) {
    px(gc, 333 - i, 94 + i * 3, 15 + i, 2, "#b6a17c");
  }

  px(gc, 357, 87, 14, 8, "#c0aa81");

  // 左手持尺。
  px(gc, 172, 73, 47, 25, "#343e2e");
  px(gc, 207, 77, 10, 20, "#828067");
  px(gc, 216, 82, 16, 14, "#aa956f");

  gc.save();
  gc.translate(229, 88);
  gc.rotate(motion.angle);

  px(gc, -13, -6, 151, 12, "#806941");
  px(gc, -11, -6, 147, 2, "#b39a65");
  px(gc, -11, 4, 147, 2, "#46412b");

  for (let x = 6; x < 130; x += 12) {
    px(gc, x, -2, 1, 5, "#49442b");
  }

  px(gc, -14, -13, 27, 15, "#b7a17b");

  for (let i = 0; i < 4; i++) {
    px(gc, -12 + i * 6, -1, 4, 10, "#a68f69");
  }

  px(gc, 6, -15, 12, 8, "#c2aa80");
  gc.restore();
}

function draw() {
  const now = performance.now();

  if (gameState === "writing" && now >= roundDeadline) {
    punish("时辰已到。伸手。", "Time is up. Hold out your hand.");
  }

  let shakeX = 0;
  let shakeY = 0;
  const motion = teacherAnimation(now);

  if (
    gameState === "writing" &&
    motion.sinceHit >= 0 &&
    motion.sinceHit < 0.17
  ) {
    const strength = 1 - motion.sinceHit / 0.17;

    shakeX = Math.sin(motion.sinceHit * 170) * 3.5 * strength;
    shakeY = Math.cos(motion.sinceHit * 155) * 2.5 * strength;
  }

  if (gameState === "punishment") {
    const elapsed = (now - punishmentStartTime) / 1000;

    if (elapsed >= 2.10 && elapsed < 2.28) {
      const strength = 1 - (elapsed - 2.10) / 0.18;

      shakeX = Math.sin(elapsed * 160) * 6 * strength;
      shakeY = Math.cos(elapsed * 150) * 4 * strength;
    }
  }

  px(gc, 0, 0, 600, 400, "#101a13");

  gc.save();
  gc.translate(shakeX, shakeY);

  gc.drawImage(roomLayer, 0, 0);
  teacherBody();
  gc.drawImage(paperLayer, 0, 0);

  gc.save();
  gc.globalAlpha = 0.20;
  gc.drawImage(glyphLayer, 0, 0);
  gc.restore();

  gc.drawImage(inkLayer, 0, 0);
  teacherHands(now);
  darkEdges();

  if (gameState === "writing" && onPaper(pen)) {
    mouseBrush();
  }

  if (gameState === "punishment") {
    punishmentScene(now);
  }

  gc.restore();

  // 界面和按钮不震动，保持文字和点击位置稳定。
  interfaceFrame(now);

  switch (gameState) {
    case "ready":
      introductionPanel();
      break;

    case "passed":
      successPanel();
      break;

    case "punishment":
      if (now - punishmentStartTime > 3700) {
        scoreLabels(300, 266);

        actionButton(
          225, 303, 150, 39,
          "重 写", "TRY AGAIN"
        );
      }
      break;
  }
}

function darkEdges() {
  const gradient = gc.createRadialGradient(
    300, 210, 92,
    300, 210, 355
  );

  gradient.addColorStop(0, "rgba(5,12,8,0)");
  gradient.addColorStop(1, "rgba(5,12,8,.72)");

  gc.fillStyle = gradient;
  gc.fillRect(0, 0, 600, 400);
}

function interfaceFrame(now) {
  px(gc, 0, 0, 600, 44, "#111c16");
  px(gc, 17, 9, 3, 25, "#98543c");

  bilingual(
    gc,
    "未 得 其 正",
    "NO ROOM FOR ERROR",
    30, 16,
    17, 9,
    "#c6b994",
    "left",
    17
  );

  bilingual(
    gc,
    "限时",
    "TIME",
    476, 14,
    10, 8,
    "#969b7e",
    "center",
    14
  );

  const remaining = gameState === "writing"
    ? Math.max(0, (roundDeadline - now) / 1000)
    : GAME_RULES.seconds;

  words(
    gc,
    String(Math.ceil(remaining)).padStart(2, "0"),
    550, 24, 25,
    remaining < 15 && gameState === "writing"
      ? "#c17756"
      : "#c2b48d",
    "center",
    true
  );

  px(gc, 0, 349, 600, 51, "#101b15");
  segment(gc, [[17, 350], [583, 350]], "#4d5541");

  if (gameState === "writing") {
    bilingual(
      gc,
      "按住鼠标描写，松开提笔。",
      "Hold and drag to trace. Release to lift.",
      18, 367,
      11, 10,
      "#b5ad8c",
      "left",
      17
    );

    const score = writingScore();

    bilingual(
      gc,
      `成字 ${Math.round(score.coverage * 100)}%`,
      `TRACED ${Math.round(score.coverage * 100)}%`,
      378, 367,
      11, 9,
      "#aaa184",
      "center",
      16
    );

    actionButton(
      460, 357, 116, 38,
      "交 卷", "SUBMIT"
    );

    px(gc, 170, 341, 260, 2, "#4b503d");

    px(
      gc,
      170, 341,
      260 * remaining / GAME_RULES.seconds,
      2,
      remaining < 15 ? "#ad6345" : "#afa077"
    );
  } else if (gameState === "punishment") {
    bilingual(
      gc,
      "未做好，便受罚。",
      "A mistake means punishment.",
      300, 365,
      13, 11,
      "#b9a681",
      "center",
      18
    );
  } else {
    bilingual(
      gc,
      "一笔一画，不得潦草。",
      "Every stroke must be right.",
      300, 365,
      12, 11,
      "#a5a084",
      "center",
      18
    );
  }
}

function panelBackground() {
  px(gc, 0, 44, 600, 305, "rgba(7,16,11,.78)");
  px(gc, 107, 113, 386, 218, "#222d22");

  gc.strokeStyle = "#7f8061";
  gc.lineWidth = 1;
  gc.strokeRect(112, 118, 376, 208);
}

function introductionPanel() {
  panelBackground();

  bilingual(
    gc,
    "第一课：永",
    "LESSON ONE: TRACE THE CHARACTER",
    300, 141,
    20, 11,
    "#d0be95",
    "center",
    22
  );

  bilingual(
    gc,
    "按住鼠标沿淡色字帖描写，松开提笔。",
    "Hold and drag over the faint character. Release to lift.",
    300, 187,
    12, 10,
    "#b8ac87",
    "center",
    17
  );

  bilingual(
    gc,
    `限时${GAME_RULES.seconds}秒，完成后点击交卷。`,
    `You have ${GAME_RULES.seconds} seconds. Click SUBMIT when finished.`,
    300, 226,
    12, 10,
    "#b8ac87",
    "center",
    17
  );

  bilingual(
    gc,
    "描写至少78%，合规至少78%。",
    "Trace at least 78%. Keep at least 78% of your ink on target.",
    300, 258,
    10, 9,
    "#909a7a",
    "center",
    12
  );

  actionButton(225, 278, 150, 39, "落 笔", "BEGIN");
}

function successPanel() {
  panelBackground();

  bilingual(
    gc,
    "准。",
    "ACCEPTED.",
    300, 140,
    24, 13,
    "#d0be95",
    "center",
    25
  );

  bilingual(
    gc,
    "这一次，尺子没有落在手上。",
    "This time, the ruler did not strike my hand.",
    300, 190,
    13, 11,
    "#b8ac87",
    "center",
    19
  );

  bilingual(
    gc,
    "我记住了，不出错才不会受罚。",
    "I learned: only a mistake-free task escapes punishment.",
    300, 229,
    12, 10,
    "#a4ab88",
    "center",
    17
  );

  actionButton(
    225, 274, 150, 39,
    "再 写 一 次", "PLAY AGAIN"
  );
}

function actionButton(x, y, w, h, chinese, english) {
  const hovered = buttonHit(x, y, w, h);

  px(
    gc, x, y, w, h,
    hovered ? "#6b5037" : "#35402f"
  );

  gc.strokeStyle = hovered ? "#bba177" : "#83866a";
  gc.lineWidth = 1;
  gc.strokeRect(x + 3, y + 3, w - 6, h - 6);

  bilingual(
    gc,
    chinese,
    english,
    x + w / 2,
    y + 12,
    12,
    9,
    "#d2c29b",
    "center",
    15
  );
}

function scoreLabels(x, y) {
  const score = writingScore();

  const coverage = Math.round(score.coverage * 100);
  const accuracy = Math.round(score.accuracy * 100);

  bilingual(
    gc,
    `描写 ${coverage}% · 合规 ${accuracy}%`,
    `TRACED ${coverage}% · ON TARGET ${accuracy}%`,
    x, y,
    11, 10,
    "#8e9879",
    "center",
    16
  );
}

function mouseBrush() {
  gc.save();
  gc.translate(pen.x, pen.y);
  gc.rotate(0.35);

  px(gc, 2, -43, 5, 31, "#ad9564");
  px(gc, 2, -13, 5, 9, "#d5c4a0");
  segment(gc, [[4, -5], [0, 0]], "#263024", 4);

  gc.restore();
}

function punishmentScene(now) {
  const elapsed = (now - punishmentStartTime) / 1000;

  px(gc, 0, 44, 600, 305, "rgba(7,15,10,.94)");

  bilingual(
    gc,
    verdictCN,
    verdictEN,
    300, 85,
    21, 13,
    "#c6b089",
    "center",
    26
  );

  let handX = 300;
  let handY;

  if (elapsed < 0.65) {
    handY = 520 - smoothStep(elapsed / 0.65) * 185;
  } else if (elapsed < 1.15) {
    const hesitation = (elapsed - 0.65) / 0.5;

    handY = 335 + Math.sin(hesitation * Math.PI) * 15;
    handX += Math.sin(elapsed * 34) * 2;
  } else if (elapsed < 1.75) {
    handY = 335 - smoothStep((elapsed - 1.15) / 0.6) * 89;
    handX += Math.sin(elapsed * 42) * 1.5;
  } else if (elapsed < 2.10) {
    handY = 246 + Math.sin(elapsed * 48) * 1.5;
    handX += Math.sin(elapsed * 44) * 2;
  } else if (elapsed < 2.55) {
    const recoil = smoothStep((elapsed - 2.10) / 0.45);

    handY = 246 + recoil * 65;
    handX += Math.sin(elapsed * 65) * (1 - recoil) * 7;
  } else {
    handY = 311 + smoothStep((elapsed - 2.55) / 0.8) * 230;
  }

  player.drawHand(gc, handX, handY, elapsed >= 2.10);

  if (elapsed > 1.42 && elapsed < 2.70) {
    punishmentRuler(elapsed);
  }

  if (elapsed < 1.75) {
    bilingual(
      gc,
      "把手伸出来。",
      "Hold out your hand.",
      300, 137,
      12, 11,
      "#8e987a",
      "center",
      17
    );
  }

  if (elapsed > 2.10 && elapsed < 2.28) {
    const opacity =
      0.30 * (1 - (elapsed - 2.10) / 0.18);

    px(
      gc,
      0, 44, 600, 305,
      `rgba(133,51,32,${opacity})`
    );
  }
}

function punishmentRuler(elapsed) {
  let rulerY;
  let angle;

  if (elapsed < 1.90) {
    const progress = smoothStep((elapsed - 1.42) / 0.48);

    rulerY = 145 - progress * 25;
    angle = 0.34 + progress * 0.22;
  } else if (elapsed < 2.10) {
    const progress = smoothStep((elapsed - 1.90) / 0.20);

    rulerY = 120 + progress * 126;
    angle = 0.56 * (1 - progress);
  } else {
    const progress = smoothStep((elapsed - 2.10) / 0.60);

    rulerY = 246 - progress * 140;
    angle = progress * 0.48;
  }

  gc.save();
  gc.translate(207, rulerY);
  gc.rotate(angle);

  px(gc, -100, -25, 88, 36, "#283328");
  px(gc, -20, -22, 12, 31, "#65654e");

  px(gc, -16, -7, 170, 14, "#816a43");
  px(gc, -14, -7, 166, 3, "#b59a64");
  px(gc, -14, 5, 166, 3, "#42412c");

  for (let x = -5; x < 145; x += 12) {
    px(gc, x, -2, 1, 6, "#49462e");
  }

  px(gc, -12, -15, 29, 18, "#ae9771");

  for (let i = 0; i < 4; i++) {
    px(gc, -10 + i * 6, -1, 4, 11, "#a38b66");
  }

  px(gc, 9, -14, 13, 8, "#c0a77d");
  gc.restore();
}


