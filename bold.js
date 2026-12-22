/* Behaviour for the Bold design (bold.html). */
(() => {
const { timeline, pubs } = window.CONTENT;


const links = [
  ['Google Scholar', 'https://scholar.google.com/citations?user=Z4-xF9QAAAAJ'],
  ['LinkedIn', 'https://www.linkedin.com/in/nathan-didier-383498112/'],
  ['GitHub', 'https://github.com/ndidier3/'],
  ['ORCID', 'https://orcid.org/0009-0002-0279-9314'],
  ['ResearchGate', 'https://www.researchgate.net/scientific-contributions/Nathan-Didier-2188655918'],
  ['I4SUD', 'https://i4sud.com/people/nathan-didier/'],
  ['Brown BSHS', 'https://bss.sph.brown.edu/people/current-doctoral-students'],
  ['PACE Lab', 'https://sites.brown.edu/pacelab/']
];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const me = a => esc(a).replace(/\b((?:NA?|Nathan(?: A\.)?) Didier)\b/, '<b>$1</b>');
const $ = id => document.getElementById(id);
const pad = n => String(n).padStart(2, '0');

if ($('tl')) $('tl').innerHTML = timeline.map(([yr, h, role, note]) =>
  `<li><span class="yr">${esc(yr)}</span><div><h3>${esc(h)}</h3><p class="role">${esc(role)}</p><p class="note">${esc(note)}</p></div></li>`).join('');
if ($('links')) $('links').innerHTML = links.map(([t, u]) => `<a href="${u}">${esc(t)}</a>`).join('');

// Publications list: opens short, and the button shows every entry with authors
const all = $('all'), more = $('more');
function label() {
  if (!more) return;
  const short = all.classList.contains('short');
  more.textContent = short ? `Show all ${all.children.length} with authors` : 'Show fewer';
  more.setAttribute('aria-expanded', !short);
}
if (more) more.addEventListener('click', () => {
  all.classList.toggle('short'); label();
  if (all.classList.contains('short')) more.scrollIntoView({ block: 'center' });
});
function renderPubs(list) {
  const feat = list.filter(p => p.note).sort((a, b) => b.y - a.y);
  if ($('feat')) $('feat').innerHTML = feat.map((p, i) =>
    `<article><span class="n">${pad(i + 1)}</span><p class="meta">${esc(p.y)} · ${esc(p.tag)}</p><h3>${esc(p.s || p.t.split(':')[0])}</h3><p class="j">${esc((p.v || '').replace(/ [0-9].*$/, ''))}</p><p class="note">${esc(p.note)}</p><a href="${esc(p.u)}">Read the paper</a></article>`).join('');
  if ($('all')) $('all').innerHTML = list.map(p =>
    `<li><span class="yr">${esc(p.y)}</span><div>${p.u ? `<a class="t" href="${esc(p.u)}">${esc(p.t)}</a>` : `<p class="t">${esc(p.t)}</p>`}<p class="au">${me(p.a)}</p><p class="v"><i>${esc(p.v)}</i>${p.abs ? ' <span class="abs">Abstract</span>' : ''}</p></div></li>`).join('');
  const arts = list.filter(p => !p.abs).length;
  if ($('npubs')) $('npubs').textContent = list.length;
  if ($('count')) $('count').textContent = `${list.length} items · ${arts} articles · ${list.length - arts} abstracts`;
  label();
}
// Fallback list first; data/publications.json is updated weekly from ORCID and OpenAlex.
renderPubs(pubs);
fetch('data/publications.json', { cache: 'no-cache' })
  .then(r => r.ok ? r.json() : Promise.reject())
  .then(list => { if (Array.isArray(list) && list.length) renderPubs(list); })
  .catch(() => {});

// Portrait: shows portrait.jpg when it exists, otherwise the flat placeholder stays.
document.querySelectorAll('.portrait img').forEach(img => {
  const ok = () => img.closest('.portrait').classList.add('has-photo');
  img.addEventListener('load', ok); img.addEventListener('error', () => img.remove());
  if (img.complete && img.naturalWidth) ok();
});

// Hash router: shows #v-<view>, marks a[data-view], sets <html data-view>
const views = ['about', 'publications', 'projects'];
const navs = [...document.querySelectorAll('a[data-view]')];
function route(scroll) {
  const v = views.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'about';
  views.forEach(id => { const el = $('v-' + id); if (el) el.hidden = id !== v; });
  navs.forEach(a => a.dataset.view === v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  document.documentElement.dataset.view = v;
  const anchor = $('views');
  if (scroll && anchor && anchor.getBoundingClientRect().top < 0) anchor.scrollIntoView({ behavior: 'smooth' });
}
navs.forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  const h = '#' + a.dataset.view;
  if (location.hash !== h) history.replaceState(null, '', h);
  route(true);
}));
addEventListener('hashchange', () => route(true));
route(false);

// Easter egg: the period in "Nathan A." opens Bear Down Run
const dot = document.querySelector('.dot');
if (dot) {
  const g = document.createElement('div');
  g.className = 'game'; g.hidden = true;
  g.setAttribute('role', 'dialog'); g.setAttribute('aria-modal', 'true'); g.setAttribute('aria-label', 'Bear Down Run');
  g.innerHTML = '<div class="game-bar"><button type="button">Back to the site</button></div><iframe title="Bear Down Run"></iframe>';
  document.body.append(g);
  const css = document.createElement('style');
  css.textContent = '.game{position:fixed;inset:0;z-index:50;background:rgba(6,8,12,.9);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px}.game[hidden]{display:none}.game-bar{width:min(1100px,100%);display:flex;justify-content:flex-end}.game-bar button{min-height:44px;padding:0 20px;border:1px solid currentColor;background:transparent;color:#fff;font:600 13px/1 system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;cursor:pointer}.game iframe{width:min(1100px,100%,calc((100dvh - 250px) * 1.78));height:calc(100dvh - 76px);border:0;background:#060d1a}';
  document.head.append(css);
  const frame = g.querySelector('iframe');
  const open = () => { if (!frame.src) frame.src = 'bear-down/index.html'; g.hidden = false; document.body.style.overflow = 'hidden'; frame.addEventListener('load', () => frame.focus(), { once: true }); frame.focus(); };
  const close = () => { g.hidden = true; document.body.style.overflow = ''; dot.focus(); };
  dot.addEventListener('click', open);
  g.querySelector('button').addEventListener('click', close);
  addEventListener('keydown', e => { if (e.key === 'Escape' && !g.hidden) close(); });
  g.addEventListener('click', e => { if (e.target === g) close(); });
}
})();
