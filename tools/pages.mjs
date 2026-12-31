// node tools/pages.mjs  — tạo site/<ngôn ngữ>/<id>/index.html cho từng mục, từ site/index.html và site/data/. Đừng sửa tay các tệp đó.
// Trang tạo ra đọc được khi tắt script (Google, khung xem trước khi gửi link); có script thì app.js vẽ đè lên.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const file = f => new URL('../' + f, import.meta.url), read = f => readFileSync(file(f), 'utf8');
// Địa chỉ thật của trang, không có / ở cuối, lấy từ thẻ canonical trong site/index.html.
const SITE = read('site/index.html').match(/<link rel="canonical" href="(https:\/\/[^"]+)\/">/)[1];
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const OG_ALT = { vi: 'Cái này gọi là gì? Tả bằng lời thường, biết ngay tên đúng.', en: 'What is this called? Describe it in everyday words and get the right name.' };

export function pages() {
  const ui = read('site/app.js').match(/const UI = \{[^]*?\n\};/)[0];
  const { GROUPS, LANGS, terms, isConcept, buildRequest, ic, UI, setLang } = new Function(read('site/kit.js') + Object.keys(JSON.parse(read('tools/plan.json'))).map(g => read(`site/data/${g}.js`)).join('\n') + ui + ';return {GROUPS,LANGS,terms,isConcept,buildRequest,ic,UI,setLang:l=>LANG=l}')();
  const all = terms(), byId = Object.fromEntries(all.map(t => [t.id, t])), shell = read('site/index.html'), out = {};
  const path = (l, t) => `/${l}/${t.id}/`;
  const swap = (html, pairs) => pairs.reduce((h, [a, b]) => { if (typeof a === 'string' ? !h.includes(a) : !a.test(h)) throw Error(`site/index.html không còn đoạn ${a}`); return h.replace(a, () => b); }, html);

  for (const l of LANGS) for (const [i, t] of all.entries()) {
    setLang(l);
    const tr = t[l], u = UI[l], g = GROUPS.find(g => g.terms.includes(t)), title = esc(`${t.name}: ${tr.title}`), def = esc(tr.def);
    const part = (name, body) => `<section class="pg-part"><h2>${name}</h2><div>${body}</div></section>`;
    const link = (x, inner = esc(x.name)) => `<a href="${path(l, x)}">${inner}</a>`;
    const turn = (x, word) => x ? link(x, `<small>${word}</small>${esc(x.name)}<span>${esc(x[l].title)}</span>`) : '<span></span>';
    const head = [
      `<meta name="description" content="${def}">`,
      `<meta property="og:title" content="${title}">`, `<meta property="og:description" content="${def}">`,
      `<meta property="og:type" content="article">`, `<meta property="og:site_name" content="HowtoVibe">`, `<meta property="og:locale" content="${{ vi: 'vi_VN', en: 'en_US' }[l]}">`,
      `<meta property="og:url" content="${SITE + path(l, t)}">`,
      `<meta property="og:image" content="${SITE}/og-${l}.png">`, '<meta property="og:image:width" content="1200">', '<meta property="og:image:height" content="630">',
      `<meta property="og:image:alt" content="${esc(OG_ALT[l])}">`, '<meta name="twitter:card" content="summary_large_image">',
      `<link rel="canonical" href="${SITE + path(l, t)}">`,
      ...LANGS.map(x => `<link rel="alternate" hreflang="${x}" href="${SITE + path(x, t)}">`),
      '<noscript><style>.pg-seek,.pg-tools>button{display:none!important}</style></noscript>',
      // Cỡ hình trước khi app.js đo lại theo khung.
      `<style>.pg-lang a{padding:0 8px}@media(min-width:861px){.pg-lead .pic{--z:1.5}}@media(min-width:1081px){.pg-lead .pic{--z:1.87}}@media(min-width:1216px){.pg-lead .pic{--z:2.26}}.d-${t.id}{${t.css || ''}}${t.frames || ''}</style>`,
    ].join('\n');
    const body = `<article><div class="pg-lead"><div class="pg-head"><p class="pg-crumb"><a href="/#${g.id}">${ic('back', 16)}${esc(g[l].name)}</a></p><h1 tabindex="-1">${esc(t.name)}</h1><p>${esc(tr.title)}</p></div>
<div class="pic" aria-hidden="true"><div class="d d-${t.id}">${t.demo()}</div></div>
<div class="pg-def"><p>${def}</p></div></div>
${['root', 'like', 'when', 'trap'].map(k => part(u[k === 'when' && isConcept(t) ? 'meet' : k], `<p>${esc(tr[k])}</p>`)).join('\n')}
${part(u.near, Object.entries(tr.not).map(([id, why]) => `<p><b>${link(byId[id])}</b>: ${esc(why)}</p>`).join(''))}
${part(u.ask, `<output>${esc(buildRequest(t, { act: isConcept(t) ? 'about' : 'fix', picks: tr.knobs.map(() => 0) }))}</output>`)}
${part(u.srcs, `<p class="pg-srcs">${t.src.map(([n, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(n)}</a>`).join('')}</p>`)}
<nav class="pg-turn">${turn(all[i - 1], '← ' + u.prev)}${turn(all[i + 1], u.next + ' →')}</nav></article>`;
    out[`${l}/${t.id}/index.html`] = swap(shell, [
      ['<html lang="vi">', `<html lang="${l}" data-view="term">`],
      [/<title>.*<\/title>/, `<title>${title} | HowtoVibe</title>`],
      [/<meta name="claude:search".*\n/, ''],
      [/<meta name="description"[^]*?<link rel="canonical".*/, head],
      ['href="style.css"', 'href="/style.css"'], ['href="demo.css"', 'href="/demo.css"'],
      ['href="#tat-ca"', 'href="/"'],
      ['id="lang"></div>', `id="lang">${LANGS.map(x => `<a lang="${x}" href="${path(x, t)}">${x.toUpperCase()}</a>`).join(' ')}</div>`],
      ['id="intro"', 'id="intro" hidden'], ['<div id="home">', '<div id="home" hidden>'],
      ['<div id="term" hidden></div>', `<div id="term">${body}</div>`],
      ['<p id="t-foot"></p>', `<p id="t-foot">${esc(u.foot)}</p>`],
    ]).replace(/<script src="/g, '<script src="/');
  }
  out['sitemap.xml'] = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['/', ...LANGS.flatMap(l => all.map(t => path(l, t)))].map(p => `<url><loc>${SITE + p}</loc></url>`).join('\n')}\n</urlset>\n`;
  out['robots.txt'] = `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`;
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const out = pages();
  for (const d of new Set(Object.keys(out).filter(f => f.includes('/')).map(f => f.split('/')[0]))) rmSync(file(`site/${d}`), { recursive: true, force: true });
  for (const [f, html] of Object.entries(out)) { const to = fileURLToPath(file('site/' + f)); mkdirSync(dirname(to), { recursive: true }); writeFileSync(to, html); }
  console.log(`Đã tạo ${Object.keys(out).length} tệp trong site/`);
}
