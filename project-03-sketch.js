let days = ['All', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
let labels = ['Jewelry', 'Makeup', 'Tech', 'Essentials', 'Little extras'];
let palette = ['#e8bc64', '#ff9dba', '#91cafa', '#c8b0ef', '#a2dfbb'];
// Sample records based on your description; replace with your observations.
let lists = [
  'Ring,Lipstick,Powder,Laptop,Charger,Keys,Wallet,Cig,Hair clip',
  'Earrings,Lipstick,Concealer,Mirror,Laptop,Charger,Keys,Wallet,Tissues,Cold medicine,Throat lozenges',
  'Necklace,Lipstick,Gloss,Keys,Wallet,Cig,Photo booth strip,Lucky charm,Swimsuit',
  'Ring,Bracelet,Lipstick,Powder,Mirror,Laptop,Charger,Keys,Wallet,Cig,Tiny toy',
  'Earrings,Lipstick,Gloss,Laptop,Charger,Keys,Wallet,Birthday gift,Birthday card,Cig',
  'Ring,Earrings,Bracelet,Lipstick,Gloss,Powder,Mirror,Keys,Wallet,Cig,Sunglasses,Film camera,Candy',
  'Necklace,Lipstick,Keys,Wallet,Tissues,Receipt'
];
let records = [], opened = false, opening = 0, selected = 0;

function setup() {
  createCanvas(760, 760);
  rectMode(CENTER);
  textAlign(CENTER, CENTER);
  lists.forEach((list, day) => {
    list.split(',').forEach(name => {
      let category = /Ring|Necklace|Earrings|Bracelet/.test(name) ? 0 :
        /Lipstick|Powder|Concealer|Cushion|Mirror|Gloss/.test(name) ? 1 :
        /Laptop|Charger/.test(name) ? 2 :
        /^(Keys|Wallet|Tissues|Cold medicine|Throat lozenges|Hair clip)$/.test(name) ? 3 : 4;
      records.push({ name, day: day + 1, category, phase: random(TWO_PI) });
    });
  });
}

function draw() {
  background('#f7f1e8');
  noStroke();
  fill('#39282b');
  textSize(30);
  text('WHAT I CARRY', 380, 100);
  textSize(13);
  text('Seven days inside my bag', 380, 136);
  opening = lerp(opening, opened ? 1 : 0, 0.12);

  fill(60, 20, 25, 25);
  ellipse(390, 655, 490, 42);
  fill('#861e32');
  quad(600, 430, 620, 450, 620, 650, 600, 630);
  fill('#aa2940');
  quad(160, 630, 600, 630, 620, 650, 180, 650);
  fill('#df5063');
  rect(380, 530, 440, 200, 4);
  fill('#591c2d');
  rect(380, 530, 404, 164, 3);
  fill('#852b40');
  rect(380, 536, 390, 148, 3);

  let hovered = null;
  let visible = records.filter(d => selected === 0 || d.day === selected);
  if (opening > 0.85) {
    let columns = selected === 0 ? 14 : 5;
    let rows = ceil(visible.length / columns);
    let reveal = constrain((opening - 0.85) / 0.15, 0, 1);
    visible.forEach((d, i) => {
      let x = 195 + (i % columns + 0.5) * 370 / columns;
      let targetY = 458 + (floor(i / columns) + 0.5) * 146 / rows;
      let y = lerp(607, targetY, reveal) + sin(frameCount * 0.025 + d.phase) * 2;
      symbol(x, y, d.category, 17 * reveal);
      if (dist(mouseX, mouseY, x, y) < 12) hovered = d;
    });
  }

  // Lid: closed over the contents, then lifted above the hinge.
  let topY = lerp(430, 255, opening);
  let bottomY = lerp(630, 430, opening);
  let spread = 25 * opening;
  fill('#922439');
  quad(160 - spread, topY - 8, 600 + spread, topY - 8,
       600 + spread, topY, 160 - spread, topY);
  fill('#d74659');
  quad(160 - spread, topY, 600 + spread, topY, 600, bottomY, 160, bottomY);

  if (opening > 0.95) {
    fill('#bc344a');
    quad(160, 278, 600, 278, 580, 410, 180, 410);
    for (let i = 0; i < days.length; i++) {
      let x = 187 + i * 55;
      fill(selected === i ? '#f5dfbb' : '#9f293f');
      rect(x, 305, 48, 27, 7);
      fill(selected === i ? '#713043' : '#ffe8df');
      textSize(11);
      text(days[i], x, 305);
    }
    fill('#ffe8df');
    textSize(15);
    text(hovered ? days[hovered.day] + ' / ' + hovered.name : 'Hover over an item', 380, 357);
    textSize(11);
    text(visible.length + ' items', 380, 386);
  }
  if (opening < 0.1) {
    fill('#e7bd70');
    rect(380, 614, 30, 18, 3);
  }
  fill('#6b5054');
  textSize(12);
  text(opened ? 'Click the front edge to close' : 'Click the box to open', 380, 683);
  for (let i = 0; i < labels.length; i++) {
    symbol(85 + i * 147, 714, i, 13);
    fill('#6b5054');
    textSize(11);
    text(labels[i], 85 + i * 147, 739);
  }
}

function symbol(x, y, category, size) {
  push();
  translate(x, y);
  noStroke();
  fill(palette[category]);
  if (category === 0) {
    rotate(PI / 4);
    rect(0, 0, size, size);
  } else if (category === 1) ellipse(0, 0, size, size);
  else if (category === 2) rect(0, 0, size, size, 3);
  else if (category === 3)
    triangle(0, -size / 2, -size / 2, size / 2, size / 2, size / 2);
  else ellipse(0, 0, size, size * 0.6);
  pop();
}

function mousePressed() {
  if (opened && opening > 0.95 && mouseY > 291 && mouseY < 319) {
    for (let i = 0; i < days.length; i++) {
      if (abs(mouseX - (187 + i * 55)) < 24) {
        selected = i;
        return;
      }
    }
  }
  if (mouseX > 160 && mouseX < 620) {
    if (!opened && mouseY > 430 && mouseY < 650) opened = true;
    else if (opened && mouseY > 630 && mouseY < 660) opened = false;
  }
}
