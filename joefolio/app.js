// Tabs: each view has its own address (#about, #projects, #contact) and so does each project (#oneplus),
// so back, forward and shared links work.
import projects from './projects.js';
import { openProject, closeProject } from './popup.js';
// The resume opens in the same pop-up, over whichever tab is showing.
const resume = { title: 'Resume', desc: 'Silas Joe Peter, UI/UX and Motion Graphic Designer', file: 'Silas_Joe_Peter_Resume.pdf',
  tabs: [{ label: 'Resume', kind: 'sheet', images: [['work/resume/page-1.jpg', 1653, 2339]] }] };
import { gridOn } from './grid.js';
const views = ['about', 'projects', 'contact'];
const el = id => document.getElementById('v-' + id);
let space, view, project, fromGrid = false;

function show() {
  const hash = location.hash.slice(1);
  const next = hash === 'resume' || Object.hasOwn(projects, hash) ? hash : null;
  const id = next === 'resume' ? view || 'about' : next ? 'projects' : views.includes(hash) ? hash : 'about';
  if (id !== view) {
    const first = !view;
    view = document.body.dataset.view = id;
    for (const v of views) { el(v).hidden = v !== id; el(v).classList.toggle('in', v === id); }
    document.querySelectorAll('nav a').forEach(a =>
      a.hash === '#' + id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    if (!first) scrollTo(0, 0);
    if (id === 'projects') load().then(s => view === 'projects' && s?.start());
    else space?.stop();
    if (id === 'about') setTimeout(roll, 1200);
  }
  if (next !== project) {
    project = next;
    if (next) {
      openProject(next, next === 'resume' ? resume : projects[next]);
      if (next === 'resume') space?.pause();
      else load().then(s => { if (project === next && s) { s.openLogo(next, document.getElementById('pop-logo')); s.pause(); } });
    } else { closeProject(); space?.closeLogo(); space?.resume(); fromGrid = false; }
  }
}

// Closing goes back to the grid. Opened from the grid, that is one step back in the history.
document.addEventListener('click', e => { if (e.target.closest('.item, .resume')) fromGrid = true; });
addEventListener('project-close', () => { if (fromGrid) history.back(); else location.hash = view; });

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

// The grid rests while it can't be seen: on Projects, behind a pop-up, or in a hidden tab.
const grid = () => gridOn(view !== 'projects' && !project && !document.hidden);
document.addEventListener('visibilitychange', grid);
addEventListener('hashchange', () => { show(); grid(); });
show();
grid();
addEventListener('load', () => setTimeout(() => import('./space.js').catch(() => {}), 1500));

// The logo makes one full turn on hover, and once when the page opens.
const logo = document.querySelector('.logo');
const spin = () => logo.classList.add('spin');
logo.addEventListener('pointerenter', spin);
logo.addEventListener('animationend', () => logo.classList.remove('spin'));
setTimeout(spin, 700);
