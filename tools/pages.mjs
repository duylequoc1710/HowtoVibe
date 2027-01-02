// node tools/pages.mjs  — tạo trang chủ site/<ngôn ngữ>/index.html, trang 404.html và trang site/<ngôn ngữ>/<địa chỉ>/index.html cho từng mục, từng chủ đề, từng cặp dễ nhầm, từ site/index.html, site/data/, site/signs.js và site/start.js. Đừng sửa tay các tệp đó.
// Trang tạo ra đọc được khi tắt script (Google, khung xem trước khi gửi link); có script thì app.js vẽ đè lên.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const file = f => new URL('../' + f, import.meta.url), read = f => readFileSync(file(f), 'utf8');
// Địa chỉ thật của trang, không có / ở cuối, lấy từ thẻ canonical trong site/index.html.
const SITE = read('site/index.html').match(/<link rel="canonical" href="(https:\/\/[^"]+)\/vi\/">/)[1];

const OG_ALT = { vi: 'Cái này gọi là gì? Tả bằng lời thường, biết ngay tên đúng.', en: 'What is this called? Describe it in everyday words and get the right name.' };
const HOME = {
  vi: { heading: 'HowtoVibe: Cái này gọi là gì?', desc: 'Từ điển trực quan về giao diện, web và ứng dụng cho người không lập trình. Tả bằng lời thường, biết ngay tên đúng.' },
  en: { heading: 'HowtoVibe: What is this called?', desc: 'A free visual dictionary of UI, web and app terms for people who do not code. Describe it in everyday words and get the right name.' },
};

export function pages() {
  const app = read('site/app.js'), ui = app.match(/const UI = \{[^]*?\n\};/)[0];
  // Trang chủ và trang triệu chứng dùng lại đúng đoạn vẽ trong app.js; ở đây chỉ cấp những thứ đoạn đó cần.
  const home = `const {homeHtml,startHtml,signHtml,signsHtml,COVER}=(()=>{const all=terms(), byId=Object.fromEntries(all.map(t=>[t.id,t])), u=k=>UI[LANG][k];
    const pic=t=>'<div class="pic" aria-hidden="true"><div class="d d-'+t.id+'">'+t.demo()+'</div></div>';
    const addr=id=>{ if(!id) return '/'+LANG+'/'; const g=GROUPS.find(g=>g.id===id), s=[START,...SIGNS].find(s=>s.id===id); return byId[id]||g||s||id===SIGNS_PAGE ? '/'+LANG+'/'+(g?slugOf(g,LANG):s?signSlug(s,LANG):byId[id]?id:SIGNS_SLUG[LANG])+'/' : '/#'+id; };` + app.match(/\/\* dùng chung \*\/([^]*?)\/\* hết dùng chung \*\//)[1] + 'return {homeHtml,startHtml,signHtml,signsHtml,COVER}})();';
  const { homeHtml, startHtml, signHtml, signsHtml, START, SIGNS, SIGNS_SLUG, signSlug, COVER, GROUPS, LANGS, terms, slugOf, isTwin, isConcept, buildRequest, firstPicks, related, ic, esc, UI, setLang } = new Function(read('site/kit.js') + Object.keys(JSON.parse(read('tools/plan.json'))).map(g => read(`site/data/${g}.js`)).join('\n') + read('site/signs.js') + read('site/start.js') + read('site/screens.js') + ui + home + ';return {homeHtml,startHtml,signHtml,signsHtml,START,SIGNS,SIGNS_SLUG,signSlug,COVER,GROUPS,LANGS,terms,slugOf,isTwin,isConcept,buildRequest,firstPicks,related,ic,esc,UI,setLang:l=>LANG=l}')();
  const all = terms(), byId = Object.fromEntries(all.map(t => [t.id, t])), shell = read('site/index.html'), out = {};
  const swap = (html, pairs) => pairs.reduce((h, [a, b]) => { if (typeof a === 'string' ? !h.includes(a) : !a.test(h)) throw Error(`site/index.html không còn đoạn ${a}`); return h.replace(a, () => b); }, html);

  const pathOf = { home: l => `/${l}/`, term: (l, t) => `/${l}/${t.id}/`, topic: (l, g) => `/${l}/${slugOf(g, l)}/`, begin: l => `/${l}/${signSlug(START, l)}/`, signs: l => `/${l}/${SIGNS_SLUG[l]}/`, sign: (l, s) => `/${l}/${signSlug(s, l)}/`, pair: (l, [a, b]) => `/${l}/${a.id}-vs-${b.id}/` };
  const pic = t => `<div class="pic" aria-hidden="true"><div class="d d-${t.id}">${t.demo()}</div></div>`;
  const css = list => list.map(t => `.d-${t.id}{${t.css || ''}}${t.frames || ''}`).join('');
  // Ghép phần thân vào site/index.html. view: home, term, topic, begin, signs, sign hoặc pair; x: mục, chủ đề hoặc cặp mục.
  const page = (l, view, x, { title, heading = title, desc, style, body }) => {
    const at = y => SITE + pathOf[view](y, x), name = pathOf[view](l, x).slice(1) + 'index.html';
    if (out[name]) throw Error(`Trùng địa chỉ ${name}`);
    const head = [
      `<meta name="description" content="${desc}">`,
      `<meta property="og:title" content="${heading}">`, `<meta property="og:description" content="${desc}">`,
      `<meta property="og:type" content="${view === 'home' ? 'website' : 'article'}">`, `<meta property="og:site_name" content="HowtoVibe">`, `<meta property="og:locale" content="${{ vi: 'vi_VN', en: 'en_US' }[l]}">`,
      `<meta property="og:url" content="${at(l)}">`,
      `<meta property="og:image" content="${SITE}/og-${l}.png">`, '<meta property="og:image:width" content="1200">', '<meta property="og:image:height" content="630">',
      `<meta property="og:image:alt" content="${esc(OG_ALT[l])}">`, '<meta name="twitter:card" content="summary_large_image">',
      `<link rel="canonical" href="${at(l)}">`,
      ...LANGS.map(y => `<link rel="alternate" hreflang="${y}" href="${at(y)}">`),
      `<style>.pg-lang a{padding:0 8px}${style}</style>`,
    ].join('\n');
    out[name] = swap(shell, [
      ['<html lang="vi">', `<html lang="${l}" data-view="${view}">`],
      [`<title>${UI.vi.title} | HowtoVibe</title>`, `<title>${title} | HowtoVibe</title>`],
      [/<meta name="claude:search".*\n/, ''],
      [/<meta name="description"[^]*?<link rel="canonical".*/, head],
      ['href="style.css"', 'href="/style.css"'], ['href="demo.css"', 'href="/demo.css"'], ['href="screens.css"', 'href="/screens.css"'],
      ['href="#tat-ca"', `href="/${l}/"`], [/<noscript><p class="pg-none">.*\n/, ''],
      ['id="lang"></div>', `id="lang">${LANGS.map(y => `<a lang="${y}" href="${pathOf[view](y, x)}">${y.toUpperCase()}</a>`).join(' ')}</div>`],
      ...view === 'home' ? [['id="t-h1">', `id="t-h1">${UI[l].h1}`], ['id="t-sub">', `id="t-sub">${esc(UI[l].sub)}`], ['<div id="home">', `<div id="home">${body}`]]
        : [['id="intro"', 'id="intro" hidden'], ['<div id="home">', '<div id="home" hidden>'], [`<div id="${view}" hidden></div>`, `<div id="${view}">${body}</div>`]],
      ['<input id="q"', `<input id="q" placeholder="${esc(UI[l].seek)}" aria-label="${esc(UI[l].seek)}"`],
      ['<p id="t-foot"></p>', `<p id="t-foot">${esc(UI[l].foot)}</p>`],
    ]).replace(/<script src="/g, '<script src="/');
    urls.push(pathOf[view](l, x));
  };

  const urls = [], twins = all.flatMap((a, i) => all.slice(i + 1).filter(b => isTwin(a, b)).map(b => [a, b]));
  for (const l of LANGS) {
    setLang(l);
    const u = UI[l], link = (x, inner = esc(x.name)) => `<a href="${pathOf.term(l, x)}">${inner}</a>`;
    const crumb = (href, name) => `<p class="pg-crumb"><a href="${href}">${ic('back', 16)}${esc(name)}</a></p>`;
    const turn = (prev, next) => `<nav class="pg-turn">${prev || '<span></span>'}${next || '<span></span>'}</nav>`;

    const inHome = homeHtml();
    page(l, 'home', null, { title: esc(u.title), heading: esc(HOME[l].heading), desc: esc(HOME[l].desc), body: inHome,
      // Cỡ hình trước khi app.js đo lại theo khung.
      style: `#home .pic{--z:.5}#live .pic{--z:1.04}#home .pg-peel .sx{--z:.108}@media(min-width:701px){#home .pic{--z:.7}#live .pic{--z:1}#home .pg-peel .sx{--z:.2}}@media(min-width:1081px){#home .pic{--z:.77}#live .pic{--z:1.1}}@media(min-width:1216px){#home .pic{--z:.82}#live .pic{--z:1.16}}${css(all.filter(t => inHome.includes(`"d d-${t.id}"`)))}` });

    for (const [i, g] of GROUPS.entries()) {
      const side = (x, word) => x && `<a href="${pathOf.topic(l, x)}"><small>${word}</small>${esc(x[l].name)}</a>`;
      page(l, 'topic', g, { title: esc(g[l].name), desc: esc(g[l].note),
        style: `.pg-grid .pic{--z:.5}@media(min-width:701px){.pg-grid .pic{--z:1.05}}@media(min-width:1216px){.pg-grid .pic{--z:1.11}}${css(g.terms)}`,
        body: `${crumb(pathOf.home(l), u.all)}<h1 tabindex="-1">${esc(g[l].name)}</h1><p class="pg-note">${esc(g[l].note)}</p>
<div class="pg-grid">${g.terms.map(t => `<a class="pg-cell pg-mini" href="${pathOf.term(l, t)}">${pic(t)}<h2>${esc(t.name)}</h2><p>${esc(t[l].title)}</p></a>`).join('\n')}</div>
${turn(side(GROUPS[i - 1], '← ' + u.prevT), side(GROUPS[i + 1], u.nextT + ' →'))}` });
    }

    page(l, 'begin', null, { title: esc(`${START.name} ${START[l].lead}`), desc: esc(START[l].def), body: startHtml(),
      style: `#begin .pic{--z:.35}@media(min-width:701px){#begin .pic{--z:.41}}${css(START.path.flat().map(id => byId[id]))}` });
    page(l, 'signs', null, { title: esc(u.signs), desc: esc(u.signsNote), style: '', body: signsHtml() });
    for (const s of SIGNS) page(l, 'sign', s, { title: esc(s.name), desc: esc(s[l].def), body: signHtml(s),
      style: `#sign .pic{--z:.35}@media(min-width:701px){#sign .pic{--z:.41}}${css(all.filter(t => s[l].why[t.id]))}` });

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
${part(u.ask, `<output>${esc(buildRequest(t, { picks: firstPicks(t) }))}</output>`)}
${related(t).length ? part(u.rel, `<p class="pg-names">${related(t).map(x => `<a href="${x.demo ? pathOf.term(l, x) : pathOf.sign(l, x)}">${esc(x.name)}</a>`).join('')}</p>`) + '\n' : ''}${part(u.srcs, `<p class="pg-srcs">${t.src.map(([n, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(n)}</a>`).join('')}</p>`)}
${turn(side(all[i - 1], '← ' + u.prev), side(all[i + 1], u.next + ' →'))}</article>` });
    }
  }
  // Trang 404: không biết người xem cần tiếng nào thì hiện cả hai, biết thì chỉ hiện tiếng đó. Không tải từ điển, nên mở nhanh.
  const LOST = {
    vi: ['Không có trang nào ở đây', 'Địa chỉ này có thể bị gõ sai, hoặc bị thiếu chữ khi sao chép. Từ điển vẫn còn đủ ở trang chủ.', 'Về trang chủ', 'Thứ bạn đang thấy cũng có tên:'],
    en: ['There is no page here', 'The address may be mistyped, or cut short when it was copied. The whole dictionary is still on the home page.', 'Go to the home page', 'What you are looking at has a name too:'],
  };
  out['404.html'] = swap(shell, [
    [/<title>.*<\/title>/, '<title>404 | HowtoVibe</title>'],
    [/<meta name="claude:search"[^]*?<link rel="canonical".*/, '<meta name="robots" content="noindex">'],
    ['href="style.css"', 'href="/style.css"'], [/<link rel="stylesheet" href="demo.css">\n<link rel="stylesheet" href="screens.css">\n/, ''],
    ['</head>', `<script>{ let l = location.pathname.split('/')[1]; try { if (!/^(${LANGS.join('|')})$/.test(l)) l = localStorage.getItem('lang'); } catch {} if (l) document.documentElement.lang = l; if (l) document.documentElement.dataset.lost = l; }</script>
<style>${LANGS.map(l => `[data-lost=${l}] .pg-hero:not([lang=${l}])`).join()}{display:none}.pg-hero .pg-key{display:inline-flex;align-items:center;margin-top:32px}.pg-hero p a:not(.pg-key){color:var(--ink);text-decoration:underline;text-underline-offset:5px}</style>
</head>`],
    ['href="#tat-ca"', 'href="/"'],
    [/<div class="pg-tools">.*(?=<\/header>)/, ''],
    [/<div class="pg-hero" id="intro">[^]*?<\/main>/, `<main>\n${LANGS.map(l => `<div class="pg-hero" lang="${l}"><h1>${LOST[l][0]}</h1><p>${LOST[l][1]}</p><a class="pg-key" href="${pathOf.home(l)}">${LOST[l][2]}</a><p>${LOST[l][3]} <a href="${pathOf.term(l, byId['error-page'])}">${byId['error-page'].name}</a></p></div>`).join('\n')}\n</main>`],
    ['<p id="t-foot"></p>', ''],
    [/<script src="kit.js">[^]*<script src="app.js"><\/script>\n/, ''],
  ]);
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
