// The three Lantern Lane scenes. Each paint(ctx, alt) draws the same
// picture twice: alt=false is the original, alt=true plants that scene's
// differences. Every difference is listed with the spot a player clicks
// (either panel) and a label revealed in the message bar when found.
import {
  W, H, seeded, rect, rrect, circle, ellipse, tri, line, poly,
  skyGradient, cloud, bird, flower, lantern, cat, speckles,
} from './paint.js';

// ---------------------------------------------------------------- harbour
function paintHarbour(ctx, alt) {
  const rng = seeded(20261215);
  skyGradient(ctx, [[0, '#7ec3ee'], [0.45, '#bfe6f7'], [0.62, '#ffe9bd'], [1, '#ffe9bd']]);

  // Sun — difference: its rays vanish in the altered panel.
  if (!alt) {
    ctx.strokeStyle = '#ffb703';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.4;
      ctx.beginPath();
      ctx.moveTo(92 + Math.cos(a) * 40, 76 + Math.sin(a) * 40);
      ctx.lineTo(92 + Math.cos(a) * 54, 76 + Math.sin(a) * 54);
      ctx.stroke();
    }
  }
  circle(ctx, 92, 76, 34, '#ffd94d');
  circle(ctx, 92, 76, 27, '#ffe98a');
  circle(ctx, 82, 70, 3.4, '#8a5a12');
  circle(ctx, 102, 70, 3.4, '#8a5a12');
  ctx.beginPath(); ctx.arc(92, 80, 11, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.strokeStyle = '#8a5a12'; ctx.lineWidth = 3; ctx.stroke();

  cloud(ctx, 238, 58, 0.9);
  cloud(ctx, 430, 44, 0.7);
  cloud(ctx, 540, 104, 0.55, 'rgba(255,255,255,.8)');

  // Gulls — difference: the middle gull is gone.
  bird(ctx, 262, 108, 1);
  if (!alt) bird(ctx, 306, 88, 1.15);
  bird(ctx, 352, 116, 0.9);
  bird(ctx, 196, 132, 0.75);

  // Distant headland + shore houses.
  poly(ctx, [[0, 258], [90, 214], [190, 238], [270, 258]], '#7fae7a');
  const houses = [
    [28, 196, '#fdf3d8', '#c0392b'], [104, 186, '#ffe3ec', '#7a4a9e'],
    [182, 198, '#dff3ff', '#2471a3'], [252, 190, '#fff3cf', '#d4820a'],
  ];
  for (const [x, y, wall, roof] of houses) {
    rect(ctx, x, y + 26, 62, 44, wall);
    tri(ctx, x - 6, y + 28, x + 31, y - 2, x + 68, y + 28, roof);
    rect(ctx, x + 8, y + 36, 13, 13, '#bfe6f7');
    rect(ctx, x + 40, y + 36, 13, 13, '#bfe6f7');
    line(ctx, x + 14.5, y + 36, x + 14.5, y + 49, '#7a6a4a', 1.6);
    line(ctx, x + 40, y + 42.5, x + 53, y + 42.5, '#7a6a4a', 1.6);
  }
  // Difference: the blue house's door turns green.
  rrect(ctx, 206, 238, 15, 30, 6, alt ? '#27ae60' : '#c0392b');
  circle(ctx, 217, 254, 2, '#ffd94d');
  rrect(ctx, 52, 238, 15, 30, 6, '#7a4a21');
  rrect(ctx, 276, 238, 15, 30, 6, '#7a4a21');

  // Lighthouse on its rocks — difference: the lamp room goes dark.
  poly(ctx, [[452, 300], [492, 262], [548, 262], [584, 300], [584, 322], [452, 322]], '#8d99ae');
  poly(ctx, [[470, 300], [505, 274], [540, 300]], '#a7b4c6');
  for (let i = 0; i < 4; i++) {
    const y = 258 - i * 34;
    const wTop = 44 - i * 5;
    poly(ctx, [[518 - wTop / 2 - 3, y], [518 + wTop / 2 + 3, y],
               [518 + wTop / 2, y - 34], [518 - wTop / 2, y - 34]],
         i % 2 ? '#f8f4e8' : '#e74c3c');
  }
  rect(ctx, 500, 96, 36, 30, alt ? '#3d4a63' : '#ffe98a');
  line(ctx, 518, 96, 518, 126, '#5a4632', 3);
  line(ctx, 500, 111, 536, 111, '#5a4632', 3);
  rect(ctx, 496, 90, 44, 8, '#33415e');
  tri(ctx, 494, 90, 518, 66, 542, 90, '#c0392b');
  circle(ctx, 518, 62, 5, '#ffd94d');
  rrect(ctx, 510, 226, 16, 32, 7, '#33415e');

  // Sea.
  const sea = ctx.createLinearGradient(0, 268, 0, 392);
  sea.addColorStop(0, '#3d9db8');
  sea.addColorStop(1, '#1d6f8e');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 268, W, 124);
  ctx.strokeStyle = 'rgba(255,255,255,.55)';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  for (let i = 0; i < 46; i++) {
    const x = rng() * W, y = 278 + rng() * 104, w = 14 + rng() * 26;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + w / 2, y - 5, x + w, y);
    ctx.stroke();
  }
  ellipse(ctx, 92, 292, 60, 7, 'rgba(255,217,77,.35)');
  ellipse(ctx, 518, 316, 46, 6, 'rgba(255,255,255,.25)');

  // Boats — difference: the near boat's sail changes colour.
  const boat = (x, y, s, sail, hull) => {
    line(ctx, x, y - 66 * s, x, y, '#6b4a2a', 4 * s);
    tri(ctx, x + 4 * s, y - 64 * s, x + 4 * s, y - 6 * s, x + 44 * s, y - 6 * s, sail);
    tri(ctx, x - 4 * s, y - 56 * s, x - 4 * s, y - 6 * s, x - 32 * s, y - 6 * s, '#fdf6e3');
    poly(ctx, [[x - 42 * s, y], [x + 48 * s, y], [x + 34 * s, y + 17 * s], [x - 28 * s, y + 17 * s]], hull);
    rect(ctx, x - 42 * s, y, 90 * s, 5 * s, 'rgba(255,255,255,.5)');
    ellipse(ctx, x, y + 24 * s, 46 * s, 5 * s, 'rgba(255,255,255,.3)');
  };
  boat(150, 330, 1.05, alt ? '#16a085' : '#e74c3c', '#7a4a21');
  boat(338, 306, 0.72, '#f39c12', '#5d3a1a');
  boat(428, 348, 0.55, '#8e6cc8', '#6b4a2a');

  // Dock foreground.
  rect(ctx, 0, 392, W, 58, '#a9743f');
  for (let x = 0; x < W; x += 60) line(ctx, x, 392, x, 450, '#8a5a2b', 3);
  line(ctx, 0, 392, W, 392, '#7a4a21', 5);
  speckles(ctx, rng, 0, 398, W, 46, 60, 'rgba(90,58,32,.35)', 1.6);
  rect(ctx, 356, 356, 12, 44, '#7a4a21');
  rect(ctx, 548, 356, 12, 44, '#7a4a21');
  circle(ctx, 362, 354, 8, '#8a5a2b');
  circle(ctx, 554, 354, 8, '#8a5a2b');

  // Bunting between the dock posts — difference: one pennant is missing.
  ctx.beginPath();
  ctx.moveTo(362, 360);
  ctx.quadraticCurveTo(458, 392, 554, 360);
  ctx.strokeStyle = '#5a4632'; ctx.lineWidth = 2.4; ctx.stroke();
  const flagCols = ['#e74c3c', '#f39c12', '#27ae60', '#3498db', '#9b59b6', '#e91e63'];
  for (let i = 0; i < 6; i++) {
    if (alt && i === 3) continue;
    const t = 0.1 + i * 0.16;
    const x = 362 + (554 - 362) * t;
    const y = 360 + 32 * 2 * t * (1 - t) + 2;
    tri(ctx, x - 11, y, x + 11, y, x, y + 24, flagCols[i]);
  }

  // Crates of apples — difference: red apples become green.
  const crate = (x, y, fruit) => {
    rect(ctx, x, y, 74, 40, '#c98d4e');
    line(ctx, x, y + 13, x + 74, y + 13, '#a9743f', 3);
    line(ctx, x, y + 27, x + 74, y + 27, '#a9743f', 3);
    line(ctx, x + 4, y, x + 4, y + 40, '#a9743f', 4);
    line(ctx, x + 70, y, x + 70, y + 40, '#a9743f', 4);
    for (let i = 0; i < 5; i++) {
      circle(ctx, x + 12 + i * 13, y - 4 - (i % 2) * 6, 8, fruit);
      line(ctx, x + 12 + i * 13, y - 11 - (i % 2) * 6, x + 14 + i * 13, y - 16 - (i % 2) * 6, '#5a4632', 2);
    }
  };
  crate(36, 398, alt ? '#7ac74f' : '#e74c3c');
  crate(126, 406, '#f39c12');
  // Barrels, rope coil, bucket and the harbour cat.
  for (const x of [232, 272]) {
    rrect(ctx, x, 398, 34, 44, 9, '#8a5a2b');
    line(ctx, x, 410, x + 34, 410, '#5a4632', 4);
    line(ctx, x, 430, x + 34, 430, '#5a4632', 4);
  }
  ctx.beginPath(); ctx.arc(452, 424, 19, 0, Math.PI * 2);
  ctx.strokeStyle = '#d9b380'; ctx.lineWidth = 6; ctx.stroke();
  ctx.beginPath(); ctx.arc(452, 424, 10, 0, Math.PI * 2); ctx.stroke();
  poly(ctx, [[492, 414], [522, 414], [518, 442], [496, 442]], '#95a5a6');
  ellipse(ctx, 507, 414, 15, 4, '#bfe6f7');
  cat(ctx, 322, 422, '#e67e22', 0.95);
  lantern(ctx, 362, 330, '#ff8a5c', 0.9);
  lantern(ctx, 554, 330, '#ffd94d', 0.9);
}

// ----------------------------------------------------------------- market
function paintMarket(ctx, alt) {
  const rng = seeded(777001);
  skyGradient(ctx, [[0, '#f7c873'], [0.4, '#fde8c0'], [1, '#fde8c0']]);
  // Back wall of the lane, with windows and a clock.
  rect(ctx, 0, 84, W, 250, '#e8b07d');
  speckles(ctx, rng, 0, 90, W, 240, 130, 'rgba(160,100,55,.25)', 2);
  for (const [x, y] of [[36, 110], [150, 104], [402, 108], [492, 176]]) {
    rect(ctx, x, y, 46, 58, '#7a4a21');
    rect(ctx, x + 5, y + 5, 36, 48, '#bfe6f7');
    line(ctx, x + 23, y + 5, x + 23, y + 53, '#7a4a21', 3);
    rect(ctx, x - 3, y + 58, 52, 8, '#c0392b');
    flower(ctx, x + 10, y + 52, '#e91e63', '#ffd94d', 0.8);
    flower(ctx, x + 24, y + 50, '#ff8a5c', '#fff', 0.8);
    flower(ctx, x + 38, y + 52, '#9b59b6', '#ffd94d', 0.8);
  }
  // Difference: the lane clock tells a different time.
  circle(ctx, 548, 122, 30, '#fdf6e3');
  ctx.beginPath(); ctx.arc(548, 122, 30, 0, Math.PI * 2);
  ctx.strokeStyle = '#7a4a21'; ctx.lineWidth = 5; ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, 548 + Math.cos(a) * 24, 122 + Math.sin(a) * 24, 2, '#7a4a21');
  }
  line(ctx, 548, 122, 548, 104, '#33415e', 4);
  if (alt) line(ctx, 548, 122, 532, 132, '#33415e', 4);
  else line(ctx, 548, 122, 564, 132, '#33415e', 4);
  circle(ctx, 548, 122, 3.5, '#c0392b');

  // Lantern strings across the lane — difference: one lantern changes colour.
  const stringOf = (y0, sag, cols, flipAt) => {
    ctx.beginPath();
    ctx.moveTo(-6, y0);
    ctx.quadraticCurveTo(W / 2, y0 + sag * 2, W + 6, y0);
    ctx.strokeStyle = '#5a4632'; ctx.lineWidth = 2.4; ctx.stroke();
    cols.forEach((c, i) => {
      const t = (i + 0.5) / cols.length;
      const x = -6 + (W + 12) * t;
      const y = y0 + sag * 2 * 2 * t * (1 - t);
      lantern(ctx, x, y + 18, alt && i === flipAt ? '#3498db' : c, 1);
    });
  };
  stringOf(6, 26, ['#e74c3c', '#f39c12', '#27ae60', '#e91e63', '#9b59b6', '#e74c3c', '#f39c12'], 2);
  stringOf(58, 18, ['#f39c12', '#e91e63', '#3498db', '#e74c3c', '#27ae60', '#f39c12'], -1);

  // Hanging sign — difference: its arrow flips direction.
  line(ctx, 300, 96, 300, 118, '#5a4632', 4);
  rrect(ctx, 238, 118, 124, 40, 9, '#7a4a21');
  rrect(ctx, 244, 124, 112, 28, 6, '#fdf6e3');
  ctx.fillStyle = '#7a1f1f';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('MARKET', 292, 145);
  if (alt) tri(ctx, 326, 146, 344, 138, 326, 130, '#c0392b');
  else tri(ctx, 344, 146, 326, 138, 344, 130, '#c0392b');

  // Ground: cobbles.
  rect(ctx, 0, 334, W, 116, '#b08968');
  for (let row = 0; row < 4; row++) {
    for (let x = -20 + (row % 2) * 34; x < W; x += 68) {
      ellipse(ctx, x + 30, 352 + row * 27, 31, 12, row % 2 ? '#c09a76' : '#a87f5c');
    }
  }

  // Left stall — difference: one awning stripe changes colour.
  const stall = (x, stripes, flipStripe) => {
    rect(ctx, x + 6, 238, 10, 128, '#7a4a21');
    rect(ctx, x + 176, 238, 10, 128, '#7a4a21');
    rect(ctx, x, 318, 192, 16, '#8a5a2b');
    rect(ctx, x, 334, 192, 34, '#a9743f');
    for (let i = 0; i < 8; i++) {
      const c = alt && i === flipStripe ? '#f39c12' : stripes[i % 2];
      poly(ctx, [[x - 8 + i * 26, 238], [x + 18 + i * 26, 238],
                 [x + 8 + i * 26, 196], [x - 18 + i * 26, 196]], c);
      circle(ctx, x + 5 + i * 26, 240, 9, c);
    }
    rect(ctx, x - 20, 190, 232, 9, '#7a4a21');
  };
  stall(18, ['#e74c3c', '#fdf6e3'], 3);
  stall(392, ['#2471a3', '#fdf6e3'], -1);

  // Fruit piles — difference: the oranges become lemons (paler, smaller).
  const pile = (x, y, colour, r = 11) => {
    const rows = [[0, 0], [-r * 1.7, 0], [r * 1.7, 0], [-r * 0.85, -r * 1.3], [r * 0.85, -r * 1.3], [0, -r * 2.5]];
    for (const [dx, dy] of rows) {
      circle(ctx, x + dx, y + dy, r, colour);
      circle(ctx, x + dx - r * 0.35, y + dy - r * 0.35, r * 0.3, 'rgba(255,255,255,.45)');
    }
    ellipse(ctx, x, y - r * 3.4, 7, 3.6, '#27ae60', -0.5);
  };
  pile(66, 306, alt ? '#f7dc3f' : '#f39c12', alt ? 9.5 : 11);
  pile(138, 306, '#e74c3c');
  pile(446, 306, '#8e6cc8');
  pile(522, 306, '#27ae60');
  // Bread, jars, cheese on the counters.
  for (let i = 0; i < 3; i++) ellipse(ctx, 52 + i * 34, 330, 15, 8, '#e0a458');
  // Difference: a jar lid changes colour.
  for (let i = 0; i < 3; i++) {
    const x = 428 + i * 40;
    rrect(ctx, x, 322, 26, 34, 6, ['#f7b2c4', '#a8ddb5', '#fde8a0'][i]);
    rect(ctx, x - 2, 314, 30, 10, alt && i === 1 ? '#3498db' : '#c0392b');
  }
  poly(ctx, [[150, 356], [196, 356], [196, 332]], '#f7dc3f');
  circle(ctx, 178, 348, 5, '#e5c02e');
  circle(ctx, 164, 352, 3.6, '#e5c02e');

  // Bicycle with a flower basket — difference: the basket flowers vanish.
  const wheel = (x, y) => {
    ctx.beginPath(); ctx.arc(x, y, 27, 0, Math.PI * 2);
    ctx.strokeStyle = '#33415e'; ctx.lineWidth = 4; ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI;
      line(ctx, x - Math.cos(a) * 25, y - Math.sin(a) * 25, x + Math.cos(a) * 25, y + Math.sin(a) * 25, 'rgba(51,65,94,.5)', 1.6);
    }
    circle(ctx, x, y, 4, '#33415e');
  };
  wheel(258, 402);
  wheel(348, 402);
  line(ctx, 258, 402, 300, 362, '#c0392b', 5);
  line(ctx, 300, 362, 348, 402, '#c0392b', 5);
  line(ctx, 300, 362, 296, 402, '#c0392b', 5);
  line(ctx, 258, 402, 296, 402, '#c0392b', 4);
  line(ctx, 300, 362, 282, 354, '#33415e', 5);
  ellipse(ctx, 278, 352, 15, 5, '#5a4632');
  line(ctx, 348, 402, 338, 356, '#c0392b', 5);
  line(ctx, 338, 356, 356, 348, '#33415e', 5);
  poly(ctx, [[330, 366], [366, 366], [360, 392], [336, 392]], '#c98d4e');
  line(ctx, 330, 376, 366, 376, '#a9743f', 3);
  if (!alt) {
    flower(ctx, 338, 356, '#e91e63', '#ffd94d', 1);
    flower(ctx, 350, 350, '#ff8a5c', '#fff', 1.1);
    flower(ctx, 360, 358, '#9b59b6', '#ffd94d', 0.95);
  }
  // Sacks, a stool, potted herbs and the market cat.
  ellipse(ctx, 228, 420, 24, 19, '#d9b380');
  ellipse(ctx, 228, 404, 13, 8, '#c9a468');
  rect(ctx, 388, 404, 40, 9, '#7a4a21');
  rect(ctx, 394, 413, 8, 24, '#7a4a21');
  rect(ctx, 414, 413, 8, 24, '#7a4a21');
  poly(ctx, [[96, 414], [128, 414], [122, 442], [102, 442]], '#c96f4a');
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.32;
    line(ctx, 112, 414, 112 + Math.cos(a) * 26, 414 + Math.sin(a) * 26, '#3d7a3a', 3.4);
  }
  // Difference: the cat's tail hangs down instead of curling up.
  cat(ctx, 500, 420, '#5d6d7e', 1.05, !alt);
  ellipse(ctx, 452, 434, 15, 5, '#95a5a6');
  ellipse(ctx, 452, 432, 12, 3.6, '#fdf6e3');
}

// ----------------------------------------------------------------- garden
function paintGarden(ctx, alt) {
  const rng = seeded(424242);
  skyGradient(ctx, [[0, '#232a52'], [0.42, '#4a4a7e'], [0.66, '#b56576'], [0.8, '#e88ca0'], [1, '#e88ca0']]);
  // Stars — difference: one bright star is missing.
  for (let i = 0; i < 90; i++) {
    const x = rng() * W, y = rng() * 210;
    circle(ctx, x, y, 0.8 + rng() * 1.5, `rgba(255,246,220,${0.35 + rng() * 0.6})`);
  }
  const star = (x, y, s) => {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const r = i % 2 ? s * 0.38 : s;
      const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = '#fff3b0';
    ctx.fill();
  };
  if (!alt) star(186, 62, 11);
  star(96, 130, 7);
  star(392, 48, 8);
  // Moon — difference: full moon becomes a crescent.
  circle(ctx, 520, 72, 34, '#fdf6d8');
  circle(ctx, 508, 62, 6, '#e8ddba');
  circle(ctx, 532, 84, 4.6, '#e8ddba');
  circle(ctx, 524, 56, 3.4, '#e8ddba');
  if (alt) circle(ctx, 502, 64, 30, '#2c3260');
  ellipse(ctx, 520, 72, 52, 52, 'rgba(253,246,216,.10)');

  // Hills, lawn and path.
  poly(ctx, [[0, 300], [150, 252], [330, 292], [470, 258], [600, 296], [600, 450], [0, 450]], '#2e5d43');
  poly(ctx, [[0, 348], [200, 322], [420, 344], [600, 330], [600, 450], [0, 450]], '#35704e');
  speckles(ctx, rng, 0, 330, W, 116, 160, 'rgba(120,220,150,.28)', 1.7);
  poly(ctx, [[268, 450], [300, 368], [330, 368], [372, 450]], '#cbb59a');
  for (let i = 0; i < 5; i++) ellipse(ctx, 306 + i * 3, 384 + i * 15, 17 - i, 5.5, '#b89a7c');

  // Fence along the back.
  for (let x = 8; x < W; x += 42) {
    if (x > 240 && x < 360) continue;
    poly(ctx, [[x, 322], [x + 9, 306], [x + 18, 322], [x + 18, 348], [x, 348]], '#8a6a48');
  }
  line(ctx, 0, 332, 252, 332, '#75562f', 5);
  line(ctx, 356, 332, 600, 332, '#75562f', 5);

  // Big tree with apples and an owl — differences: an apple turns gold,
  // and the owl loses its little hat.
  poly(ctx, [[118, 360], [132, 250], [150, 250], [166, 360]], '#6b4a2a');
  line(ctx, 140, 286, 96, 238, '#6b4a2a', 13);
  line(ctx, 144, 272, 196, 226, '#6b4a2a', 12);
  line(ctx, 142, 258, 150, 206, '#6b4a2a', 10);
  const canopy = [[142, 168, 74], [88, 206, 52], [198, 202, 54], [118, 128, 48], [182, 132, 46]];
  for (const [x, y, r] of canopy) circle(ctx, x, y, r, '#2f6b45');
  for (const [x, y, r] of canopy) circle(ctx, x - r * 0.25, y - r * 0.3, r * 0.62, '#3a8155');
  speckles(ctx, rng, 50, 84, 200, 170, 90, 'rgba(150,230,170,.35)', 2);
  const apples = [[92, 176], [140, 118], [196, 160], [116, 224], [214, 216], [164, 196], [70, 214]];
  apples.forEach(([x, y], i) => {
    circle(ctx, x, y, 8, alt && i === 2 ? '#ffd94d' : '#e74c3c');
    line(ctx, x, y - 8, x + 3, y - 13, '#5a4632', 2);
    ellipse(ctx, x + 7, y - 11, 5, 2.6, '#57a773', -0.5);
  });
  // Owl on the branch.
  ellipse(ctx, 232, 238, 17, 21, '#8a6a48');
  ellipse(ctx, 232, 246, 11, 13, '#e8d8b8');
  circle(ctx, 225, 230, 6.4, '#fdf6e3');
  circle(ctx, 239, 230, 6.4, '#fdf6e3');
  circle(ctx, 225, 230, 3, '#222');
  circle(ctx, 239, 230, 3, '#222');
  tri(ctx, 228, 236, 236, 236, 232, 241, '#f39c12');
  tri(ctx, 218, 220, 222, 210, 227, 219, '#8a6a48');
  tri(ctx, 238, 219, 243, 210, 247, 220, '#8a6a48');
  if (!alt) {
    rect(ctx, 218, 206, 28, 6, '#7a1f1f');
    rect(ctx, 224, 188, 16, 19, '#7a1f1f');
    rect(ctx, 224, 200, 16, 5, '#ffd94d');
  }
  line(ctx, 196, 256, 268, 256, '#6b4a2a', 9);

  // Bench with a cushion — difference: the cushion is gone.
  rect(ctx, 238, 344, 104, 10, '#7a4a21');
  rect(ctx, 238, 322, 104, 9, '#8a5a2b');
  rect(ctx, 244, 331, 8, 14, '#7a4a21');
  rect(ctx, 328, 331, 8, 14, '#7a4a21');
  rect(ctx, 246, 354, 9, 30, '#5d3a1a');
  rect(ctx, 326, 354, 9, 30, '#5d3a1a');
  if (!alt) rrect(ctx, 258, 330, 62, 15, 7, '#e91e63');
  // Tea table with a teapot.
  ellipse(ctx, 402, 352, 40, 9, '#fdf6e3');
  rect(ctx, 398, 352, 8, 34, '#95a5a6');
  ellipse(ctx, 402, 388, 22, 5, '#7f8c8d');
  ellipse(ctx, 392, 338, 17, 13, '#3498db');
  tri(ctx, 407, 334, 422, 326, 408, 344, '#3498db');
  ctx.beginPath(); ctx.arc(376, 338, 8, Math.PI * 0.5, Math.PI * 1.6);
  ctx.strokeStyle = '#2471a3'; ctx.lineWidth = 4; ctx.stroke();
  circle(ctx, 392, 324, 4, '#2471a3');
  rrect(ctx, 416, 340, 13, 10, 3, '#e91e63');

  // Pond with lily pads and a frog — difference: the frog is missing.
  ellipse(ctx, 492, 404, 92, 34, '#2e6f8e');
  ellipse(ctx, 492, 400, 82, 28, '#3d8db0');
  ctx.strokeStyle = 'rgba(255,255,255,.5)';
  ctx.lineWidth = 2.2;
  for (let i = 0; i < 7; i++) {
    const x = 436 + rng() * 110, y = 388 + rng() * 26;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 11, y - 4, x + 22, y); ctx.stroke();
  }
  ellipse(ctx, 452, 410, 24, 9, '#3a8155');
  ellipse(ctx, 536, 392, 19, 7.6, '#2f6b45');
  flower(ctx, 536, 384, '#f7b2c4', '#ffd94d', 0.9);
  if (!alt) {
    ellipse(ctx, 452, 400, 13, 9, '#57c46a');
    circle(ctx, 445, 391, 5, '#57c46a');
    circle(ctx, 459, 391, 5, '#57c46a');
    circle(ctx, 445, 390, 2.2, '#17301c');
    circle(ctx, 459, 390, 2.2, '#17301c');
    ctx.beginPath(); ctx.arc(452, 400, 6, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.strokeStyle = '#2e6b3a'; ctx.lineWidth = 2; ctx.stroke();
  }

  // Mushrooms — difference: the big one's spots vanish.
  const mushroom = (x, y, s, spots) => {
    rrect(ctx, x - 7 * s, y, 14 * s, 22 * s, 5 * s, '#fdf6e3');
    ctx.beginPath();
    ctx.arc(x, y + 2 * s, 24 * s, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = '#c0392b';
    ctx.fill();
    if (spots) {
      circle(ctx, x - 12 * s, y - 10 * s, 4 * s, '#fdf6e3');
      circle(ctx, x + 3 * s, y - 17 * s, 5 * s, '#fdf6e3');
      circle(ctx, x + 14 * s, y - 7 * s, 3.4 * s, '#fdf6e3');
    }
  };
  mushroom(84, 404, 1.15, !alt);
  mushroom(128, 418, 0.75, true);
  mushroom(52, 424, 0.6, true);

  // Watering can — difference: it changes colour.
  const can = alt ? '#e67e22' : '#16a085';
  rrect(ctx, 176, 398, 44, 34, 8, can);
  tri(ctx, 176, 406, 148, 386, 158, 380, 182, 398, can);
  circle(ctx, 152, 382, 8, can);
  ctx.beginPath(); ctx.arc(228, 414, 13, -Math.PI * 0.55, Math.PI * 0.55);
  ctx.strokeStyle = can; ctx.lineWidth = 6; ctx.stroke();
  ellipse(ctx, 198, 398, 15, 5, 'rgba(0,0,0,.22)');

  // Flower beds — difference: one tall flower changes colour.
  const bedCols = ['#e91e63', '#f39c12', '#9b59b6', '#ff8a5c', '#f7b2c4'];
  for (let i = 0; i < 9; i++) {
    flower(ctx, 24 + i * 26, 356 + (i % 3) * 9, bedCols[i % 5], '#ffd94d', 0.95);
  }
  for (let i = 0; i < 6; i++) {
    flower(ctx, 462 + i * 25, 348 + (i % 2) * 10,
      alt && i === 3 ? '#3498db' : bedCols[(i + 2) % 5], '#fff', 1);
  }
  flower(ctx, 300, 424, '#e91e63', '#ffd94d', 1.1);
  flower(ctx, 344, 432, '#f39c12', '#fff', 1);

  // Fireflies and a hanging lantern — difference: the lantern goes out.
  for (let i = 0; i < 16; i++) {
    const x = 30 + rng() * 540, y = 240 + rng() * 150;
    circle(ctx, x, y, 5, 'rgba(255,240,150,.20)');
    circle(ctx, x, y, 1.9, '#fff0a0');
  }
  line(ctx, 356, 256, 356, 282, '#5a4632', 3);
  line(ctx, 300, 250, 412, 250, '#6b4a2a', 7);
  rect(ctx, 352, 250, 8, 92, '#6b4a2a');
  if (alt) lantern(ctx, 356, 300, '#5d6d7e', 1.25);
  else {
    ellipse(ctx, 356, 300, 34, 34, 'rgba(255,190,90,.28)');
    lantern(ctx, 356, 300, '#ffb703', 1.25);
  }
  cat(ctx, 540, 352, '#2c2c3a', 0.9);
}

export const SCENES = [
  {
    name: 'Scene 1 · Harbour Morning',
    time: 120,
    paint: paintHarbour,
    diffs: [
      { x: 92, y: 76, r: 52, label: 'the sun lost its rays' },
      { x: 306, y: 88, r: 30, label: 'a gull flew away' },
      { x: 518, y: 111, r: 32, label: 'the lighthouse lamp went dark' },
      { x: 206, y: 252, r: 30, label: 'the blue house got a green door' },
      { x: 172, y: 296, r: 42, label: 'the near boat changed its sail' },
      { x: 490, y: 382, r: 32, label: 'a bunting pennant is missing' },
      { x: 73, y: 400, r: 40, label: 'the apples turned green' },
    ],
  },
  {
    name: 'Scene 2 · Market Lane',
    time: 150,
    paint: paintMarket,
    diffs: [
      { x: 214, y: 52, r: 32, label: 'a lantern changed colour' },
      { x: 548, y: 122, r: 36, label: 'the lane clock tells another time' },
      { x: 335, y: 138, r: 30, label: 'the market sign arrow flipped' },
      { x: 92, y: 216, r: 38, label: 'an awning stripe changed colour' },
      { x: 66, y: 292, r: 38, label: 'the oranges became lemons' },
      { x: 481, y: 332, r: 32, label: 'a jar lid changed colour' },
      { x: 348, y: 358, r: 34, label: 'the bicycle basket lost its flowers' },
      { x: 476, y: 410, r: 38, label: "the cat's tail hangs down" },
    ],
  },
  {
    name: 'Scene 3 · Garden at Dusk',
    time: 180,
    paint: paintGarden,
    diffs: [
      { x: 186, y: 62, r: 28, label: 'a bright star vanished' },
      { x: 520, y: 72, r: 42, label: 'the full moon became a crescent' },
      { x: 232, y: 200, r: 32, label: 'the owl lost its little hat' },
      { x: 196, y: 160, r: 28, label: 'one apple turned gold' },
      { x: 356, y: 300, r: 36, label: 'the garden lantern went out' },
      { x: 289, y: 337, r: 38, label: 'the bench cushion is gone' },
      { x: 537, y: 352, r: 30, label: 'a tall flower changed colour' },
      { x: 452, y: 398, r: 32, label: 'the frog hopped away' },
      { x: 84, y: 392, r: 36, label: 'the big mushroom lost its spots' },
      { x: 196, y: 414, r: 40, label: 'the watering can changed colour' },
    ],
  },
];
