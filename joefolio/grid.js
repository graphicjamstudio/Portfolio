// The background grid (About and Contact). It is invisible until the pointer lights it up:
// a soft glow follows the mouse, slightly behind it, and fades away when the mouse leaves.
const WHITE = '205,222,232', CYAN = '40,205,245';
const BRIGHTNESS = .49;  // overall strength of the lines
const canvas = document.getElementById('grid'), c = canvas.getContext('2d'), lines = document.createElement('canvas');
const m = { x: 0, y: 0, tx: 0, ty: 0, a: 0, on: 0 };
let W, H, cell, raf = 0, last = 0, active = false;

function size() {
  const d = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  // Same cell size and position as the Figma frame: 65px, lined up on the centre.
  const u = W <= 820 ? .8 : Math.max(.72, Math.min(W / 1434, H / 834, 1.5)); cell = 65 * u;
  const ox = ((W / 2 - u) % cell + cell) % cell, oy = ((H / 2 - 2 * u) % cell + cell) % cell;
  for (const k of [canvas, lines]) { k.width = W * d; k.height = H * d; }
  c.setTransform(d, 0, 0, d, 0, 0);
  const g = lines.getContext('2d'); g.scale(d, d); g.lineWidth = 1; g.beginPath();
  for (let x = ox; x < W; x += cell) { const p = Math.round(x) + .5; g.moveTo(p, 0); g.lineTo(p, H); }
  for (let y = oy; y < H; y += cell) { const p = Math.round(y) + .5; g.moveTo(0, p); g.lineTo(W, p); }
  g.stroke();
}

function light(r, rgb, a) {
  const g = c.createRadialGradient(m.x, m.y, 0, m.x, m.y, r);
  g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(.45, `rgba(${rgb},${a * .5})`); g.addColorStop(1, `rgba(${rgb},0)`);
  c.fillStyle = g; c.fillRect(m.x - r, m.y - r, r * 2, r * 2);
}

function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000), e = 1 - Math.exp(-dt * 7); last = now;
  m.x += (m.tx - m.x) * e; m.y += (m.ty - m.y) * e; m.a += (m.on - m.a) * (1 - Math.exp(-dt * 3.5));
  c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H);
  raf = 0;
  if (!m.on && m.a < .01) { m.a = 0; return; }   // faded out: rest until the mouse is back
  c.globalCompositeOperation = 'lighter';
  light(3.4 * cell, WHITE, .6 * BRIGHTNESS * m.a); light(2 * cell, CYAN, .5 * BRIGHTNESS * m.a);
  c.globalCompositeOperation = 'destination-in'; c.drawImage(lines, 0, 0, W, H);   // light shows only on the lines
  raf = requestAnimationFrame(frame);
}
function wake() { if (active && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }

const canHover = matchMedia('(hover:hover) and (min-width:821px)');   // no glow on phones and tablets
addEventListener('pointermove', e => {
  if (!canHover.matches || e.pointerType !== 'mouse') return;
  if (!m.on && m.a < .02) { m.x = e.clientX; m.y = e.clientY; }
  m.tx = e.clientX; m.ty = e.clientY; m.on = 1; wake();
});
const leave = () => { m.on = 0; };
document.documentElement.addEventListener('pointerleave', leave);
addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') leave(); });
addEventListener('pointercancel', leave);
addEventListener('resize', () => { if (innerWidth !== W || Math.abs(innerHeight - H) > 150) size(); });
size();

export function gridOn(on) {
  active = on;
  if (on) { if (m.on) wake(); } else { cancelAnimationFrame(raf); raf = 0; m.a = 0; c.clearRect(0, 0, W, H); }
}
