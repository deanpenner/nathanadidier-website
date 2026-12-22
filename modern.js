/* Behaviour for the Modern design (index.html). */
(() => {
const { timeline, pubs } = window.CONTENT;


const links = [
  ['Google Scholar', 'https://scholar.google.com/citations?user=Z4-xF9QAAAAJ'],
  ['LinkedIn', 'https://www.linkedin.com/in/nathan-didier-383498112/'],
  ['GitHub', 'https://github.com/ndidier3/'],
  ['ORCID', 'https://orcid.org/0009-0002-0279-9314'],
  ['ResearchGate', 'https://www.researchgate.net/scientific-contributions/Nathan-Didier-2188655918'],
  ['I4SUD profile', 'https://i4sud.com/people/nathan-didier/'],
  ['Brown department page', 'https://bss.sph.brown.edu/people/current-doctoral-students'],
  ['PACE Lab', 'https://sites.brown.edu/pacelab/']
];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const me = a => esc(a).replace(/\b((?:NA?|Nathan(?: A\.)?) Didier)\b/, '<b>$1</b>');
const short = p => p.s || p.t.split(':')[0];
const journal = p => (p.v || '').replace(/ [0-9].*$/, '');

// Fallback list first, then the weekly-updated JSON if it loads
function loadPubs(render) {
  render(pubs);
  fetch('data/publications.json', { cache: 'no-cache' })
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(list => { if (Array.isArray(list) && list.length) render(list); })
    .catch(() => {});
}

// Hash router: shows #v-<view>, marks [data-view] links, sets <html data-view>
function router(onChange) {
  const views = ['about', 'publications', 'projects'];
  const navs = [...document.querySelectorAll('a[data-view]')];
  function route() {
    const v = views.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'about';
    views.forEach(id => { const el = document.getElementById('v-' + id); if (el) el.hidden = id !== v; });
    navs.forEach(a => a.dataset.view === v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    document.documentElement.dataset.view = v;
    onChange && onChange(v);
  }
  navs.forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    const h = '#' + a.dataset.view;
    if (location.hash !== h) history.replaceState(null, '', h);
    route();
  }));
  addEventListener('hashchange', route);
  route();
}

// Easter egg: the period in "Nathan A." opens Bear Down Run
function egg(dots, accent = '#111') {
  const wrap = document.createElement('div');
  wrap.hidden = true;
  wrap.setAttribute('role', 'dialog'); wrap.setAttribute('aria-modal', 'true'); wrap.setAttribute('aria-label', 'Bear Down Run');
  wrap.style.cssText = 'position:fixed;inset:0;z-index:50;background:rgba(10,12,16,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px';
  wrap.innerHTML = `<div style="width:min(1100px,100%);display:flex;justify-content:flex-end"><button type="button" style="min-height:44px;padding:0 18px;border:0;background:${accent};color:#fff;font:600 15px/1 system-ui,sans-serif;cursor:pointer">Back to the site</button></div><iframe title="Bear Down Run" style="width:min(1100px,100%,calc((100dvh - 250px) * 1.78));height:calc(100dvh - 76px);border:0;background:#060d1a"></iframe>`;
  document.body.append(wrap);
  const frame = wrap.querySelector('iframe'), close = wrap.querySelector('button');
  const show = on => { wrap.hidden = !on; wrap.style.display = on ? 'flex' : 'none'; document.body.style.overflow = on ? 'hidden' : ''; };
  show(false);
  let opener = dots[0];
  dots.forEach(dot => dot.addEventListener('click', () => { opener = dot; if (!frame.src) frame.src = 'bear-down/index.html'; show(true); frame.focus(); }));
  const shut = () => { show(false); opener.focus(); };
  close.addEventListener('click', shut);
  addEventListener('keydown', e => { if (e.key === 'Escape' && !wrap.hidden) shut(); });
  wrap.addEventListener('click', e => { if (e.target === wrap) shut(); });
}

window.SITE = { timeline, pubs, links, esc, me, short, journal, loadPubs, router, egg };
})();
