// Lantern Lane — game logic: rounds, marking, hearts, timer, hints,
// keyboard ring, pause/restart and the win / game-over cards.
// The pictures themselves live in scenes.js; helpers in paint.js.
import { W, H } from './paint.js';
import { SCENES } from './scenes.js';

const $ = (id) => document.getElementById(id);
const panels = [$('left'), $('right')];
const ctxs = panels.map((c) => c.getContext('2d'));

const state = {
  scene: 0,
  found: new Set(),
  hearts: 3,
  hints: 3,
  score: 0,
  timeLeft: SCENES[0].time,
  playing: true,
  paused: false,
  hintAt: -1,          // index of the difference the hint is pulsing
  hintUntil: 0,
  wrongAt: null,       // {panel, x, y, until} red X feedback
  popAt: -1,           // most recent find, for the pop animation
  popStart: 0,
  ring: { panel: 0, x: W / 2, y: H / 2, shown: false },
  streak: 0,           // finds in a row without a wrong click
  message: '',
};

const scene = () => SCENES[state.scene];
const remaining = () => scene().diffs.length - state.found.size;

function say(text) {
  state.message = text;
  $('message').textContent = text;
  $('status').textContent = text;
}

function fmtTime(s) {
  s = Math.max(0, Math.ceil(s));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function syncHud() {
  $('sceneName').textContent = `${scene().name} of ${SCENES.length}`;
  $('remain').textContent = remaining();
  $('dots').textContent =
    '●'.repeat(state.found.size) + '○'.repeat(remaining());
  $('timer').textContent = fmtTime(state.timeLeft);
  $('timer').className = state.timeLeft <= 20 && state.playing ? 'low' : '';
  $('hearts').textContent = '♥'.repeat(state.hearts) + '♡'.repeat(3 - state.hearts);
  $('score').textContent = state.score;
  $('hints').textContent = state.hints;
  $('hintBtn').disabled = state.hints <= 0 || !state.playing || state.paused;
  $('pauseBtn').textContent = state.paused ? '▶ Resume (P)' : '⏸ Pause (P)';
}

function drawPanel(panel, now) {
  const ctx = ctxs[panel];
  ctx.clearRect(0, 0, W, H);
  scene().paint(ctx, panel === 1);
  // Found markers: a gold ring on BOTH panels, with a tick badge.
  scene().diffs.forEach((d, i) => {
    if (!state.found.has(i)) return;
    const pop = i === state.popAt
      ? 1 + 0.35 * Math.max(0, 1 - (now - state.popStart) / 380)
      : 1;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r * 0.82 * pop, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffd94d';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r * 0.82 * pop, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(122,31,31,.85)';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    const bx = d.x + d.r * 0.58, by = d.y - d.r * 0.58;
    ctx.beginPath(); ctx.arc(bx, by, 11, 0, Math.PI * 2);
    ctx.fillStyle = '#27ae60'; ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(bx - 5, by); ctx.lineTo(bx - 1.5, by + 4); ctx.lineTo(bx + 5.5, by - 4.5);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.stroke();
  });
  // Hint pulse around one unfound difference.
  if (state.hintAt >= 0 && now < state.hintUntil) {
    const d = scene().diffs[state.hintAt];
    const phase = ((now % 900) / 900);
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r * (0.85 + phase * 0.55), 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(120,220,255,${0.95 - phase * 0.8})`;
    ctx.lineWidth = 4;
    ctx.stroke();
  }
  // Wrong-click red X.
  if (state.wrongAt && state.wrongAt.panel === panel && now < state.wrongAt.until) {
    const { x, y } = state.wrongAt;
    ctx.strokeStyle = '#e74c3c';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - 14, y - 14); ctx.lineTo(x + 14, y + 14);
    ctx.moveTo(x + 14, y - 14); ctx.lineTo(x - 14, y + 14);
    ctx.stroke();
  }
  // Keyboard ring.
  if (state.ring.shown && state.ring.panel === panel && state.playing && !state.paused) {
    ctx.beginPath();
    ctx.arc(state.ring.x, state.ring.y, 26, 0, Math.PI * 2);
    ctx.strokeStyle = '#8fe3a8';
    ctx.lineWidth = 3.4;
    ctx.setLineDash([8, 6]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath(); ctx.arc(state.ring.x, state.ring.y, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#8fe3a8'; ctx.fill();
  }
  if (state.paused) {
    ctx.fillStyle = 'rgba(17,23,44,.78)';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#ffd98a';
    ctx.font = 'bold 44px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('Paused', W / 2, H / 2 - 6);
    ctx.font = 'italic 20px Georgia, serif';
    ctx.fillStyle = '#f6ecd7';
    ctx.fillText('press P to keep looking', W / 2, H / 2 + 32);
  }
}

function draw(now = performance.now()) {
  drawPanel(0, now);
  drawPanel(1, now);
}

function showCard(title, text, button, onClick) {
  $('ovTitle').textContent = title;
  $('ovText').textContent = text;
  const btn = $('ovBtn');
  btn.textContent = button;
  btn.onclick = () => { $('overlay').classList.remove('show'); onClick(); };
  $('overlay').classList.add('show');
  btn.focus();
}

function startScene(index, keepScore) {
  state.scene = index;
  state.found = new Set();
  state.hearts = 3;
  if (!keepScore) { state.score = 0; state.hints = 3; }
  state.timeLeft = scene().time;
  state.playing = true;
  state.paused = false;
  state.hintAt = -1;
  state.wrongAt = null;
  state.popAt = -1;
  state.streak = 0;
  say(`${scene().name}: find ${scene().diffs.length} differences. Click either picture!`);
  syncHud();
  draw();
}

function sceneCleared() {
  state.playing = false;
  const bonus = Math.ceil(state.timeLeft) * 2 + state.hearts * 50;
  state.score += bonus;
  syncHud();
  draw();
  if (state.scene + 1 < SCENES.length) {
    showCard('Scene cleared! 🎉',
      `Every difference found, with ${fmtTime(state.timeLeft)} to spare. ` +
      `Time and heart bonus +${bonus}. Score so far: ${state.score}. ` +
      `Next: ${SCENES[state.scene + 1].name} — more differences, sneakier ones.`,
      'Next scene →',
      () => startScene(state.scene + 1, true));
  } else {
    showCard('You win Lantern Lane! 🏮',
      `All three scenes cleared. Final score: ${state.score} ` +
      `(including a last bonus of +${bonus}). Sharp eyes — the lane keeps ` +
      `no secrets from you.`,
      'Play again',
      () => startScene(0, false));
  }
}

function gameOver(reason) {
  state.playing = false;
  syncHud();
  draw();
  showCard('Out of luck…',
    `${reason} ${remaining()} difference${remaining() === 1 ? '' : 's'} ` +
    `stayed hidden in ${scene().name}. Score: ${state.score}.`,
    'Try this scene again',
    () => startScene(state.scene, true));
}

function mark(panel, x, y) {
  if (!state.playing || state.paused) return;
  const hit = scene().diffs.findIndex((d, i) =>
    !state.found.has(i) && Math.hypot(d.x - x, d.y - y) <= d.r);
  if (hit >= 0) {
    state.found.add(hit);
    state.popAt = hit;
    state.popStart = performance.now();
    if (state.hintAt === hit) state.hintAt = -1;
    state.streak += 1;
    const gained = 100 + state.hearts * 10 + (state.streak - 1) * 15;
    state.score += gained;
    say(remaining() === 0
      ? `Found: ${scene().diffs[hit].label}! That was the last one.`
      : `Found: ${scene().diffs[hit].label}! +${gained}` +
        `${state.streak > 1 ? ` (${state.streak} in a row!)` : ''} · ${remaining()} to go.`);
    syncHud();
    draw();
    if (remaining() === 0) setTimeout(sceneCleared, 650);
    return;
  }
  // Already-found spot: gentle nudge, no penalty.
  if (scene().diffs.some((d, i) => state.found.has(i) && Math.hypot(d.x - x, d.y - y) <= d.r)) {
    say('That one is already ringed — keep hunting.');
    return;
  }
  state.hearts -= 1;
  state.streak = 0;
  state.timeLeft = Math.max(0, state.timeLeft - 5);
  state.wrongAt = { panel, x, y, until: performance.now() + 700 };
  say(state.hearts > 0
    ? `Not there — a heart and 5 seconds gone. ${state.hearts} heart${state.hearts === 1 ? '' : 's'} left.`
    : 'Not there — that was the last heart.');
  syncHud();
  draw();
  if (state.hearts <= 0) setTimeout(() => gameOver('The hearts ran out.'), 750);
  else if (state.timeLeft <= 0) setTimeout(() => gameOver('The clock ran out.'), 750);
}

function useHint() {
  if (!state.playing || state.paused || state.hints <= 0) return;
  const open = scene().diffs.map((d, i) => i).filter((i) => !state.found.has(i));
  if (!open.length) return;
  state.hints -= 1;
  state.score = Math.max(0, state.score - 30);
  state.hintAt = open[Math.floor(Math.random() * open.length)];
  state.hintUntil = performance.now() + 2600;
  say('A blue ring is pulsing near one hidden difference… (−30)');
  syncHud();
}

function togglePause() {
  if (!state.playing) return;
  state.paused = !state.paused;
  say(state.paused ? 'Paused. The pictures are covered — no peeking!' : 'Back to the hunt!');
  syncHud();
  draw();
}

panels.forEach((canvas, panel) => {
  canvas.addEventListener('pointerdown', (e) => {
    const box = canvas.getBoundingClientRect();
    const x = (e.clientX - box.left) * (W / box.width);
    const y = (e.clientY - box.top) * (H / box.height);
    state.ring = { panel, x, y, shown: false };
    mark(panel, x, y);
  });
});

$('hintBtn').addEventListener('click', useHint);
$('pauseBtn').addEventListener('click', togglePause);
$('restartBtn').addEventListener('click', () => startScene(state.scene, true));

document.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (k === 'h') { useHint(); return; }
  if (k === 'p' || k === 'escape') { togglePause(); return; }
  if (k === 'r') { startScene(state.scene, true); return; }
  if (k === 'tab') {
    e.preventDefault();
    state.ring.panel = 1 - state.ring.panel;
    state.ring.shown = true;
    panels[state.ring.panel].focus();
    draw();
    return;
  }
  const step = e.shiftKey ? 6 : 22;
  const moves = {
    arrowleft: [-step, 0], arrowright: [step, 0],
    arrowup: [0, -step], arrowdown: [0, step],
    a: [-step, 0], d: [step, 0], w: [0, -step], s: [0, step],
  };
  if (moves[k]) {
    e.preventDefault();
    state.ring.shown = true;
    state.ring.x = Math.min(W - 8, Math.max(8, state.ring.x + moves[k][0]));
    state.ring.y = Math.min(H - 8, Math.max(8, state.ring.y + moves[k][1]));
    draw();
    return;
  }
  if ((k === 'enter' || k === ' ') && state.ring.shown) {
    e.preventDefault();
    mark(state.ring.panel, state.ring.x, state.ring.y);
  }
});

// Clock + animation loop (hint pulse, pop, wrong-X fade).
let lastTick = performance.now();
function loop(now) {
  const dt = (now - lastTick) / 1000;
  lastTick = now;
  if (state.playing && !state.paused) {
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      syncHud();
      gameOver('The clock ran out.');
    } else if (Math.ceil(state.timeLeft) !== Math.ceil(state.timeLeft + dt)) {
      syncHud();
    }
  }
  if (state.hintAt >= 0 && now > state.hintUntil) state.hintAt = -1;
  draw(now);
  requestAnimationFrame(loop);
}

// Screenshot staging (?shot=1..4): a real mid-game moment — some
// differences already ringed, several still hidden, clock mid-count.
// Normal play never uses it.
function stageShot(n) {
  const plans = [
    { scene: 0, found: [0, 2, 4], time: 84, score: 390, hearts: 3, hints: 3 },
    { scene: 1, found: [1, 3, 6], time: 103, score: 1210, hearts: 2, hints: 2 },
    { scene: 2, found: [1, 3, 5, 7], time: 126, score: 1980, hearts: 3, hints: 2 },
    { scene: 2, found: [0, 2, 4, 8], time: 71, score: 2240, hearts: 2, hints: 1, hint: 9 },
  ];
  const plan = plans[n - 1];
  if (!plan) return false;
  startScene(plan.scene, true);
  state.found = new Set(plan.found);
  state.timeLeft = plan.time;
  state.score = plan.score;
  state.hearts = plan.hearts;
  state.hints = plan.hints;
  if (plan.hint !== undefined) {
    state.hintAt = plan.hint;
    state.hintUntil = performance.now() + 60_000;
  }
  say(`Found ${plan.found.length} so far — ${remaining()} differences still hiding. Keep looking!`);
  syncHud();
  draw();
  return true;
}

const shot = Number(new URLSearchParams(location.search).get('shot'));
if (!(shot >= 1 && shot <= 4 && stageShot(shot))) startScene(0, false);
requestAnimationFrame(loop);
