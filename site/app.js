{
const UI = {
  vi: {
    title: 'Từ điển trực quan về giao diện, web và ứng dụng', h1: '<span class="sel">Cái này</span> gọi là gì?', sub: 'Tả bằng lời thường ngày. Bạn sẽ có tên đúng, hình minh hoạ, bản chất phía sau, và câu để nhờ AI làm.',
    seek: 'Tả thứ bạn đang thấy', tries: ['bảng hiện lên che hết màn hình', 'nút bị mờ không bấm được', 'ô xám nhấp nháy khi đang tải', 'chữ nhỏ hiện ra khi rê chuột'],
    told: [['Đơn hàng', 'bấm ra ngoài mà bảng không đóng'], ['Tạo đơn', 'điền đủ rồi mà nút vẫn mờ'], ['Báo cáo', 'ô xám hiện mãi, không ra số liệu'], ['Báo cáo', 'chữ bị che mất một nửa']],
    lens: 'Mọi màn hình đều xếp từ sáu lớp', lensNote: 'Bóc cùng một màn hình ra từng lớp. Biết thứ mình muốn sửa nằm ở lớp nào là đã nói trúng một nửa.',
    signs: 'Nó đang hỏng, không biết gọi là gì?', signsNote: 'Chọn chuyện bạn đang gặp. Mỗi trang có cách tự xem trước, nguyên nhân hay gặp, và câu để AI tìm nguyên nhân trước khi sửa.', first: 'Làm ngay', look: 'Tự xem trước', why: 'Có thể do đâu', nowSign: 'Bạn vừa làm gì, và thấy gì?', nowSignEg: 'Bấm Lưu thì trang đứng yên', huntJump: 'Lấy câu để AI tìm nguyên nhân',
    kinds: 'Dạng màn hình', looks: 'Xem cả màn hình qua 10 phong cách', looksNote: 'Đang tìm kiểu giao diện để tham khảo? Chọn một trong 6 dạng màn hình rồi bấm từng tên, cả màn hình đổi theo.', full: 'Nhìn trên cả màn hình', others: 'Đổi sang phong cách khác', know: 'Tìm hiểu', read: 'Đọc kỹ từng phong cách',
    root: 'Bản chất', like: 'Giống như', when: 'Dùng khi', meet: 'Thường gặp khi', trap: 'Lỗi hay gặp', near: 'Phân biệt với', rel: 'Liên quan', srcs: 'Đối chiếu với nguồn gốc',
    ask: 'Nói với AI thế nào', ways: { fix: 'Sửa cái đang có', add: 'Thêm mới', mend: 'Sửa giúp tôi', check: 'Kiểm tra dự án', do: 'Làm giúp tôi', rule: 'Dặn AI', explain: 'Giải thích' }, where: 'Ở màn hình nào?', whereEg: 'Danh sách đơn hàng', now: 'Hiện đang thế nào?', nowEg: 'Tả điều bạn đang thấy',
    copy: 'Sao chép', copied: 'Đã sao chép', manual: 'Đã bôi đen, nhấn Ctrl C hoặc ⌘C',
    none: 'Chưa có mục nào khớp. Thử tả hình dáng, vị trí hoặc điều xảy ra khi bấm, ví dụ “trượt từ dưới lên”.', still: 'Dừng hình động', play: 'Chạy hình động', light: 'Nền sáng', dark: 'Nền tối', all: 'Tất cả chủ đề',
    topics: (n, g) => `Hoặc xem ${n} mục theo ${g} chủ đề`, items: 'mục', or: 'hay', side: 'So sánh với', what: 'Là gì', open: 'Xem mục', more: 'So sánh tiếp', steps: ['Bạn tả', 'Bạn có tên đúng', 'Bạn đưa câu này cho AI'], eg: 'Ví dụ', jump: 'Lấy câu để nhờ AI', tune: 'Chọn thêm yêu cầu', best: 'Khớp nhất', near2: 'Cũng có thể là', pick: 'Bấm vào một tên để xem nó là gì', prev: 'Mục trước', next: 'Mục tiếp theo', prevT: 'Chủ đề trước', nextT: 'Chủ đề tiếp theo',
    foot: 'Miễn phí cho mọi người. Mỗi mục đều dẫn nguồn để bạn tự đối chiếu.',
  },
  en: {
    title: 'A visual dictionary of UI, web and app terms', h1: 'What is <span class="sel">this</span> called?', sub: 'Describe it in everyday words. You get the right name, a moving picture, what is really going on, and a sentence to give your AI.',
    seek: 'Describe what you see', tries: ['box covering the whole screen', 'greyed out button', 'grey blocks while loading', 'small text when I hover'],
    told: [['Orders', 'clicking outside does not close it'], ['New order', 'everything is filled in but the button stays grey'], ['Reports', 'the grey blocks never turn into numbers'], ['Reports', 'half of the text is cut off']],
    lens: 'Every screen is built from six layers', lensNote: 'The same screen, taken apart. Knowing which layer your problem lives in is half of explaining it.',
    signs: 'It is broken and you do not know the word?', signsNote: 'Pick what is happening to you. Each page has things to check yourself, likely causes, and a sentence that makes your AI find the cause before it changes anything.', first: 'Do this now', look: 'Check this first', why: 'What may cause it', nowSign: 'What did you do, and what did you see?', nowSignEg: 'I press Save and nothing changes', huntJump: 'Get a sentence to find the cause',
    kinds: 'Kind of screen', looks: 'See a full screen in 10 styles', looksNote: 'Looking for a design direction? Pick one of 6 kinds of screen, then click a name and the whole screen changes.', full: 'On a full screen', others: 'Try another style', know: 'About', read: 'Read about each style',
    root: 'What is really going on', like: 'It is like', when: 'Use it when', meet: 'You run into it when', trap: 'Common mistake', near: 'How it differs from', rel: 'Related', srcs: 'Check the original sources',
    ask: 'How to ask your AI', ways: { fix: 'Fix what is there', add: 'Add a new one', mend: 'Fix it for me', check: 'Check my project', do: 'Do it for me', rule: 'Tell AI how to work', explain: 'Explain it' }, where: 'On which screen?', whereEg: 'Order list', now: 'What happens now?', nowEg: 'Describe what you see',
    copy: 'Copy', copied: 'Copied', manual: 'Selected, press Ctrl C or ⌘C',
    none: 'No match yet. Try its shape, its position, or what happens when you click, such as “slides up from the bottom”.', still: 'Stop motion', play: 'Play motion', light: 'Light mode', dark: 'Dark mode', all: 'All topics',
    topics: (n, g) => `Or browse ${n} entries in ${g} topics`, items: 'entries', or: 'or', side: 'Compare with', what: 'What it is', open: 'Open', more: 'Compare more', steps: ['You describe it', 'You get the right name', 'You give this to your AI'], eg: 'For example', jump: 'Get a sentence for your AI', tune: 'Add more choices', best: 'Best match', near2: 'It could also be', pick: 'Click a name to see what it is', prev: 'Previous', next: 'Next', prevT: 'Previous topic', nextT: 'Next topic',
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
let state = { id: '', act: '', picks: [], where: '', now: '', q: '', open: false }, at = null, layer = 2, touring = true, spot = 0;
const scrolled = {};
const u = key => UI[LANG][key];
const VS = '-vs-', HOME = 'tat-ca';
// Trên website, trang chủ, mục, chủ đề và cặp dễ nhầm có địa chỉ thật /vi/modal/ (tệp do tools/pages.mjs tạo), màn hình khác dùng #. Mở từ tệp hoặc trong artifact thì mọi thứ dùng #.
const ROOT = location.protocol.startsWith('http') && !window.claude && document.currentScript?.src ? new URL('.', document.currentScript.src).pathname : '';
// Cặp có trang riêng luôn xếp theo thứ tự trong từ điển, để mỗi cặp chỉ có một địa chỉ.
const pair = id => { const [a, b] = id.split(VS).map(x => byId[x]); return !a || !b || a === b ? null : isTwin(a, b) && all.indexOf(a) > all.indexOf(b) ? [b, a] : [a, b]; };
const signOf = id => signs().find(s => s.id === id);
const pageOf = id => { const s = id === START.id ? START : signOf(id); if (s) return signSlug(s, LANG); if (id === SIGNS_PAGE) return SIGNS_SLUG[LANG]; const g = GROUPS.find(x => x.id === id), p = pair(id); return byId[id] ? id : g ? slugOf(g, LANG) : p && isTwin(...p) ? p.map(t => t.id).join(VS) : ''; };
const addr = id => !ROOT ? `#${id || HOME}` : pageOf(id) ? `${ROOT}${LANG}/${pageOf(id)}/` : id ? `${ROOT}#${id}` : `${ROOT}${LANG}/`;
const viewOf = id => byId[id] ? 'term' : signOf(id) ? 'sign' : id === SIGNS_PAGE ? 'signs' : id === START.id ? 'begin' : pair(id) ? 'pair' : GROUPS.some(g => g.id === id) ? 'topic' : id === LENS ? 'layers' : id === HOME ? 'home' : '';
const inPath = () => ROOT && location.pathname.startsWith(ROOT) ? location.pathname.slice(ROOT.length).split('/') : [];
const here = () => { const id = location.hash.slice(1), [l, own] = inPath(); if (viewOf(id)) return id; if (!LANGS.includes(l) || !own) return HOME; return byId[own] || pair(own) ? own : Object.values(SIGNS_SLUG).includes(own) ? SIGNS_PAGE : [START, ...signs()].find(s => LANGS.some(x => signSlug(s, x) === own))?.id || GROUPS.find(g => LANGS.some(x => slugOf(g, x) === own))?.id || HOME; };

document.head.append(Object.assign(document.createElement('style'), { textContent: all.map(t => (t.css ? `.d-${t.id}{${t.css}}` : '') + (t.frames || '')).join('\n') }));
const fit = new ResizeObserver(list => { for (const e of list) { const w = e.contentRect.width; if (e.target.classList.contains('sx')) { const narrow = w < 600 && !e.target.closest('.pic'); e.target.classList.toggle('narrow', narrow); e.target.style.setProperty('--z', w / (narrow ? 390 : 1040)); continue; } e.target.style.setProperty('--z', e.target.classList.contains('fit') ? Math.min(w / (w <= 600 ? 380 : 760), 1.35) : w / 320); } });
const refit = () => document.querySelectorAll('.pic,.fit,.sx').forEach(e => fit.observe(e));

const pic = t => `<div class="pic" aria-hidden="true"><div class="d d-${t.id}">${t.demo()}</div></div>`;
const cell = t => `<a class="pg-cell pg-mini" href="${addr(t.id)}">${pic(t)}<h2>${t.name}</h2><p>${t[LANG].title}</p></a>`;
const turn = (prev, next, name, words) => `<nav class="pg-turn">${prev ? `<a href="${addr(prev.id)}"><small>← ${u(words[0])}</small>${name(prev)}</a>` : '<span></span>'}${next ? `<a href="${addr(next.id)}"><small>${u(words[1])} →</small>${name(next)}</a>` : ''}</nav>`;

function screen() {
  const people = ['Minh Anh', 'Quốc Bảo', 'Thu Hà', 'Gia Huy'], status = [_('Mới', 'New'), _('Đang giao', 'In transit'), _('Đã giao', 'Delivered'), _('Mới', 'New')], cash = ['450.000', '1.280.000', '90.000', '675.000'];
  return `<div class="d scr" id="scr"><div class="top"><span class="brand">${_('Cửa hàng', 'My shop')}</span><div class="fld">${ic('search')}<span class="mute">${_('Tìm đơn hàng', 'Search orders')}</span></div><span class="push bellwrap">${ic('bell', 18)}<i class="dot">3</i></span><i class="av me" style="width:28px;height:28px">D</i></div>
  <div class="side"><div class="item hot">${ic('box')}${_('Đơn hàng', 'Orders')}</div><div class="item">${ic('user')}${_('Khách', 'Customers')}</div><div class="item">${ic('chart')}${_('Báo cáo', 'Reports')}</div><div class="item">${ic('gear')}${_('Cài đặt', 'Settings')}</div></div>
  <div class="body"><span class="crumbs mute" style="align-self:start">${_('Cửa hàng / Đơn hàng', 'My shop / Orders')}</span><div class="row"><span class="title">${_('Đơn hàng', 'Orders')}</span><span class="btn off push export">${_('Xuất file', 'Export')}</span><span class="btn main">${ic('plus', 12)}${_('Tạo đơn', 'New order')}</span></div>
  <div class="tabs"><span>${_('Tất cả', 'All')}</span><span>${_('Mới', 'New')}</span><span>${_('Đã giao', 'Delivered')}</span></div>
  <div class="tbl">${people.map((p, n) => `<div class="tr r${n + 1} ${n === 1 ? 'hover' : ''}">${n === 3 ? `<i class="ln bones t-pulse" style="width:100%;height:12px;grid-column:1/-1"></i>` : ''}<i class="chk real ${n ? '' : 'on'}">${n ? '' : ic('check', 10)}</i><i class="av real">${p[0]}</i><span class="who real">${p}</span><span class="real"><span class="pill">${status[n]}</span></span><span class="cash real">${cash[n]}</span><span class="real">${ic('more')}</span></div>`).join('')}</div>
  <div class="pgs"><span>1</span><span>2</span><span>3</span></div></div><div class="toast">${ic('check')}${_('Đã lưu đơn', 'Order saved')}</div></div>`;
}

// Trang chủ và trang triệu chứng. tools/pages.mjs chạy lại đúng đoạn này để tạo bản đọc khi tắt script, nên trong đây không đụng tới trang đang mở.
/* dùng chung */
// Hình đại diện cho mỗi chủ đề ở trang chủ.
const COVER = { 'g-bo-cuc': 'grid', 'g-ve-ngoai': 'type-scale', 'g-phong-cach': 'neumorphism', 'g-bo-dung-san': 'component-library', 'g-noi-dung': 'card', 'g-nhap': 'toggle', 'g-dieu-huong': 'navbar', 'g-hien-len': 'modal', 'g-trang-thai': 'loading-spinner', 'g-chuyen-dong': 'drag-and-drop', 'g-luong': 'checkout', 'g-phia-sau': 'database', 'g-lam-san-pham': 'branch', 'g-ai-cung-dung': 'touch-target', 'g-dien-thoai': 'push-notification', 'g-an-toan': 'two-factor', 'g-voi-ai': 'ai-agent', 'g-tim-thay': 'open-graph' };
const LENS = 'sau-lop', SIGNS_PAGE = 'trieu-chung';
// Hình chung cho mọi triệu chứng: một màn hình có chỗ không ổn.
const broken = `<div class="pic" aria-hidden="true"><svg viewBox="0 0 320 200" fill="none" stroke="var(--edge)" stroke-width="3" stroke-linecap="round"><rect x="70" y="38" width="180" height="124" rx="10" fill="var(--bg)"/><path d="M70 64h180M84 51h.01M95 51h.01M106 51h.01"/><path d="M160 88v28M160 134h.01" stroke="var(--ink)" stroke-width="7"/></svg></div>`;
// Hình của trang Mới bắt đầu: năm chặng trên một con đường.
const trail = `<div class="pic" aria-hidden="true"><svg viewBox="0 0 320 200" fill="var(--bg)" stroke="var(--edge)" stroke-width="3"><path d="M52 148 106 124 160 100 214 76 268 52"/>${[0, 1, 2, 3, 4].map(n => `<circle cx="${52 + n * 54}" cy="${148 - n * 24}" r="11"${n ? '' : ' fill="var(--ink)" stroke="var(--ink)"'}/>`).join('')}</svg></div>`;
const row = (t, title, text, to = t.id, more = '') => `<a class="pg-row pg-mini" href="${addr(to)}">${t === START ? trail : isSign(t) ? broken : pic(t)}<div><h3>${t.name}</h3>${title ? `<p class="pg-ink">${title}</p>` : ''}<p>${text}</p>${more && `<p class="pg-more">${more} →</p>`}</div></a>`;
const part = (title, body, id = '') => `<section class="pg-part"${id && ` id="${id}"`}><h2>${title}</h2><div>${body}</div></section>`;
const STYLES = 'g-phong-cach';
const sheets = `<svg viewBox="0 0 320 200" fill="var(--d-bg)" stroke="var(--d-mute)" stroke-width="1.5" stroke-linejoin="round">${[5, 4, 3, 2, 1, 0].map(n => `<path d="m160 ${24 + n * 19} 84 28-84 28-84-28z"${n ? '' : ' fill="var(--d-key)" stroke="var(--d-key)"'}/>`).join('')}</svg>`;
// Ví dụ sống: chạy thật qua ô tìm và bộ tạo câu, nên luôn khớp với thứ người xem sẽ nhận được.
let shown = 0;
const live = (e, n) => {
  const t = find(e)[0], [where, now] = u('told')[n], step = k => `<p class="pg-label">${k + 1}. ${u('steps')[k]}</p>`;
  return `<div class="pg-live${n === shown ? ' on' : ''}"><div>${step(0)}<button data-try aria-label="${e}">${[...e].map((c, i) => `<span style="animation-delay:${200 + i * 45}ms">${c}</span>`).join('')}</button></div>
  <div>${step(1)}<a href="${addr(t.id)}">${pic(t)}<h3>${t.name}</h3><p>${t[LANG].title}</p></a></div>
  <div>${step(2)}<p class="pg-say"><span>${buildRequest(t, { where, now, picks: firstPicks(t) })}</span></p></div></div>`;
};
const homeHtml = () => `<p class="pg-begin"><a href="${addr(START.id)}"><b>${START.name}</b> <span>${START[LANG].lead}</span> →</a></p>
  <section id="live">${u('tries').map(live).join('')}</section>
  <a class="pg-row pg-peel" href="${addr(LENS)}"><div class="pic" aria-hidden="true">${sheets}</div><div><h3>${u('lens')}</h3><p>${u('lensNote')}</p></div></a>
  <a class="pg-row pg-peel pg-mini" href="${addr(SIGNS_PAGE)}">${broken}<div><h3>${u('signs')}</h3><p>${u('signsNote')}</p></div></a>
  <a class="pg-row pg-peel" href="${addr(STYLES)}"><div class="pic" aria-hidden="true">${styleScreen('bento-grid', 'admin')}</div><div><h3>${u('looks')}</h3><p>${u('looksNote')}</p></div></a>
  <h2 class="pg-label">${u('topics')(all.length, GROUPS.length)}</h2><div class="pg-topics">${GROUPS.map(g => `<a class="pg-topic pg-mini" href="${addr(g.id)}">${pic(byId[COVER[g.id]])}<h3>${g[LANG].name}</h3><p>${g.terms.length} ${u('items')}: ${g.terms.slice(0, 3).map(t => t.name).join(', ')}…</p></a>`).join('')}</div>`;
// Trang theo triệu chứng: việc cần làm ngay, cách tự xem, nguyên nhân hay gặp, câu cho AI.
const signsHtml = () => `<p class="pg-crumb"><a href="${addr('')}">${ic('back', 16)}${u('all')}</a></p><h1 tabindex="-1">${u('signs')}</h1><p class="pg-note">${u('signsNote')}</p>
  <div class="pg-signs">${signs().map(s => `<a href="${addr(s.id)}"><h2>${s.name}</h2><p>${s[LANG].def}</p></a>`).join('')}</div>`;
// Trang cho người mới: chọn công cụ, rồi năm chặng ghép từ mục có sẵn.
const startHtml = () => { const tr = START[LANG]; return `<p class="pg-crumb"><a href="${addr('')}">${ic('back', 16)}${u('all')}</a></p><div class="pg-head"><h1 tabindex="-1">${tr.name}</h1><p>${tr.def}</p></div>
  ${part(tr.tool, `<div class="pg-tool">${tr.pick.map(x => `<p>${x}</p>`).join('')}<ol class="pg-steps">${tr.asks.map(x => `<li>${x}</li>`).join('')}</ol><p>${tr.end}</p></div><p class="pg-srcs">${START.src.map(([n, url]) => `<a href="${url}" target="_blank" rel="noopener">${n}</a>`).join('')}</p>`)}
  ${tr.steps.map(([name, note], i) => part(`${i + 1}. ${name}`, `<p>${note}</p>${START.path[i].map(id => row(byId[id], '', byId[id][LANG].def)).join('')}${i === 2 ? `<a class="pg-open" href="${addr(SIGNS_PAGE)}">${u('signs')}</a>` : ''}`)).join('')}`; };
const signHtml = s => { const tr = s[LANG]; return `<article><div class="pg-head"><p class="pg-crumb"><a href="${addr(SIGNS_PAGE)}">${ic('back', 16)}${u('signs')}</a></p><h1 tabindex="-1">${s.name}</h1><p>${tr.def}</p><button class="pg-key" id="jump">${u('huntJump')}</button></div>
  ${tr.now ? part(u('first'), `<p><b>${tr.now}</b></p>`) : ''}
  ${part(u('look'), `<ol class="pg-steps">${tr.look.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`)}
  ${part(u('why'), Object.entries(tr.why).map(([id, why]) => row(byId[id], '', why)).join(''))}
  ${part(u('ask'), `<div class="pg-form pg-tell"><div><label for="now">${u('nowSign')}</label><input id="now" autocomplete="off" placeholder="${u('nowSignEg')}"></div></div><output id="out">${esc(buildRequest(s))}</output><button class="pg-key" id="copy">${u('copy')}</button>`, 'ask')}
  ${part(u('srcs'), `<p class="pg-srcs">${s.src.map(([n, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(n)}</a>`).join('')}</p>`)}</article>`; };
/* hết dùng chung */
const renderHome = () => { $('home').innerHTML = homeHtml(); };
const STEP = 9000;
setInterval(() => {
  const box = $('live'); if ($('home').hidden || document.hidden || calm.matches || root.classList.contains('still') || box.matches(':hover,:focus-within')) return;
  shown = (shown + 1) % box.children.length;
  [...box.children].forEach((e, i) => e.classList.toggle('on', i === shown));
}, STEP);
const backHome = () => `<p class="pg-crumb"><a href="${addr('')}">${ic('back', 16)}${u('all')}</a></p>`;
// Xem phong cách trên cả màn hình: nhìn trước, đọc sau.
let look = 'glassmorphism', kind = 'shop';
const kinds = () => `<div class="pg-kinds" role="group" aria-label="${u('kinds')}">${Object.entries(SCREENS).map(([k, [vi, en, icon]]) => `<button data-kind="${k}">${ic(icon, 17)}${_(vi, en)}</button>`).join('')}</div>`;
function drawLook() {
  const t = byId[look], id = at === 'term' ? 'term' : 'topic';
  $(id).querySelector('.pg-see').innerHTML = styleScreen(look, kind);
  const sx = $(id).querySelector('.pg-see .sx'); sx.classList.toggle('narrow', sx.clientWidth < 600);
  for (const [key, now] of [['look', look], ['kind', kind]]) $(id).querySelectorAll(`[data-${key}]`).forEach(b => b.setAttribute('aria-pressed', b.dataset[key] === now));
  if ($('look-note') && id === 'topic') $('look-note').innerHTML = `<p><b>${t[LANG].title}.</b> ${t[LANG].def}</p><a class="pg-open" href="${addr(look)}">${u('know')} ${t.name}</a>`;
  const row = $(id).querySelector('.pg-looks'), on = row?.querySelector('[aria-pressed=true]'); if (on) row.scrollLeft = on.offsetLeft - (row.clientWidth - on.offsetWidth) / 2;
  refit();
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-look],[data-kind]'); if (!b) return;
  if (b.dataset.look) look = b.dataset.look; else kind = b.dataset.kind;
  drawLook();
});
function renderStyles(g, i) {
  $('topic').innerHTML = `${backHome()}<div class="pg-pick"><h1 tabindex="-1">${g[LANG].name}</h1>${kinds()}</div><div class="pg-looks">${g.terms.map(t => `<button data-look="${t.id}">${t.name}</button>`).join('')}</div>
  <div class="pg-see"></div><div class="pg-look" id="look-note" aria-live="polite"></div>
  <h2 class="pg-label">${u('read')}</h2><p class="pg-note">${g[LANG].note}</p><div class="pg-grid">${g.terms.map(cell).join('')}</div>${turn(GROUPS[i - 1], GROUPS[i + 1], x => x[LANG].name, ['prevT', 'nextT'])}`;
}
function renderTopic(g) {
  const i = GROUPS.indexOf(g); if (g.id === STYLES) return renderStyles(g, i);
  $('topic').innerHTML = `${backHome()}<h1 tabindex="-1">${g[LANG].name}</h1><p class="pg-note">${g[LANG].note}</p><div class="pg-grid">${g.terms.map(cell).join('')}</div>${turn(GROUPS[i - 1], GROUPS[i + 1], x => x[LANG].name, ['prevT', 'nextT'])}`;
}
function renderLayers() {
  $('layers').innerHTML = `${backHome()}<h1 tabindex="-1">${u('lens')}</h1><p class="pg-note">${u('lensNote')}</p>
  <div class="pg-lens"><div><ol id="layer-list">${LAYERS.map((l, n) => `<li><button data-n="${n}">${l[LANG][0]}</button></li>`).join('')}</ol><p id="layer-note"></p></div>
  <div><div class="fit" aria-hidden="true">${screen()}</div><p class="pg-label">${u('pick')}</p><div class="pg-names" id="names"></div></div></div>`;
}
const spots = () => LAYERS[layer].spots.filter(([sel, id]) => byId[id] && $('scr')?.querySelector(sel)?.offsetWidth);
function setLayer(n) {
  layer = n; spot = 0;
  $('scr').className = `d scr l${n}`;
  $('layer-list').querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', i === n));
  $('layer-note').textContent = LAYERS[n][LANG][1];
  $('names').innerHTML = spots().map(([, id]) => `<a href="${addr(id)}">${byId[id].name}</a>`).join('');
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
$('layers').addEventListener('pointerover', e => {
  const n = e.target.closest('#scr') ? spotAt(e.target) : e.target.closest('#names a') ? [...$('names').children].indexOf(e.target.closest('a')) : -1;
  touring = !e.target.closest('.pg-lens'); if (n >= 0) point(n);
});
$('layers').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b) { touring = false; setLayer(+b.dataset.n); }
  else if (e.target.closest('#scr')) { const n = spotAt(e.target); if (n >= 0) go(addr(spots()[n][1])); }
});
setInterval(() => { if (touring && !calm.matches && !root.classList.contains('still') && !$('layers').hidden) point(spot + 1); }, 2200);

const show = view => { for (const v of ['home', 'results', 'topic', 'begin', 'signs', 'sign', 'layers', 'term', 'pair']) $(v).hidden = v !== view; $('intro').hidden = view !== 'home'; root.dataset.view = view; refit(); };
const tries = () => `<div class="pg-tries"><span>${u('eg')}</span>${u('tries').map(e => `<button data-try>${e}</button>`).join('')}</div>`;
document.addEventListener('click', e => { const b = e.target.closest('[data-try]'); if (b) { $('q').value = b.textContent; seek(); $('q').focus(); } });
function seek() {
  state.q = $('q').value;
  if (!state.q.trim()) return show(at);
  const list = find(state.q).slice(0, 12);
  $('results').innerHTML = list.length ? list.map((t, n) => (n < 2 ? `<h2 class="pg-label">${u(n ? 'near2' : 'best')}</h2>` : '') + row(t, t[LANG].title || '', t[LANG].def)).join('') : `<p class="pg-none">${u('none')}</p>${tries()}${backHome()}`;
  show('results'); scrollTo(0, 0);
}
$('q').addEventListener('input', seek);
$('q').addEventListener('keydown', e => { if (e.key === 'Enter') $('results').querySelector('a')?.click(); });
addEventListener('keydown', e => { if (e.key === '/' && !e.target.closest('input')) { e.preventDefault(); $('q').focus(); } });

function renderTerm() {
  const t = byId[state.id], g = groupOf[t.id], tr = t[LANG], i = all.indexOf(t);
  $('term').innerHTML = `<article><div class="pg-lead"><div class="pg-head"><p class="pg-crumb"><a href="${addr(g.id)}">${ic('back', 16)}${g[LANG].name}</a></p><h1 tabindex="-1">${t.name}</h1><p>${tr.title}</p></div>${pic(t)}
  <div class="pg-def"><p>${tr.def}</p><button class="pg-key" id="jump">${u('jump')}</button></div></div>
  ${isStyle(t) ? `<section class="pg-full"><h2>${u('full')}</h2>${kinds()}<div class="pg-see"></div><a class="pg-open" href="${addr(STYLES)}">${u('others')}</a></section>` : ''}
  ${['root', 'like', 'when', 'trap'].map(k => part(u(k === 'when' && isConcept(t) ? 'meet' : k), `<p>${tr[k]}</p>`)).join('')}
  ${part(u('near'), Object.entries(tr.not).filter(([id]) => byId[id]).map(([id, why]) => row(byId[id], '', why, t.id + VS + id, `${u('side')} ${t.name}`)).join(''))}
  ${part(u('ask'), `<div class="pg-acts" ${waysOf(t).length < 2 ? 'hidden' : ''}>${waysOf(t).map(w => `<button data-act="${w}">${u('ways')[w]}</button>`).join('')}</div>
  <div class="pg-form pg-tell">${['where', 'now'].map(f => `<div id="${f}-row"><label for="${f}">${u(f)}</label><input id="${f}" autocomplete="off" placeholder="${u(f + 'Eg')}"></div>`).join('')}</div>
  <details id="tune" ${state.open ? 'open' : ''}><summary>${ic('edit', 16)}${u('tune')}${ic('down', 18)}</summary><div class="pg-form">
  ${tr.knobs.map(([label, options], k) => `<fieldset><legend>${label}</legend><div class="pg-opts">${options.map((o, n) => `<button data-k="${k}" data-n="${n}">${o}</button>`).join('')}</div></fieldset>`).join('')}</div></details>
  <output id="out"></output><button class="pg-key" id="copy"></button>`, 'ask')}
  ${related(t).length ? part(u('rel'), `<p class="pg-names">${related(t).map(x => `<a href="${addr(x.id)}">${x.name}</a>`).join('')}</p>`) : ''}
  ${part(u('srcs'), `<p class="pg-srcs">${t.src.map(([n, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(n)}</a>`).join('')}</p>`)}
  ${turn(all[i - 1], all[i + 1], x => `${x.name}<span>${x[LANG].title}</span>`, ['prev', 'next'])}</article>`;
  if (isStyle(t)) look = t.id;
  $('tune').addEventListener('toggle', e => state.open = e.target.open);
  $('where').value = state.where; $('now').value = state.now;
  sync();
}
// So sánh hai mục: chỉ ghép chữ đã có trong hai mục, không viết thêm kiến thức ở đây.
function renderPair(a, b) {
  const two = [a, b], both = f => two.map(t => `<div><b>${t.name}</b><p>${f(t)}</p></div>`).join('');
  const why = [b[LANG].not[a.id], a[LANG].not[b.id]].filter(Boolean);
  const rows = [['what', 'def'], ['like', 'like'], [two.some(isConcept) ? 'meet' : 'when', 'when']];
  const more = two.flatMap(t => Object.keys(t[LANG].not).filter(id => byId[id] && !two.includes(byId[id])).map(id => [t, byId[id]]));
  $('pair').innerHTML = `<p class="pg-crumb"><a href="${addr(a.id)}">${ic('back', 16)}${a.name}</a></p><h1 tabindex="-1">${a.name} ${u('or')} ${b.name}?</h1>
  <div class="pg-why">${why.map(w => `<p>${w}</p>`).join('')}</div>
  <div class="pg-two pg-heads">${two.map(t => `<div><a href="${addr(t.id)}">${pic(t)}<h2>${t.name}</h2><p>${t[LANG].title}</p></a></div>`).join('')}</div>
  ${rows.map(([label, k]) => `<section class="pg-vs"><h2>${u(label)}</h2><div class="pg-two">${both(t => t[LANG][k])}</div></section>`).join('')}
  <div class="pg-two pg-opens">${two.map(t => `<div><a class="pg-open" href="${addr(t.id)}">${u('open')} ${t.name}</a></div>`).join('')}</div>
  ${more.length ? `<section class="pg-vs"><h2>${u('more')}</h2><p class="pg-names">${more.map(([x, y]) => `<a href="${addr(x.id + VS + y.id)}">${x.name} ${u('or')} ${y.name}</a>`).join('')}</p></section>` : ''}`;
}
const item = () => byId[state.id] || signOf(state.id);
const act = () => wayOf(item(), state.act);
const request = () => buildRequest(item(), state);
function sync() {
  $('out').textContent = request(); $('copy').textContent = u('copy');
  if (!byId[state.id]) return; // trang triệu chứng chỉ có một ô
  document.querySelectorAll('.pg-opts button').forEach(b => b.setAttribute('aria-pressed', state.picks[b.dataset.k] === +b.dataset.n));
  document.querySelectorAll('.pg-acts button').forEach(b => b.setAttribute('aria-pressed', b.dataset.act === act()));
  const fields = fieldsOf(byId[state.id], act()); for (const f of ['where', 'now']) $(f + '-row').hidden = !fields.includes(f);
  $('term').querySelector('.pg-tell').hidden = !fields.length; $('tune').hidden = act() === 'explain';
}
for (const v of ['term', 'sign']) $(v).addEventListener('input', e => { state[e.target.id] = e.target.value; sync(); });
for (const v of ['term', 'sign']) $(v).addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.k) { state.picks[b.dataset.k] = state.picks[b.dataset.k] === +b.dataset.n ? null : +b.dataset.n; sync(); }
  if (b.dataset.act) { state.act = b.dataset.act; sync(); }
  if (b.id === 'jump') $('ask').scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' });
  if (b.id === 'copy') {
    try { await navigator.clipboard.writeText(request()); b.textContent = u('copied'); }
    catch { getSelection().selectAllChildren($('out')); b.textContent = u('manual'); }
  }
});

// Vào sâu thì lên đầu trang; quay ra thì về đúng chỗ vừa rời.
const DEPTH = { home: 0, topic: 1, begin: 1, signs: 1, layers: 1, term: 2, sign: 2, pair: 3 };
let from = '';
function route() {
  const id = here(), g = GROUPS.find(x => x.id === id), [a, b] = pair(id) || [], was = at;
  if (was && !$(was).hidden) scrolled[from] = scrollY;
  at = viewOf(id);
  from = at === 'home' ? '' : id;
  // Địa chỉ cũ (/#modal) và địa chỉ của ngôn ngữ kia đổi thành địa chỉ đúng, để sao chép từ thanh địa chỉ là dùng được.
  if (ROOT && location.pathname + location.hash !== addr(from)) history.replaceState(null, '', addr(from));
  const canon = document.querySelector('link[rel=canonical]'); if (canon) canon.href = new URL(addr(from), canon.href); // điện thoại lấy thẻ này khi bấm chia sẻ
  if (at === 'term' || at === 'sign') {
    if (id !== state.id) state = { ...state, id, picks: byId[id] ? firstPicks(byId[id]) : [], act: '', now: '' };
    $(at === 'term' ? 'sign' : 'term').innerHTML = ''; // hai trang dùng chung tên ô nhập
    if (at === 'term') renderTerm(); else { $('sign').innerHTML = signHtml(signOf(id)); $('now').value = state.now; sync(); }
  }
  if (at === 'begin') $('begin').innerHTML = startHtml();
  if (at === 'signs') $('signs').innerHTML = signsHtml();
  if (at === 'topic') renderTopic(g);
  if (at === 'pair') renderPair(a, b);
  state.q = $('q').value = ''; show(at);
  if (at === 'layers') setLayer(layer);
  if ($(at).querySelector('.pg-see')) drawLook(); // cần trang đã hiện ra để đo bề rộng
  document.title = at === 'term' ? `${byId[id].name}: ${byId[id][LANG].title} | HowtoVibe` : g ? `${g[LANG].name} | HowtoVibe` : at === 'layers' ? `${u('lens')} | HowtoVibe` : at === 'begin' ? `${START.name} ${START[LANG].lead} | HowtoVibe` : at === 'signs' ? `${u('signs')} | HowtoVibe` : at === 'sign' ? `${signOf(id).name} | HowtoVibe` : at === 'pair' ? `${a.name} ${u('or')} ${b.name}? | HowtoVibe` : `${u('title')} | HowtoVibe`;
  if (was) $(at).querySelector('h1')?.focus({ preventScroll: true });
  scrollTo(0, was && DEPTH[at] < DEPTH[was] ? scrolled[from] || 0 : 0);
}
addEventListener(ROOT ? 'popstate' : 'hashchange', route);
// Đi giữa các trang mà không tải lại. Mở tab mới, tải về, liên kết ra ngoài thì để trình duyệt tự lo.
function go(url) {
  if (!ROOT) return void (location.hash = url);
  if (url !== location.pathname + location.hash) history.pushState(null, '', url);
  route();
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href]');
  if (!ROOT || !a || a.target || a.origin !== location.origin || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault(); go(a.pathname + a.hash);
});

function setLang(l) {
  LANG = l; root.lang = l;
  $('t-h1').innerHTML = u('h1'); $('t-sub').textContent = u('sub'); $('t-foot').textContent = u('foot');
  $('q').placeholder = u('seek'); $('q').setAttribute('aria-label', u('seek')); $('q-label').innerHTML = ic('search', 20);
  drawStill(); drawShade(); document.querySelector('.pg-logo').href = addr('');
  $('lang').innerHTML = LANGS.map(x => `<button lang="${x}" aria-pressed="${x === l}">${x.toUpperCase()}</button>`).join('');
  renderHome(); renderLayers();
  if (at) { const y = scrollY, q = state.q; route(); if (q) { $('q').value = q; seek(); } else scrollTo(0, y); }
}
const drawStill = () => { const off = root.classList.contains('still'); $('still').innerHTML = `${ic(off ? 'play' : 'pause', 16)}<span>${u(off ? 'play' : 'still')}</span>`; };
$('lang').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { keepLang(b.lang); setLang(b.lang); } });
$('still').addEventListener('click', () => { root.classList.toggle('still'); drawStill(); });
// Chưa chọn thì theo máy; đã chọn thì nhớ trên trình duyệt này (đoạn script trong index.html áp dụng sớm để không chớp màu).
const night = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : night.matches;
const drawShade = () => { const to = isDark() ? 'light' : 'dark'; $('shade').innerHTML = `${ic(to === 'light' ? 'sun' : 'moon', 16)}<span>${u(to)}</span>`; };
night.addEventListener('change', drawShade);
new MutationObserver(drawShade).observe(root, { attributeFilter: ['data-theme'] });
$('shade').addEventListener('click', () => { const to = isDark() ? 'light' : 'dark'; root.dataset.theme = to; try { localStorage.setItem('theme', to); } catch {} });

const keepLang = l => { try { localStorage.setItem('lang', l); } catch {} };
function start(saved) {
  // Link chỉ rõ ngôn ngữ thì theo link; chỉ nhớ lại khi người xem chưa từng chọn.
  let lang; try { lang = localStorage.getItem('lang'); } catch {}
  const [asked] = inPath();
  if (LANGS.includes(asked)) { if (!lang) keepLang(asked); lang = asked; }
  if (byId[saved?.id] || signOf(saved?.id)) state = { ...state, ...saved };
  setLang(LANGS.includes(lang) ? lang : 'vi');
  const q = saved?.q || $('q').value; route(); // mạng chậm: người xem có thể đã gõ trước khi từ điển tải xong
  if (q) { $('q').value = q; seek(); }
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => state);
hot?.ready ? hot.ready(start) : start(hot?.data);
}
