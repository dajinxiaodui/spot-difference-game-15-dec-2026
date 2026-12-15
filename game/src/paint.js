// Tiny canvas painting helpers shared by every Lantern Lane scene.
// All art is drawn from code: no images, fonts or libraries are loaded.

export const W = 600;
export const H = 450;

// Deterministic pseudo-random generator. Each scene re-seeds before it
// paints, so the left and right panels get identical texture speckles,
// stars and waves — only the planted differences may differ.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}

export function rrect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, stroke, width = 3) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function poly(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function skyGradient(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

export function cloud(ctx, x, y, s, fill = 'rgba(255,255,255,.92)') {
  ellipse(ctx, x, y, 42 * s, 17 * s, fill);
  ellipse(ctx, x - 30 * s, y + 5 * s, 28 * s, 13 * s, fill);
  ellipse(ctx, x + 32 * s, y + 5 * s, 30 * s, 14 * s, fill);
  ellipse(ctx, x + 2 * s, y - 11 * s, 26 * s, 15 * s, fill);
}

export function bird(ctx, x, y, s = 1, colour = '#33415e') {
  ctx.beginPath();
  ctx.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.95);
  ctx.arc(x + 9 * s, y, 9 * s, Math.PI * 1.05, Math.PI * 1.85);
  ctx.strokeStyle = colour;
  ctx.lineWidth = 2.6 * s;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function flower(ctx, x, y, petal, centre = '#ffd94d', s = 1) {
  line(ctx, x, y + 16 * s, x, y + 3 * s, '#3d7a3a', 2.4 * s);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(ctx, x + Math.cos(a) * 6 * s, y + Math.sin(a) * 6 * s, 5 * s, petal);
  }
  circle(ctx, x, y, 3.6 * s, centre);
}

export function lantern(ctx, x, y, colour, s = 1) {
  line(ctx, x, y - 16 * s, x, y - 9 * s, '#5a4632', 2);
  ellipse(ctx, x, y, 11 * s, 13 * s, colour);
  ellipse(ctx, x, y, 5.5 * s, 13 * s, 'rgba(255,255,255,.28)');
  rect(ctx, x - 5 * s, y - 14 * s, 10 * s, 4 * s, '#8a5a2b');
  rect(ctx, x - 5 * s, y + 10 * s, 10 * s, 4 * s, '#8a5a2b');
  line(ctx, x, y + 14 * s, x, y + 22 * s, '#c0392b', 2.4 * s);
}

export function cat(ctx, x, y, fur, s = 1, tailUp = true) {
  ellipse(ctx, x, y, 20 * s, 13 * s, fur);                       // body
  circle(ctx, x + 17 * s, y - 10 * s, 11 * s, fur);              // head
  tri(ctx, x + 9 * s, y - 18 * s, x + 13 * s, y - 27 * s, x + 17 * s, y - 17 * s, fur);
  tri(ctx, x + 19 * s, y - 19 * s, x + 25 * s, y - 27 * s, x + 27 * s, y - 16 * s, fur);
  circle(ctx, x + 20 * s, y - 11 * s, 1.8 * s, '#222');
  line(ctx, x + 26 * s, y - 7 * s, x + 33 * s, y - 8 * s, 'rgba(0,0,0,.45)', 1.2);
  line(ctx, x + 26 * s, y - 5 * s, x + 33 * s, y - 3 * s, 'rgba(0,0,0,.45)', 1.2);
  ctx.beginPath();                                                // tail
  if (tailUp) ctx.arc(x - 24 * s, y - 12 * s, 13 * s, Math.PI * 0.4, Math.PI * 1.45);
  else ctx.arc(x - 26 * s, y + 2 * s, 12 * s, Math.PI * 0.9, Math.PI * 1.9);
  ctx.strokeStyle = fur;
  ctx.lineWidth = 5 * s;
  ctx.lineCap = 'round';
  ctx.stroke();
  ellipse(ctx, x - 8 * s, y + 12 * s, 8 * s, 3.4 * s, fur);
  ellipse(ctx, x + 12 * s, y + 12 * s, 8 * s, 3.4 * s, fur);
}

export function speckles(ctx, rng, x, y, w, h, n, colour, rMax = 2.2) {
  for (let i = 0; i < n; i++) {
    circle(ctx, x + rng() * w, y + rng() * h, 0.8 + rng() * rMax, colour);
  }
}
