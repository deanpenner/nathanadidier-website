/* Loads the site's words from data/site.json and its papers from data/publications.json,
   for all three designs. Both files are edited in Pages CMS (see .pages.yml).

   In the HTML, data-t="about.lead" fills an element with that value from site.json, and
   data-paras, data-steps, data-facts, data-mail and data-link do the same for the other shapes.
   The words already in the HTML only show if site.json can't be loaded.
   This script runs in the <head> so loading starts early. The page stays hidden until the
   files arrive (1.5 seconds at most), so visitors don't see old words change to new ones. */
window.CONTENT = (() => {
const root = document.documentElement;
const get = file => fetch(file, { cache: 'no-cache' }).then(r => r.ok ? r.json() : Promise.reject(new Error(file + ': ' + r.status)));
const parsed = new Promise(done => document.addEventListener('DOMContentLoaded', done));
const siteFile = get('data/site.json'), pubsFile = get('data/publications.json');

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// *word* in the text shows as italic
const rich = s => esc(s).replace(/\*([^*\n]+)\*/g, '<i>$1</i>');

function fill(site) {
  const at = path => path.split('.').reduce((o, k) => o?.[k], site);
  const each = (name, fn) => document.querySelectorAll('[data-' + name + ']').forEach(el => fn(el, at(el.dataset[name])));
  each('t', (el, v) => { el.innerHTML = rich(v); });
  // A blank line in the text starts a new paragraph, copying the first paragraph's style
  each('paras', (el, v) => {
    el.replaceChildren(...String(v ?? '').split(/\n\s*\n/).filter(s => s.trim()).map(s => {
      const p = document.createElement('p');
      p.className = el.dataset.class || '';
      p.innerHTML = rich(s.trim());
      return p;
    }));
  });
  each('steps', (el, v) => { el.innerHTML = (v || []).map(s => `<li${s.next ? ' class="next"' : ''}><b>${esc(s.when)}</b>${rich(s.what)}</li>`).join(''); });
  each('facts', (el, v) => { el.innerHTML = (v || []).map(f => `<li><strong>${esc(f.number)}</strong>${rich(f.text)}</li>`).join(''); });
  each('mail', (el, v) => { el.textContent = v; el.href = 'mailto:' + v; });
  each('link', (el, v) => { el.href = v; });
  each('src', (el, v) => { if (v && el.getAttribute('src') !== v) el.src = v; });
}

const filled = Promise.all([siteFile, parsed]).then(([site]) => { fill(site); return site; });
// Newest first, so a paper added anywhere in the list lands under its year
const sorted = Promise.all([pubsFile, parsed]).then(([list]) => [...list].sort((a, b) => b.y - a.y));

root.style.visibility = 'hidden';
const show = () => { root.style.visibility = ''; };
Promise.allSettled([filled, sorted]).then(() => setTimeout(show));
setTimeout(show, 1500);

return {
  esc,
  onSite: fn => filled.then(fn).catch(console.error),
  onPubs: fn => sorted.then(fn).catch(console.error)
};
})();
