// Tabs: each view has its own address (#about, #projects, #contact), so back, forward and shared links work.
const views = ['about', 'projects', 'contact'];
const el = id => document.getElementById('v-' + id);
let space, first = true;

function show() {
  const id = views.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'about';
  document.body.dataset.view = id;
  for (const v of views) { el(v).hidden = v !== id; el(v).classList.toggle('in', v === id); }
  document.querySelectorAll('nav a').forEach(a =>
    a.hash === '#' + id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (!first) scrollTo(0, 0);
  first = false;
  if (id === 'projects') load().then(s => document.body.dataset.view === 'projects' && s?.start());
  else space?.stop();
  if (id === 'about') setTimeout(roll, 1200);
}

// The 3D scene is only fetched when needed, or quietly once the first page has settled.
let loading;
const load = () => loading ??= import('./space.js').then(m => space = m.createSpace())
  .catch(e => { console.error(e); document.getElementById('msg').textContent = 'The 3D view could not start in this browser.'; });

// Name animation: each word rolls up and is replaced by itself.
const name = document.querySelector('.name');
let timer;
function roll() {
  if (name.classList.contains('roll')) return;
  name.classList.add('roll');
  clearTimeout(timer);
  timer = setTimeout(() => name.classList.remove('roll'), 1000);
}
name.addEventListener('pointerenter', roll);
setInterval(() => document.body.dataset.view === 'about' && !document.hidden && roll(), 6000);

addEventListener('hashchange', show);
show();
addEventListener('load', () => setTimeout(() => import('./space.js').catch(() => {}), 1500));

// The logo makes one full turn on hover, and once when the page opens.
const logo = document.querySelector('.logo');
const spin = () => logo.classList.add('spin');
logo.addEventListener('pointerenter', spin);
logo.addEventListener('animationend', () => logo.classList.remove('spin'));
setTimeout(spin, 700);
