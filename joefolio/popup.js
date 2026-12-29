// The project pop-up: header, tabs and the scrolling window.
const $ = id => document.getElementById(id);
const dl = $('dl'), form = $('dl-form');
const pop = $('pop'), win = $('pop-window'), tabs = $('pop-tabs'), live = $('pop-live');
const make = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
let file;
const ask = () => dispatchEvent(new Event('project-close'));

export function openProject(id, p) {
  $('pop-title').textContent = p.title;
  $('pop-desc').textContent = p.desc;
  live.hidden = !p.live;
  $('pop-logo').hidden = !!p.file; $('pop-icon').hidden = $('pop-dl').hidden = !p.file;
  $('pop-bar').hidden = p.tabs.length < 2; pop.classList.toggle('bare', p.tabs.length < 2);
  file = p.file;
  if (p.live) live.href = p.live;
  tabs.replaceChildren(...p.tabs.map((t, i) => {
    const b = make('button', { type: 'button', textContent: t.label, id: 'tab-' + i });
    b.setAttribute('role', 'tab');
    b.onclick = () => select(p, i);
    return b;
  }));
  select(p, 0);
  if (!pop.open) {
    // Lock the page behind, without a jump where scrollbars take up room.
    const gap = innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.overflow = 'hidden';
    if (gap) document.body.style.paddingRight = gap + 'px';
    pop.showModal();
    $('pop-title').focus();
  }
}

export function closeProject() {
  if (dl.open) dl.close();
  if (pop.open) pop.close();
  win.replaceChildren();
  document.documentElement.style.overflow = document.body.style.paddingRight = '';
}

function select(p, i) {
  [...tabs.children].forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; });
  tabs.children[i].scrollIntoView({ block: 'nearest', inline: 'nearest' });
  win.setAttribute('aria-labelledby', 'tab-' + i);
  const t = p.tabs[i];
  win.className = 'pop-window ' + (t.kind || (t.site || t.video ? 'fill' : ''));
  win.scrollTop = 0;
  win.replaceChildren(...content(p, t));
}

function content(p, t) {
  if (t.site) return [make('iframe', { src: t.site, title: `${p.title}: ${t.label}` })];
  if (t.video) return [make('video', { src: t.video, poster: t.poster, controls: true, autoplay: true, muted: true, loop: true, playsInline: true })];
  if (t.about) return [about(t.about)];
  return t.images.map(([src, width, height], k) =>
    make('img', { width, height, loading: k < 2 ? 'eager' : 'lazy', decoding: 'async', alt: `${p.title}, ${t.label}${t.images.length > 1 ? `, part ${k + 1} of ${t.images.length}` : ''}`, src }));
}

// "Label: text" shows its label in bold when the label is short.
const line = s => { const m = /^([^:]{2,28}): (.+)$/.exec(s); return m ? [make('b', { textContent: m[1] + ': ' }), m[2]] : [s]; };
const about = body => make('div', { className: 'doc' }, ...body.map(x =>
  Array.isArray(x) ? make('ul', {}, ...x.map(y => make('li', {}, ...line(y))))
  : x.startsWith('# ') ? make('h3', { textContent: x.slice(2) })
  : make('p', { textContent: x })));

$('pop-close').onclick = ask;
pop.addEventListener('cancel', e => { e.preventDefault(); ask(); });
pop.addEventListener('pointerdown', e => { if (e.target === pop) ask(); });
tabs.addEventListener('keydown', e => {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (!step) return;
  const all = [...tabs.children], next = all[(all.indexOf(document.activeElement) + step + all.length) % all.length];
  next.click(); next.focus(); e.preventDefault();
});

// Resume download. Name and contact are optional; without them the file simply downloads.
$('pop-dl').onclick = () => {
  form.reset(); $('dl-err').textContent = ''; $('dl-fields').hidden = false; $('dl-done').hidden = true;
  dl.showModal(); $('dl-name').focus();
};
$('dl-close').onclick = () => dl.close();
dl.addEventListener('pointerdown', e => { if (e.target === dl) dl.close(); });
function download() {
  make('a', { href: file, download: file.split('/').pop() }).click();
  $('dl-fields').hidden = true; $('dl-done').hidden = false;
  setTimeout(() => dl.open && dl.close(), 2200);
}
$('dl-skip').onclick = download;
form.addEventListener('submit', e => {
  e.preventDefault();
  const name = $('dl-name').value.trim(), contact = $('dl-contact').value.trim();
  if (contact && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(contact) && !/^[+()\d\s-]{7,20}$/.test(contact)) {
    $('dl-err').textContent = 'Please enter a valid email or phone number, or leave it empty.';
    return $('dl-contact').focus();
  }
  if (name || contact) fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, contact, file: 'Resume.pdf (joepeter.pages.dev)' }), keepalive: true }).catch(() => {});
  download();
});
