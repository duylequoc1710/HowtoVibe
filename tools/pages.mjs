// node tools/pages.mjs  — tạo trang site/<ngôn ngữ>/<địa chỉ>/index.html cho từng mục, từng chủ đề và từng cặp dễ nhầm, từ site/index.html và site/data/. Đừng sửa tay các tệp đó.
// Trang tạo ra đọc được khi tắt script (Google, khung xem trước khi gửi link); có script thì app.js vẽ đè lên.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const file = f => new URL('../' + f, import.meta.url), read = f => readFileSync(file(f), 'utf8');
// Địa chỉ thật của trang, không có / ở cuối, lấy từ thẻ canonical trong site/index.html.
const SITE = read('site/index.html').match(/<link rel="canonical" href="(https:\/\/[^"]+)\/">/)[1];

const OG_ALT = { vi: 'Cái này gọi là gì? Tả bằng lời thường, biết ngay tên đúng.', en: 'What is this called? Describe it in everyday words and get the right name.' };

export function pages() {
  const ui = read('site/app.js').match(/const UI = \{[^]*?\n\};/)[0];
  const { GROUPS, LANGS, terms, slugOf, isTwin, isConcept, buildRequest, ic, esc, UI, setLang } = new Function(read('site/kit.js') + Object.keys(JSON.parse(read('tools/plan.json'))).map(g => read(`site/data/${g}.js`)).join('\n') + ui + ';return {GROUPS,LANGS,terms,slugOf,isTwin,isConcept,buildRequest,ic,esc,UI,setLang:l=>LANG=l}')();
  const all = terms(), byId = Object.fromEntries(all.map(t => [t.id, t])), shell = read('site/index.html'), out = {};
  const swap = (html, pairs) => pairs.reduce((h, [a, b]) => { if (typeof a === 'string' ? !h.includes(a) : !a.test(h)) throw Error(`site/index.html không còn đoạn ${a}`); return h.replace(a, () => b); }, html);

  const pathOf = { term: (l, t) => `/${l}/${t.id}/`, topic: (l, g) => `/${l}/${slugOf(g, l)}/`, pair: (l, [a, b]) => `/${l}/${a.id}-vs-${b.id}/` };
  const pic = t => `<div class="pic" aria-hidden="true"><div class="d d-${t.id}">${t.demo()}</div></div>`;
  const css = list => list.map(t => `.d-${t.id}{${t.css || ''}}${t.frames || ''}`).join('');
  // Ghép phần thân vào site/index.html. view: term, topic hoặc pair; x: mục, chủ đề hoặc cặp mục.
  const page = (l, view, x, { title, heading = title, desc, style, body }) => {
    const at = y => SITE + pathOf[view](y, x), name = pathOf[view](l, x).slice(1) + 'index.html';
    if (out[name]) throw Error(`Trùng địa chỉ ${name}`);
    const head = [
      `<meta name="description" content="${desc}">`,
      `<meta property="og:title" content="${heading}">`, `<meta property="og:description" content="${desc}">`,
      `<meta property="og:type" content="article">`, `<meta property="og:site_name" content="HowtoVibe">`, `<meta property="og:locale" content="${{ vi: 'vi_VN', en: 'en_US' }[l]}">`,
      `<meta property="og:url" content="${at(l)}">`,
      `<meta property="og:image" content="${SITE}/og-${l}.png">`, '<meta property="og:image:width" content="1200">', '<meta property="og:image:height" content="630">',
      `<meta property="og:image:alt" content="${esc(OG_ALT[l])}">`, '<meta name="twitter:card" content="summary_large_image">',
      `<link rel="canonical" href="${at(l)}">`,
      ...LANGS.map(y => `<link rel="alternate" hreflang="${y}" href="${at(y)}">`),
      '<noscript><style>.pg-seek,.pg-tools>button{display:none!important}</style></noscript>',
      `<style>.pg-lang a{padding:0 8px}${style}</style>`,
    ].join('\n');
    out[name] = swap(shell, [
      ['<html lang="vi">', `<html lang="${l}" data-view="${view}">`],
      [/<title>.*<\/title>/, `<title>${title} | HowtoVibe</title>`],
      [/<meta name="claude:search".*\n/, ''],
      [/<meta name="description"[^]*?<link rel="canonical".*/, head],
      ['href="style.css"', 'href="/style.css"'], ['href="demo.css"', 'href="/demo.css"'], ['href="screens.css"', 'href="/screens.css"'],
      ['href="#tat-ca"', 'href="/"'],
      ['id="lang"></div>', `id="lang">${LANGS.map(y => `<a lang="${y}" href="${pathOf[view](y, x)}">${y.toUpperCase()}</a>`).join(' ')}</div>`],
      ['id="intro"', 'id="intro" hidden'], ['<div id="home">', '<div id="home" hidden>'],
      [`<div id="${view}" hidden></div>`, `<div id="${view}">${body}</div>`],
      ['<p id="t-foot"></p>', `<p id="t-foot">${esc(UI[l].foot)}</p>`],
    ]).replace(/<script src="/g, '<script src="/');
    urls.push(pathOf[view](l, x));
  };

  const urls = ['/'], twins = all.flatMap((a, i) => all.slice(i + 1).filter(b => isTwin(a, b)).map(b => [a, b]));
  for (const l of LANGS) {
    setLang(l);
    const u = UI[l], link = (x, inner = esc(x.name)) => `<a href="${pathOf.term(l, x)}">${inner}</a>`;
    const crumb = (href, name) => `<p class="pg-crumb"><a href="${href}">${ic('back', 16)}${esc(name)}</a></p>`;
    const turn = (prev, next) => `<nav class="pg-turn">${prev || '<span></span>'}${next || '<span></span>'}</nav>`;

    for (const [i, g] of GROUPS.entries()) {
      const side = (x, word) => x && `<a href="${pathOf.topic(l, x)}"><small>${word}</small>${esc(x[l].name)}</a>`;
      page(l, 'topic', g, { title: esc(g[l].name), desc: esc(g[l].note),
        style: `.pg-grid .pic{--z:.5}@media(min-width:701px){.pg-grid .pic{--z:1.05}}@media(min-width:1216px){.pg-grid .pic{--z:1.11}}${css(g.terms)}`,
        body: `${crumb('/', u.all)}<h1 tabindex="-1">${esc(g[l].name)}</h1><p class="pg-note">${esc(g[l].note)}</p>
<div class="pg-grid">${g.terms.map(t => `<a class="pg-cell pg-mini" href="${pathOf.term(l, t)}">${pic(t)}<h2>${esc(t.name)}</h2><p>${esc(t[l].title)}</p></a>`).join('\n')}</div>
${turn(side(GROUPS[i - 1], '← ' + u.prevT), side(GROUPS[i + 1], u.nextT + ' →'))}` });
    }

    for (const two of twins) {
      const [a, b] = two, why = [b[l].not[a.id], a[l].not[b.id]], title = esc(`${a.name} ${u.or} ${b.name}?`);
      const rows = [['what', 'def'], ['like', 'like'], [two.some(isConcept) ? 'meet' : 'when', 'when']];
      page(l, 'pair', two, { title, desc: esc(why.join(' ')),
        style: `.pg-heads .pic{--z:1.05}@media(min-width:1081px){.pg-heads .pic{--z:1.5}}@media(min-width:1216px){.pg-heads .pic{--z:1.69}}${css(two)}`,
        body: `${crumb(pathOf.term(l, a), a.name)}<h1 tabindex="-1">${title}</h1>
<div class="pg-why">${why.map(w => `<p>${esc(w)}</p>`).join('')}</div>
<div class="pg-two pg-heads">${two.map(t => `<div>${link(t, `${pic(t)}<h2>${esc(t.name)}</h2><p>${esc(t[l].title)}</p>`)}</div>`).join('')}</div>
${rows.map(([label, k]) => `<section class="pg-vs"><h2>${u[label]}</h2><div class="pg-two">${two.map(t => `<div><b>${esc(t.name)}</b><p>${esc(t[l][k])}</p></div>`).join('')}</div></section>`).join('\n')}` });
    }

    for (const [i, t] of all.entries()) {
      const tr = t[l], g = GROUPS.find(g => g.terms.includes(t)), def = esc(tr.def);
      const part = (name, body) => `<section class="pg-part"><h2>${name}</h2><div>${body}</div></section>`;
      const side = (x, word) => x && link(x, `<small>${word}</small>${esc(x.name)}<span>${esc(x[l].title)}</span>`);
      const near = ([id, why]) => { const p = twins.find(p => p.includes(t) && p.includes(byId[id])); return `<p><b>${link(byId[id])}</b>: ${esc(why)}${p ? ` <a href="${pathOf.pair(l, p)}">${u.side} ${esc(t.name)}</a>` : ''}</p>`; };
      page(l, 'term', t, { title: esc(`${t.name}: ${tr.title}`), desc: def,
        // Cỡ hình trước khi app.js đo lại theo khung.
        style: `@media(min-width:861px){.pg-lead .pic{--z:1.5}}@media(min-width:1081px){.pg-lead .pic{--z:1.87}}@media(min-width:1216px){.pg-lead .pic{--z:2.26}}${css([t])}`,
        body: `<article><div class="pg-lead"><div class="pg-head">${crumb(pathOf.topic(l, g), g[l].name)}<h1 tabindex="-1">${esc(t.name)}</h1><p>${esc(tr.title)}</p></div>
${pic(t)}
<div class="pg-def"><p>${def}</p></div></div>
${['root', 'like', 'when', 'trap'].map(k => part(u[k === 'when' && isConcept(t) ? 'meet' : k], `<p>${esc(tr[k])}</p>`)).join('\n')}
${part(u.near, Object.entries(tr.not).map(near).join(''))}
${part(u.ask, `<output>${esc(buildRequest(t, { act: isConcept(t) ? 'about' : 'fix', picks: tr.knobs.map(() => 0) }))}</output>`)}
${part(u.srcs, `<p class="pg-srcs">${t.src.map(([n, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(n)}</a>`).join('')}</p>`)}
${turn(side(all[i - 1], '← ' + u.prev), side(all[i + 1], u.next + ' →'))}</article>` });
    }
  }
  out['sitemap.xml'] = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(p => `<url><loc>${SITE + p}</loc></url>`).join('\n')}\n</urlset>\n`;
  out['robots.txt'] = `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`;
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const out = pages();
  for (const d of new Set(Object.keys(out).filter(f => f.includes('/')).map(f => f.split('/')[0]))) rmSync(file(`site/${d}`), { recursive: true, force: true });
  for (const [f, html] of Object.entries(out)) { const to = fileURLToPath(file('site/' + f)); mkdirSync(dirname(to), { recursive: true }); writeFileSync(to, html); }
  console.log(`Đã tạo ${Object.keys(out).length} tệp trong site/`);
}
