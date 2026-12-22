/* The design switcher in the footer. To add or rename a design, edit this list. */
{
const designs = [
  ['index.html', 'Modern'],
  ['bold.html', 'Bold'],
  ['classic.html', 'Classic']
];
const nav = document.getElementById('designs');
const here = designs.find(([file]) => location.pathname.endsWith('/' + file) || location.pathname.endsWith('/' + file.replace('.html', ''))) || designs[0];
nav.innerHTML = '<span>Design</span>' + designs.map(d =>
  `<a href="${d[0]}"${d === here ? ' aria-current="page"' : ''}>${d[1]}</a>`).join('');
// Keep the visitor on the same tab when the design changes
nav.addEventListener('click', e => {
  const a = e.target.closest('a');
  if (a) a.hash = location.hash;
});
const css = document.createElement('style');
css.textContent = `
#designs{display:flex;flex-wrap:wrap;align-items:center;gap:0 6px}
#designs span{margin-right:8px}
#designs a{display:grid;place-items:center;min-height:44px;padding:0 12px;color:inherit;text-decoration:none;border:1px solid transparent}
#designs a:hover{border-color:currentColor}
#designs a[aria-current]{border-color:currentColor;font-weight:700}`;
document.head.append(css);
}
