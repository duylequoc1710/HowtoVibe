{
const UI = {
  vi: {
    h1: 'Cái này gọi là gì?', sub: 'Tả bằng lời thường ngày. Bạn sẽ có tên đúng, hình minh hoạ, bản chất phía sau, và câu để nhờ AI làm.',
    seek: 'Tả thứ bạn đang thấy', tries: ['bảng hiện lên che hết màn hình', 'nút bị mờ không bấm được', 'ô xám nhấp nháy khi đang tải', 'sửa rồi mà vẫn thấy bản cũ'],
    lens: 'Mọi màn hình đều xếp từ sáu lớp', lensNote: 'Bóc cùng một màn hình ra từng lớp. Biết thứ mình muốn sửa nằm ở lớp nào là đã nói trúng một nửa.',
    root: 'Bản chất', like: 'Giống như', when: 'Dùng khi', meet: 'Thường gặp khi', trap: 'Lỗi hay gặp', near: 'Dễ nhầm với', srcs: 'Đối chiếu với nguồn gốc',
    ask: 'Nói với AI thế nào', fix: 'Sửa cái đang có', add: 'Thêm mới', where: 'Ở màn hình nào?', whereEg: 'Danh sách đơn hàng', now: 'Hiện đang thế nào?', nowEg: 'Tả điều bạn đang thấy',
    copy: 'Sao chép', copied: 'Đã sao chép', manual: 'Đã bôi đen, nhấn Ctrl C hoặc ⌘C',
    none: 'Chưa có mục nào khớp. Thử tả hình dáng, vị trí hoặc điều xảy ra khi bấm, ví dụ “trượt từ dưới lên”.', found: 'Kết quả', still: 'Dừng hình động', play: 'Chạy hình động', all: 'Tất cả',
    foot: 'Miễn phí cho mọi người. Mỗi mục đều dẫn nguồn để bạn tự đối chiếu.',
  },
  en: {
    h1: 'What is this called?', sub: 'Describe it in everyday words. You get the right name, a moving picture, what is really going on, and a sentence to give your AI.',
    seek: 'Describe what you see', tries: ['box covering the whole screen', 'greyed out button', 'grey blocks while loading', 'still seeing the old version'],
    lens: 'Every screen is built from six layers', lensNote: 'The same screen, taken apart. Knowing which layer your problem lives in is half of explaining it.',
    root: 'What is really going on', like: 'It is like', when: 'Use it when', meet: 'You run into it when', trap: 'Common mistake', near: 'Easily confused with', srcs: 'Check the original sources',
    ask: 'How to ask your AI', fix: 'Fix what is there', add: 'Add a new one', where: 'On which screen?', whereEg: 'Order list', now: 'What happens now?', nowEg: 'Describe what you see',
    copy: 'Copy', copied: 'Copied', manual: 'Selected, press Ctrl C or ⌘C',
    none: 'No match yet. Try its shape, its position, or what happens when you click, such as “slides up from the bottom”.', found: 'Results', still: 'Stop motion', play: 'Play motion', all: 'All',
    foot: 'Free for everyone. Every entry links to its sources so you can check it yourself.',
  },
};
const LAYERS = [
  { vi: ['Bố cục', 'Khung xương: chia vùng, chia cột, chừa khoảng cách. Chưa có màu, chưa có chữ. Lệch, chật, vỡ hàng là chuyện của lớp này.'], en: ['Layout', 'The skeleton: areas, columns and spacing. No color, no words yet. Crooked, cramped or broken rows belong to this layer.'],
    spots: [['.top', 'sticky'], ['.side', 'container'], ['.body', 'padding'], ['.tbl', 'grid'], ['.r2', 'gap'], ['.title', 'alignment']] },
  { vi: ['Vẻ ngoài', 'Chữ, màu, bo góc, đổ bóng. Lớp này quyết định mắt nhìn vào đâu trước và trang trông có đáng tin không.'], en: ['Look', 'Type, color, corners, shadows. This layer decides where the eye goes first and whether the page feels trustworthy.'],
    spots: [['.title', 'type-scale'], ['.main', 'accent-color'], ['.crumbs', 'contrast'], ['.tbl', 'border-radius'], ['.r2 .who', 'font-weight'], ['.bellwrap', 'icon']] },
  { vi: ['Thành phần', 'Những món lắp sẵn mà ứng dụng nào cũng dùng. Mỗi món có tên riêng, và đây là chỗ hay bị gọi nhầm nhất.'], en: ['Components', 'Ready-made parts that every app uses. Each one has its own name, and this is where names get mixed up most.'],
    spots: [['.top', 'navbar'], ['.side', 'side-nav'], ['.crumbs', 'breadcrumb'], ['.main', 'button'], ['.tabs', 'tabs'], ['.tbl', 'table'], ['.r1 .chk', 'checkbox'], ['.r1 .pill', 'badge'], ['.pgs', 'pagination']] },
  { vi: ['Trạng thái', 'Cùng một món nhưng trông khác theo tình huống: đang rê chuột, đang tải, bị khoá. Bản thiết kế hay quên lớp này.'], en: ['States', 'The same part looks different depending on the moment: hovered, loading, locked. Designs often forget this layer.'],
    spots: [['.fld', 'focus'], ['.r1', 'selected'], ['.r2', 'hover'], ['.r4', 'skeleton'], ['.export', 'disabled']] },
  { vi: ['Chuyển động', 'Cách mọi thứ đi từ trạng thái này sang trạng thái khác. Làm đúng thì không ai để ý, làm sai thì thấy giật.'], en: ['Motion', 'How things travel from one state to another. Done right, nobody notices. Done wrong, it feels jumpy.'],
    spots: [['.r2', 'stagger'], ['.toast', 'slide'], ['.main', 'transition']] },
  { vi: ['Dữ liệu', 'Thứ bạn không nhìn thấy: dữ liệu ở đâu ra, ai được xem, lưu ở đâu. Giao diện đúng mà số sai thì tìm ở lớp này.'], en: ['Data', 'What you cannot see: where data comes from, who may view it, where it is stored. If the page looks right but the numbers are wrong, look here.'],
    spots: [['.tbl', 'api'], ['.r2', 'database'], ['.me', 'authentication'], ['.fld', 'debounce'], ['.bellwrap', 'realtime'], ['.r4 .cash', 'cache']] },
];
const $ = id => document.getElementById(id);
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const all = terms();
const byId = Object.fromEntries(all.map(t => [t.id, t]));
const groupOf = Object.fromEntries(GROUPS.flatMap(g => g.terms.map(t => [t.id, g])));
let state = { id: '', act: 'fix', picks: [], where: '', now: '', q: '' }, layer = 2, homeY = 0, touring = true, spot = 0;
const u = key => UI[LANG][key];

document.head.append(Object.assign(document.createElement('style'), { textContent: all.map(t => (t.css ? `.d-${t.id}{${t.css}}` : '') + (t.frames || '')).join('\n') }));
const fit = new ResizeObserver(list => { for (const e of list) { const w = e.contentRect.width; e.target.style.setProperty('--z', e.target.classList.contains('fit') ? Math.min(w / (w <= 600 ? 380 : 760), 1.35) : w / 320); } });
const refit = () => document.querySelectorAll('.pic,.fit').forEach(e => fit.observe(e));

const pic = t => `<div class="pic" aria-hidden="true"><div class="d d-${t.id}">${t.demo()}</div></div>`;
const cell = t => `<a class="pg-cell" href="#${t.id}">${pic(t)}<h3>${t.name}</h3><p>${t[LANG].title}</p></a>`;

function screen() {
  const people = ['Minh Anh', 'Quốc Bảo', 'Thu Hà', 'Gia Huy'], status = [_('Mới', 'New'), _('Đang giao', 'In transit'), _('Đã giao', 'Delivered'), _('Mới', 'New')], cash = ['450.000', '1.280.000', '90.000', '675.000'];
  return `<div class="d scr" id="scr"><div class="top"><span class="brand">${_('Cửa hàng', 'My shop')}</span><div class="fld">${ic('search')}<span class="mute">${_('Tìm đơn hàng', 'Search orders')}</span></div><span class="push bellwrap">${ic('bell', 18)}<i class="dot">3</i></span><i class="av me" style="width:28px;height:28px">D</i></div>
  <div class="side"><div class="item hot">${ic('box')}${_('Đơn hàng', 'Orders')}</div><div class="item">${ic('user')}${_('Khách', 'Customers')}</div><div class="item">${ic('chart')}${_('Báo cáo', 'Reports')}</div><div class="item">${ic('gear')}${_('Cài đặt', 'Settings')}</div></div>
  <div class="body"><span class="crumbs mute" style="align-self:start">${_('Cửa hàng / Đơn hàng', 'My shop / Orders')}</span><div class="row"><span class="title">${_('Đơn hàng', 'Orders')}</span><span class="btn off push export">${_('Xuất file', 'Export')}</span><span class="btn main">${ic('plus', 12)}${_('Tạo đơn', 'New order')}</span></div>
  <div class="tabs"><span>${_('Tất cả', 'All')}</span><span>${_('Mới', 'New')}</span><span>${_('Đã giao', 'Delivered')}</span></div>
  <div class="tbl">${people.map((p, n) => `<div class="tr r${n + 1} ${n === 1 ? 'hover' : ''}">${n === 3 ? `<i class="ln bones t-pulse" style="width:100%;height:12px;grid-column:1/-1"></i>` : ''}<i class="chk real ${n ? '' : 'on'}">${n ? '' : ic('check', 10)}</i><i class="av real">${p[0]}</i><span class="who real">${p}</span><span class="real"><span class="pill">${status[n]}</span></span><span class="cash real">${cash[n]}</span><span class="real">${ic('more')}</span></div>`).join('')}</div>
  <div class="pgs"><span>1</span><span>2</span><span>3</span></div></div><div class="toast">${ic('check')}${_('Đã lưu đơn', 'Order saved')}</div></div>`;
}

function renderHome() {
  $('home').innerHTML = `<div class="tries">${u('tries').map(e => `<button>${e}</button>`).join('')}</div>
  <section class="lens"><header><h2>${u('lens')}</h2><p>${u('lensNote')}</p></header>
  <div class="layers" id="layers">${LAYERS.map((l, n) => `<button data-n="${n}">${l[LANG][0]}</button>`).join('')}</div>
  <p class="pg-soft" id="layer-note"></p><div class="glass"><div class="fit" id="fit" aria-hidden="true">${screen()}</div></div><div class="names" id="names"></div></section>`
    + GROUPS.map(g => `<section class="group" id="${g.id}"><header><h2>${g[LANG].name}</h2><p>${g[LANG].note}</p></header><div class="grid">${g.terms.map(cell).join('')}</div></section>`).join('');
  setLayer(layer);
  document.querySelectorAll('.group').forEach(s => spy.observe(s));
}
const spots = () => LAYERS[layer].spots.filter(([sel, id]) => byId[id] && $('scr')?.querySelector(sel)?.offsetWidth);
function setLayer(n) {
  layer = n; spot = 0;
  $('scr').className = `d scr l${n}`;
  $('layers').querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', i === n));
  $('layer-note').textContent = LAYERS[n][LANG][1];
  $('names').innerHTML = spots().map(([, id]) => `<a href="#${id}">${byId[id].name}</a>`).join('');
  point(0);
}
function point(n) {
  const list = spots(); if (!list.length) return;
  spot = n % list.length;
  $('scr').querySelectorAll('.sel').forEach(e => e.classList.remove('sel', 'low', 'in'));
  const [sel, id] = list[spot], e = $('scr').querySelector(sel);
  e.dataset.n = byId[id].name; e.classList.add('sel');
  if (e.matches('.top,.side,.body')) e.classList.add('in'); else if (e.offsetTop < 34 && !e.closest('.body')) e.classList.add('low');
  [...$('names').children].forEach((a, i) => a.classList.toggle('on', i === spot));
}
const spotAt = target => { let best = -1, depth = -1; spots().forEach(([sel], i) => { const e = $('scr').querySelector(sel); if (e.contains(target)) { let d = 0; for (let p = e; p; p = p.parentElement) d++; if (d > depth) [best, depth] = [i, d]; } }); return best; };
$('home').addEventListener('pointerover', e => {
  const n = e.target.closest('#scr') ? spotAt(e.target) : e.target.closest('#names a') ? [...$('names').children].indexOf(e.target.closest('a')) : -1;
  touring = !e.target.closest('.lens'); if (n >= 0) point(n);
});
$('home').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b?.dataset.n) { touring = false; setLayer(+b.dataset.n); }
  else if (b) { $('q').value = b.textContent; seek(); $('q').focus(); }
  else if (e.target.closest('#scr')) { const n = spotAt(e.target); if (n >= 0) location.hash = spots()[n][1]; }
});
setInterval(() => { if (touring && !calm.matches && !root.classList.contains('still') && !$('home').hidden && $('scr')) point(spot + 1); }, 2200);

const spy = new IntersectionObserver(list => { for (const e of list) if (e.isIntersecting) mark(e.target.id); }, { rootMargin: '-30% 0px -65%' });
const mark = id => document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.hash === '#' + id));

const show = view => { for (const v of ['home', 'results', 'term']) $(v).hidden = v !== view; $('intro').hidden = view === 'term'; refit(); };
function seek() {
  state.q = $('q').value;
  if (!state.q.trim()) return byId[location.hash.slice(1)] ? show('term') : show('home');
  const list = find(state.q).slice(0, 12);
  $('results').innerHTML = list.length ? `<div class="grid" aria-label="${u('found')}">${list.map(cell).join('')}</div>` : `<p class="none">${u('none')}</p>`;
  show('results'); mark('');
}
$('q').addEventListener('input', seek);
$('q').addEventListener('keydown', e => { if (e.key === 'Enter') $('results').querySelector('a')?.click(); });
addEventListener('keydown', e => { if (e.key === '/' && !e.target.closest('input')) { e.preventDefault(); $('q').focus(); } });

function renderTerm() {
  const t = byId[state.id], g = groupOf[t.id], tr = t[LANG], i = all.indexOf(t), prev = all[i - 1], next = all[i + 1];
  $('term').innerHTML = `<article class="term"><p class="crumb"><a href="#${g.id}">${g[LANG].name}</a></p><h1>${t.name}</h1><p>${tr.title}</p>
  <div class="duo"><div>${pic(t)}<p class="lead">${tr.def}</p>
  <dl class="facts">${['root', 'like', 'when', 'trap'].map(k => `<div><dt>${u(k === 'when' && isConcept(t) ? 'meet' : k)}</dt><dd>${tr[k]}</dd></div>`).join('')}</dl>
  <section class="near"><h2>${u('near')}</h2><ul>${Object.entries(tr.not).filter(([id]) => byId[id]).map(([id, why]) => `<li><a href="#${id}">${pic(byId[id])}</a><div><a href="#${id}"><b>${byId[id].name}</b></a><p>${why}</p></div></li>`).join('')}</ul></section>
  <section class="srcs"><h2>${u('srcs')}</h2>${t.src.map(([n, url]) => `<a href="${url}" target="_blank" rel="noopener">${n}</a>`).join('')}</section></div>
  <aside class="pg-ask"><h2>${u('ask')}</h2><div class="acts" ${isConcept(t) ? 'hidden' : ''}><button data-act="fix">${u('fix')}</button><button data-act="add">${u('add')}</button></div>
  <div><label for="where">${u('where')}</label><input id="where" placeholder="${u('whereEg')}"></div><div id="now-row"><label for="now">${u('now')}</label><input id="now" placeholder="${u('nowEg')}"></div>
  ${tr.knobs.map(([label, options], k) => `<fieldset><legend>${label}</legend><div class="pg-opts">${options.map((o, n) => `<button data-k="${k}" data-n="${n}">${o}</button>`).join('')}</div></fieldset>`).join('')}
  <output id="out"></output><button class="copy" id="copy"></button></aside></div>
  <div class="turn">${prev ? `<a href="#${prev.id}">← ${prev.name}</a>` : '<span></span>'}${next ? `<a href="#${next.id}">${next.name} →</a>` : ''}</div></article>`;
  $('where').value = state.where; $('now').value = state.now;
  sync();
}
const act = () => isConcept(byId[state.id]) ? 'about' : state.act;
const request = () => buildRequest(byId[state.id], { ...state, act: act(), now: act() === 'add' ? '' : state.now });
function sync() {
  document.querySelectorAll('.pg-opts button').forEach(b => b.setAttribute('aria-pressed', state.picks[b.dataset.k] === +b.dataset.n));
  document.querySelectorAll('.acts button').forEach(b => b.setAttribute('aria-pressed', b.dataset.act === state.act));
  $('now-row').hidden = act() === 'add';
  $('out').textContent = request(); $('copy').textContent = u('copy');
}
$('term').addEventListener('input', e => { state[e.target.id] = e.target.value; sync(); });
$('term').addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.k) { state.picks[b.dataset.k] = state.picks[b.dataset.k] === +b.dataset.n ? null : +b.dataset.n; sync(); }
  if (b.dataset.act) { state.act = b.dataset.act; sync(); }
  if (b.id === 'copy') {
    try { await navigator.clipboard.writeText(request()); b.textContent = u('copied'); }
    catch { getSelection().selectAllChildren($('out')); b.textContent = u('manual'); }
  }
});

function route() {
  const id = location.hash.slice(1), wasHome = !$('home').hidden;
  if (byId[id]) {
    if (wasHome) homeY = scrollY;
    if (id !== state.id) state = { ...state, id, picks: byId[id][LANG].knobs.map(() => 0), now: '' };
    state.q = $('q').value = '';
    renderTerm(); show('term'); mark(groupOf[id].id); scrollTo(0, 0);
    document.title = `${byId[id].name}: ${byId[id][LANG].title} | HowtoVibe`;
    return;
  }
  state.q = $('q').value = ''; show('home'); document.title = 'HowtoVibe';
  const section = GROUPS.some(g => g.id === id) && $(id);
  if (section) { section.scrollIntoView(); setTimeout(() => section.scrollIntoView(), 120); } else scrollTo(0, id ? 0 : homeY);
}
addEventListener('hashchange', route);

function setLang(l) {
  LANG = l; root.lang = l;
  try { localStorage.setItem('lang', l); } catch {}
  $('t-h1').textContent = u('h1'); $('t-sub').textContent = u('sub'); $('t-foot').textContent = u('foot');
  $('q').placeholder = u('seek'); $('q').setAttribute('aria-label', u('seek')); $('q-label').innerHTML = ic('search', 20);
  $('still').textContent = u(root.classList.contains('still') ? 'play' : 'still');
  $('lang').innerHTML = LANGS.map(x => `<button lang="${x}" aria-pressed="${x === l}">${x.toUpperCase()}</button>`).join('');
  $('nav').innerHTML = GROUPS.map(g => `<a href="#${g.id}">${g[l].name}<span>${g.terms.length}</span></a>`).join('');
  renderHome();
  if (byId[state.id]) renderTerm();
  refit();
}
$('lang').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { setLang(b.lang); if (state.q) seek(); } });
$('still').addEventListener('click', () => $('still').textContent = u(root.classList.toggle('still') ? 'play' : 'still'));

function start(saved) {
  let lang = 'vi'; try { lang = localStorage.getItem('lang') || lang; } catch {}
  if (byId[saved?.id]) state = { ...state, ...saved };
  setLang(LANGS.includes(lang) ? lang : 'vi');
  const q = saved?.q; route(); if (q) { $('q').value = q; seek(); }
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => state);
hot?.ready ? hot.ready(start) : start(hot?.data);
}
