// The background grid as a slow light show (About and Contact).
// The lines are only visible where light falls on them:
//   1. a few soft lights drift around, 2. patches fade in at random places,
//   3. sparks travel along the lines and draw them as they go, 4. a glow follows the mouse.
const LIGHTS = 3, PATCHES = 4, SPARKS = 3;
const WHITE = '205,222,232', TEAL = '104,214,184', CYAN = '40,205,245', AMBER = '244,176,72';
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const canvas = document.getElementById('grid'), c = canvas.getContext('2d'), lines = document.createElement('canvas');
const rand = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];
let W, H, u, cell, ox, oy, cols, rows, raf = 0, last = 0;

function size() {
  const d = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  // Same cell size and position as the Figma frame: 65px, lined up on the centre.
  u = W <= 820 ? .8 : Math.max(.72, Math.min(W / 1434, H / 834, 1.5)); cell = 65 * u;
  ox = ((W / 2 - u) % cell + cell) % cell; oy = ((H / 2 - 2 * u) % cell + cell) % cell;
  cols = Math.ceil((W - ox) / cell); rows = Math.ceil((H - oy) / cell);
  for (const k of [canvas, lines]) { k.width = W * d; k.height = H * d; }
  c.setTransform(d, 0, 0, d, 0, 0);
  const g = lines.getContext('2d'); g.scale(d, d); g.lineWidth = 1; g.strokeStyle = '#000'; g.beginPath();
  for (let i = 0; i < cols; i++) { const x = Math.round(ox + i * cell) + .5; g.moveTo(x, 0); g.lineTo(x, H); }
  for (let i = 0; i < rows; i++) { const y = Math.round(oy + i * cell) + .5; g.moveTo(0, y); g.lineTo(W, y); }
  g.stroke();
}
const X = i => Math.round(ox + i * cell) + .5, Y = i => Math.round(oy + i * cell) + .5;

function light(x, y, r, rgb, a) {
  if (a < .004) return;
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(.45, `rgba(${rgb},${a * .5})`); g.addColorStop(1, `rgba(${rgb},0)`);
  c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
}

// 1. Drifting lights: each follows its own slow, never quite repeating path.
const drift = Array.from({ length: LIGHTS }, (_, i) => ({ rgb: [WHITE, TEAL, AMBER][i % 3], a: [.36, .34, .26][i % 3], r: rand(3, 4.2), s: rand(.05, .08), p: rand(0, 6), q: rand(0, 6) }));
// 2. Random patches: fade in, hold, fade out, then come back somewhere else.
const patch = i => ({ x: rand(.06, .94), y: rand(.08, .92), r: rand(1.5, 3), life: rand(5, 9), t: -i, rgb: pick([WHITE, WHITE, CYAN, TEAL]), a: rand(.32, .5) });
const patches = Array.from({ length: PATCHES }, (_, i) => patch(i * 1.6));
// 3. Sparks: walk from crossing to crossing, turning at random, leaving a fading trail.
const spark = i => ({ x: rand(0, cols) | 0, y: rand(0, rows) | 0, dx: 1, dy: 0, k: 0, steps: rand(7, 14) | 0, wait: i, trail: [], speed: rand(1.5, 2.4), rgb: pick([CYAN, WHITE, AMBER, TEAL]) });
let sparks = [];
function turn(s) {
  const o = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => !(a === -s.dx && b === -s.dy) && s.x + a >= 0 && s.x + a < cols && s.y + b >= 0 && s.y + b < rows);
  const ahead = o.find(([a, b]) => a === s.dx && b === s.dy);
  [s.dx, s.dy] = ahead && Math.random() < .5 ? ahead : pick(o) || [-s.dx, -s.dy];
}
// 4. The mouse, eased, so the glow trails slightly behind.
const m = { x: 0, y: 0, tx: 0, ty: 0, a: 0, on: 0 };
addEventListener('pointermove', e => { if (!m.on && m.a < .02) { m.x = e.clientX; m.y = e.clientY; } m.tx = e.clientX; m.ty = e.clientY; m.on = 1; });
document.documentElement.addEventListener('pointerleave', () => m.on = 0);
addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') m.on = 0; });
addEventListener('pointercancel', () => m.on = 0);

function draw(t, dt) {
  c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H);
  c.globalCompositeOperation = 'lighter';
  for (const l of drift) light(W * (.5 + .46 * Math.sin(t * l.s + l.p)), H * (.5 + .44 * Math.sin(t * l.s * 1.37 + l.q)), l.r * cell, l.rgb, l.a * (.8 + .2 * Math.sin(t * .5 + l.p)));
  patches.forEach((p, i) => {
    p.t += dt; if (p.t > p.life) p = patches[i] = patch(rand(0, 1.5));
    if (p.t > 0) light(p.x * W, p.y * H, p.r * cell * (.75 + .25 * p.t / p.life), p.rgb, p.a * Math.sin(Math.PI * p.t / p.life) ** 1.5);
  });
  const e = 1 - Math.exp(-dt * 7);
  m.x += (m.tx - m.x) * e; m.y += (m.ty - m.y) * e; m.a += (m.on - m.a) * (1 - Math.exp(-dt * 3.5));
  light(m.x, m.y, 3.4 * cell, WHITE, .6 * m.a); light(m.x, m.y, 2 * cell, CYAN, .5 * m.a);
  // Keep the light only where there are lines.
  c.globalCompositeOperation = 'destination-in'; c.drawImage(lines, 0, 0, W, H);
  c.globalCompositeOperation = 'lighter';
  sparks.forEach((s, i) => {
    if ((s.wait -= dt) > 0) return;
    const TAIL = 2.6;
    if (s.steps > 0) {
      if (!s.trail.length) { turn(s); s.trail.push([X(s.x), Y(s.y), t]); }
      s.k += dt * s.speed;
      if (s.k >= 1) { s.k = 0; s.x += s.dx; s.y += s.dy; s.steps--; s.trail.push([X(s.x), Y(s.y), t]); turn(s); }
    }
    const moving = s.steps > 0, head = moving ? [X(s.x) + s.dx * cell * s.k, Y(s.y) + s.dy * cell * s.k, t] : null;
    const pts = head ? [...s.trail, head] : s.trail;
    c.lineWidth = 1;
    for (let j = 1; j < pts.length; j++) {
      const [ax, ay, at] = pts[j - 1], [bx, by, bt] = pts[j], f = q => Math.max(0, 1 - (t - q) / TAIL) ** 1.6 * .75;
      if (!f(bt)) continue;
      const g = c.createLinearGradient(ax, ay, bx, by); g.addColorStop(0, `rgba(${s.rgb},${f(at)})`); g.addColorStop(1, `rgba(${s.rgb},${f(bt)})`);
      c.strokeStyle = g; c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx, by); c.stroke();
    }
    if (head) { light(head[0], head[1], 9 * u, s.rgb, .9); light(head[0], head[1], 2.500, '255,255,255', 1); }
    else if (t - s.trail.at(-1)[2] > TAIL) sparks[i] = spark(rand(.5, 3));
    while (s.trail.length > 2 && t - s.trail[1][2] > TAIL) s.trail.shift();
  });
}

function frame(now) { const dt = Math.min(.05, (now - last) / 1000); last = now; draw(now / 1000, dt); raf = requestAnimationFrame(frame); }
function restart() { size(); sparks = Array.from({ length: SPARKS }, (_, i) => spark(1 + i * 1.3)); if (still) { patches.length = sparks.length = 0; draw(0, 0); } }
// Phones resize the page slightly as the address bar hides; that shouldn't restart the show.
addEventListener('resize', () => { if (innerWidth !== W || Math.abs(innerHeight - H) > 150) restart(); });
restart();

export function gridOn(on) {
  cancelAnimationFrame(raf); raf = 0;
  if (on && !still) { last = performance.now(); raf = requestAnimationFrame(frame); }
}
