// Bộ dùng chung cho mọi nhóm thuật ngữ: biểu tượng, khung vẽ, tìm kiếm, tạo câu yêu cầu.
// Thêm ngôn ngữ: thêm mã vào LANGS, thêm khối cùng tên ở từng mục và ở UI trong app.js.
const LANGS = ['vi', 'en'];
let LANG = 'vi';
const _ = (...texts) => texts[LANGS.indexOf(LANG)] ?? texts[1] ?? texts[0]; // chữ trong hình: _('Xoá', 'Delete')
const GROUPS = [];
const G = group => GROUPS.push(group);
// Địa chỉ trang chủ đề: khai báo slug, không có thì lấy id bỏ "g-". Là link đã chia sẻ, đừng đổi.
const slugOf = (g, l) => g[l].slug || g.id.slice(2);
// Địa chỉ trang triệu chứng và trang liệt kê chúng. Cũng là link đã chia sẻ.
const signSlug = (s, l) => s[l].slug || s.id;
const SIGNS_SLUG = { vi: 'dang-hong', en: 'something-broke' };
// Chỉ cặp mà cả hai mục cùng nhắc nhau ở "dễ nhầm với" mới có trang so sánh riêng (tools/pages.mjs).
const isTwin = (a, b) => !!(a[LANGS[0]].not[b.id] && b[LANGS[0]].not[a.id]);

const PATHS = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', check: '<path d="m5 12 5 5 9-10"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', more: '<path d="M6 12h.01M12 12h.01M18 12h.01" stroke-width="3"/>',
  down: '<path d="m6 9 6 6 6-6"/>', up: '<path d="m6 15 6-6 6 6"/>', left: '<path d="m15 6-6 6 6 6"/>', right: '<path d="m9 6 6 6-6 6"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  home: '<path d="m4 11 8-7 8 7v9h-5v-6H9v6H4z"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>', bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',
  heart: '<path d="M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>', star: '<path d="m12 4 2.5 5.2 5.5.8-4 4 1 5.7-5-2.7-5 2.7 1-5.7-4-4 5.5-.8z"/>',
  cart: '<path d="M3 4h2l2.5 11h10L20 7H6"/><circle cx="9" cy="19.5" r="1.2"/><circle cx="17" cy="19.5" r="1.2"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M5.6 18.4l2.2-2.2M16.2 7.8l2.2-2.2"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>', copy: '<path d="M9 9h11v11H9zM15 9V4H4v11h5"/>', link: '<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>',
  image: '<path d="M4 5h16v14H4z"/><circle cx="9" cy="10" r="1.5"/><path d="m4 17 5-4 4 3 3-3 4 4"/>', file: '<path d="M6 3h8l4 4v14H6zM14 3v4h4"/>', folder: '<path d="M3 6h6l2 2h10v11H3z"/>',
  upload: '<path d="M12 16V5M7 10l5-5 5 5M4 19h16"/>', download: '<path d="M12 5v11M7 11l5 5 5-5M4 20h16"/>', refresh: '<path d="M20 11a8 8 0 1 0-2 6M20 5v6h-6"/>', undo: '<path d="M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', lock: '<path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4"/>', key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M16 7l3 3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', calendar: '<path d="M4 6h16v15H4zM4 11h16M8 3v5M16 3v5"/>', chart: '<path d="M4 20V4M4 20h16M9 16v-5M13 16V8M17 16v-3"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>', sort: '<path d="M8 5v14M4 15l4 4 4-4M16 19V5M12 9l4-4 4 4"/>', grid: '<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>', list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>', warn: '<path d="M12 4 2.5 20h19zM12 10v5M12 17.5h.01"/>', play: '<path d="M7 5v14l12-7z"/>', pause: '<path d="M8 5v14M16 5v14"/>', mail: '<path d="M3 6h18v13H3zM3 7l9 7 9-7"/>', chat: '<path d="M4 5h16v11H10l-5 4v-4H4z"/>', phone: '<path d="M7 3h10v18H7zM11 18h2"/>',
  cloud: '<path d="M7 18a4 4 0 0 1 0-8 6 6 0 0 1 11-1 4.5 4.5 0 0 1 0 9z"/>', server: '<path d="M4 4h16v7H4zM4 13h16v7H4zM8 7.5h.01M8 16.5h.01"/>', database: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0"/>', code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>', terminal: '<path d="M3 5h18v14H3zM7 10l3 2-3 2M12 15h4"/>', bug: '<path d="M8 9h8v7a4 4 0 0 1-8 0zM9 9a3 3 0 0 1 6 0M3 13h5M16 13h5M5 7l3 3M19 7l-3 3M5 20l3-3M19 20l-3-3"/>',
  branch: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="8" r="2"/><path d="M6 7v10M18 10c0 5-12 3-12 7"/>', globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c6 6 6 12 0 18M12 3c-6 6-6 12 0 18"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>', moon: '<path d="M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z"/>', card: '<path d="M3 6h18v13H3zM3 10h18"/>', pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>', bolt: '<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>', box: '<path d="m12 3 8 4v10l-8 4-8-4V7zM4 7l8 4 8-4M12 11v10"/>', flag: '<path d="M5 21V4h13l-3 4 3 4H5"/>', wifi: '<path d="M3 9a14 14 0 0 1 18 0M6.5 13a9 9 0 0 1 11 0M10 17a3 3 0 0 1 4 0"/>', drag: '<path d="M9 6h.01M9 12h.01M9 18h.01M15 6h.01M15 12h.01M15 18h.01" stroke-width="3"/>',
};
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ic = (name, size = 14) => {
  if (!PATHS[name]) throw Error('Không có biểu tượng ' + name);
  return `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${PATHS[name]}</svg>`;
};
const win = (inner, style = '') => `<div class="win" style="${style}"><div class="bar"><i></i><i></i><i></i></div><div class="page">${inner}</div></div>`;
const phone = (inner, style = '') => `<div class="phone" style="${style}">${inner}</div>`;
const ln = (w = '100%', style = '') => `<i class="ln" style="width:${typeof w === 'number' ? w + 'px' : w};${style}"></i>`;
const ptr = (x, y, style = '') => `<svg class="ptr" style="left:${x}px;top:${y}px;${style}" width="16" height="20" viewBox="0 0 16 20"><path d="M1.5 1.5v14l3.7-3.3 2.4 5.5 2.7-1.2-2.4-5.3h5z"/></svg>`;
const hand = (x, y, style = '') => `<i class="hand" style="left:${x}px;top:${y}px;${style}"></i>`;

// Tìm theo lời tả. bare() bỏ dấu tiếng Việt và đuôi biến thể tiếng Anh (clicked, clicking, clicks).
// Gõ có dấu thì so có dấu, gõ không dấu thì so không dấu. Từ càng hiếm càng nặng điểm.
const strip = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const bare = s => strip(s).replace(/(?<=[a-z]{3})(?:ing|ed|es|s|e)$/, '');
const words = s => s.toLowerCase().normalize('NFC').split(/[^\p{L}\p{N}]+/u).filter(Boolean);
const SKIP = new Set(words('cái bị là của khi một nó có thì và mà ở cho với này đó các những tôi muốn được rồi cứ hay như gì đi lại ra vào mình bạn the a an of is it that when i my on and or with this there what to from in into for me them they they their are be was s re at by if how does'));
const SKIP_BARE = new Set([...SKIP].map(bare));
let INDEX;
const terms = () => GROUPS.flatMap(g => g.terms);
const signs = () => typeof SIGNS === 'undefined' ? [] : SIGNS; // site/signs.js
const starts = () => typeof START === 'undefined' ? [] : [START]; // site/start.js
const isSign = t => !!t[LANGS[0]].why;
// Hàng "Liên quan": triệu chứng coi mục này là nguyên nhân, rồi mục khác có nhắc tới nó ở `not` mà nó chưa nhắc lại. Chỉ lấy liên kết đã có, không soạn tay.
const related = t => { const l = LANGS[0]; return [...signs().filter(s => s[l].why[t.id]), ...terms().filter(x => x[l].not[t.id] && !t[l].not[x.id])].slice(0, 6); };
function buildIndex() {
  const rows = [...terms(), ...signs(), ...starts()].map(t => ({ t, fields: LANGS.flatMap(l => [[t[l].name || t.name + ' ' + t[l].title, 4], [t[l].say.join(' , '), 3], [t[l].def, 1], [t[l].root || '', .5]]).map(([s, weight]) => {
    const raw = words(s); return { raw, plain: raw.map(bare), weight };
  }) }));
  const seen = {};
  for (const r of rows) for (const w of new Set(r.fields.flatMap(f => f.plain))) seen[w] = (seen[w] || 0) + 1;
  INDEX = { rows, rare: w => Math.log(1 + rows.length / (seen[bare(w)] || 1)) };
}
function find(query) {
  if (!INDEX) buildIndex();
  const all = words(query), plainQuery = all.every(w => w === strip(w));
  const kept = all.filter(w => !(plainQuery ? SKIP_BARE.has(bare(w)) : SKIP.has(w))), q = kept.length ? kept : all;
  if (!q.length) return [];
  const has = (f, w, last) => { const list = plainQuery ? f.plain : f.raw; if (plainQuery) w = bare(w); return list.includes(w) ? 1 : last && list.some(x => x.startsWith(w)) ? .5 : 0; };
  const phrases = q.slice(1).map((w, i) => plainQuery ? ` ${bare(q[i])} ${bare(w)} ` : ` ${q[i]} ${w} `);
  return INDEX.rows.map(({ t, fields }) => {
    let score = 0, hits = 0;
    q.forEach((w, n) => {
      const best = Math.max(...fields.map(f => f.weight * has(f, w, n === q.length - 1)));
      if (best) hits++;
      score += best * INDEX.rare(w);
    });
    for (const f of fields) { const s = ` ${(plainQuery ? f.plain : f.raw).join(' ')} `; for (const p of phrases) if (s.includes(p)) score += f.weight; }
    if (t.name.toLowerCase() === query.trim().toLowerCase()) score += 100;
    if (LANGS.some(l => t[l].say.some(s => s.toLowerCase() === query.trim().toLowerCase()))) score += 50;
    return { t, score, hits };
  }).filter(r => r.hits >= q.length * .25 && r.hits).sort((a, b) => b.score - a.score).map(r => r.t);
}

const ASK = {
  vi: { fix: 'Sửa X', add: 'Thêm X', mend: 'Sửa giúp tôi chuyện này: X', check: 'Kiểm tra dự án của tôi về X', find: 'Kiểm tra dự án của tôi xem có bị X không', do: 'Làm giúp tôi: X', rule: 'Từ giờ, khi làm dự án này, làm theo cách sau về X', explain: 'Giải thích cho tôi X bằng lời thường, tôi không biết lập trình', style: 'Đổi giao diện sang kiểu X', kit: 'Dựng giao diện bằng X',
    hunt: ['Dự án của tôi đang gặp chuyện này: X.', 'Tìm nguyên nhân trước, chưa sửa gì. Xem giúp tôi: X.', 'Nói lại bằng lời thường: nguyên nhân là gì, bạn thấy bằng chứng ở đâu. Đề xuất cách sửa ít đụng chạm nhất, rồi chờ tôi đồng ý.', 'Tôi chưa kể mình đã làm gì và thấy gì, nên hỏi tôi trước khi bắt đầu.'],
    at: 'ở màn hình', now: 'Hiện tại', want: 'Mong muốn', and: ' và ', lack: { place: 'đặt ở màn hình nào', where: 'nó nằm ở màn hình nào', now: 'đang sai gì' }, unsaid: 'Tôi chưa nói X, nên hỏi tôi trước khi làm.', unsure: 'Có chỗ nào chưa rõ thì hỏi tôi trước khi làm.',
    end: {
      fix: 'Chỉ sửa đúng phần này, giữ nguyên các phần khác.',
      add: 'Làm theo kiểu dáng sẵn có của trang, không đổi các phần khác.',
      mend: 'Tìm ra nguyên nhân gốc trước và nói lại cho tôi bằng lời thường, rồi mới sửa. Chỉ sửa đúng chỗ gây lỗi.',
      check: 'Cho tôi biết bằng lời thường: hiện đang thế nào, chỗ nào chưa ổn, nên làm gì trước. Chưa sửa gì cho tới khi tôi đồng ý.',
      do: 'Trước khi làm, nói ngắn gọn bằng lời thường bạn sẽ làm gì và đụng tới những phần nào. Có nhiều cách thì nêu cách bạn khuyên và lý do. Chờ tôi đồng ý rồi mới làm.',
      rule: 'Nếu dự án có file hướng dẫn cho AI thì ghi các điều này vào đó, để lần sau vẫn nhớ.',
      explain: 'Lấy một ví dụ ngay trong dự án này, và cho tôi biết khi nào tôi cần để ý tới nó. Chỉ giải thích, chưa sửa gì.',
      style: 'Chỉ đổi vẻ ngoài, giữ nguyên nội dung và cách hoạt động. Chữ và nút phải luôn dễ đọc, dễ thấy. Làm thử một màn hình cho tôi xem trước khi làm tiếp.',
      kit: 'Trước khi làm, xem dự án đang dùng bộ giao diện nào. Nếu đã có bộ khác thì dừng lại hỏi tôi, đừng trộn hai bộ. Theo tài liệu chính thức của đúng phiên bản. Làm thử một màn hình cho tôi xem trước khi làm tiếp.' } },
  en: { fix: 'Fix the X', add: 'Add this: X', mend: 'Fix this for me: X', check: 'Check how my project handles X', find: 'Check whether my project has this problem: X', do: 'Do this for me: X', rule: 'From now on in this project, work this way on X', explain: 'Explain X to me in plain words, because I do not code', style: 'Restyle the interface as X', kit: 'Build the interface with X',
    hunt: ['My project has this problem: X.', 'Find the cause first and do not change anything yet. Check this for me: X.', 'Tell me in plain words what the cause is and where you see the evidence. Suggest the smallest fix, then wait for my OK.', 'I have not told you what I did and what I saw, so ask me before you start.'],
    at: 'on the screen', now: 'Right now', want: 'What I want', and: ' and ', lack: { place: 'which screen it goes on', where: 'which screen it is on', now: 'what is wrong' }, unsaid: 'I have not said X, so ask me before you start.', unsure: 'If anything is unclear, ask me before you start.',
    end: {
      fix: 'Change only this part and leave everything else as it is.',
      add: 'Match the existing look of the product and leave everything else as it is.',
      mend: 'Find the root cause first and tell me in plain words, then fix it. Change only what causes the problem.',
      check: 'Tell me in plain words how it works now, what is not right, and what to do first. Do not change anything until I agree.',
      do: 'Before you start, tell me briefly in plain words what you will do and which parts it touches. If there are several ways, say which one you recommend and why. Wait for my OK.',
      rule: 'If the project has an instructions file for AI, write these down there so they are remembered next time.',
      explain: 'Use an example from this project, and tell me when I need to care about it. Only explain, do not change anything.',
      style: 'Change only the look and keep the content and behavior as they are. Text and buttons must stay easy to read and see. Show me one screen first, before doing the rest.',
      kit: 'First check which interface kit this project already uses. If there is a different one, stop and ask me, and do not mix the two. Follow the official docs for the exact version. Show me one screen first, before doing the rest.' } },
};
// Khái niệm hoặc sự cố thì không "thêm mới" được, nên câu yêu cầu mở đầu khác.
const isConcept = t => ['layout-shift', 'overflow', 'accessibility', 'semantic-html', 'screen-reader', 'color-only', 'native-app', 'pwa', 'cross-platform', 'webview', 'app-review'].includes(t.id) || GROUPS.some(g => ['g-phia-sau', 'g-lam-san-pham', 'g-an-toan', 'g-voi-ai', 'g-tim-thay'].includes(g.id) && g.terms.includes(t));
// Phong cách áp dụng cho cả màn hình, không phải một món để sửa hay thêm.
const isStyle = t => GROUPS.some(g => g.id === 'g-phong-cach' && g.terms.includes(t));
// Bộ dựng sẵn là lựa chọn cho cả dự án, chọn trước khi làm.
const isKit = t => GROUPS.some(g => g.id === 'g-bo-dung-san' && g.terms.includes(t));
// Nhờ AI bằng kiểu câu nào. Kiểu đầu là kiểu hiện sẵn. Khái niệm không nằm trong ba danh sách dưới thì là thứ để kiểm tra rồi mới làm.
const WAYS = {
  mend: ['overflow', 'layout-shift', 'color-only', 'race-condition', 'merge-conflict', 'bug', 'regression', 'leaked-secret', 'injection', 'prompt-injection', 'technical-debt', 'hard-code'],
  rule: ['frontend', 'json', 'component', 'commit', 'branch', 'pull-request', 'framework', 'dependency', 'version-number', 'console-log', 'debugging', 'mock-data', 'mvp', 'acceptance-criteria', 'prompt', 'context-window', 'token', 'vibe-coding', 'ai-model', 'ai-agent', 'tool-use', 'plan-mode', 'subagent', 'hallucination', 'knowledge-cutoff'],
  do: ['native-app', 'pwa', 'cross-platform', 'webview', 'app-review', 'realtime', 'webhook', 'debounce', 'cron-job', 'domain-hosting', 'two-factor', 'repository', 'build', 'deploy', 'staging-production', 'rollback', 'automated-test', 'refactor', 'mcp', 'rules-file', 'rag', 'sitemap', 'redirect', 'open-graph', 'favicon', 'analytics', 'ab-test'],
};
const waysOf = t => isSign(t) ? ['hunt'] : isStyle(t) ? ['style'] : isKit(t) ? ['kit'] : !isConcept(t) ? ['fix', 'add'] : WAYS.mend.includes(t.id) ? ['mend', 'check', 'explain'] : WAYS.rule.includes(t.id) ? ['rule', 'explain'] : WAYS.do.includes(t.id) ? ['do', 'check', 'explain'] : ['check', 'do', 'explain'];
const wayOf = (t, act) => waysOf(t).includes(act) ? act : waysOf(t)[0];
// Ô nào hỏi được cho kiểu câu nào.
const FIELDS = { fix: ['where', 'now'], add: ['where'], mend: ['now'], check: ['now'], do: ['now'], rule: [], explain: [], hunt: ['now'], style: ['where'], kit: [] };
const ON_SCREEN = ['overflow', 'layout-shift', 'color-only', 'bug', 'regression']; // chuyện nhìn thấy được thì hỏi thêm ở màn hình nào
const fieldsOf = (t, act) => act === 'mend' && ON_SCREEN.includes(t.id) ? ['where', 'now'] : FIELDS[act];
// Khoá bị lộ thì phải thu hồi ngay, không đợi tìm nguyên nhân: thứ tự xử lý được chọn sẵn và câu kết khác.
const isUrgent = t => t.id === 'leaked-secret';
// Ngoài ra chỉ lời dặn cách làm việc mới chọn sẵn, vì nội dung của nó chính là các lựa chọn. Kiểu khác mà chọn sẵn thì AI sẽ sửa cả thứ người ta không nhờ.
const firstPicks = t => waysOf(t)[0] === 'rule' || isUrgent(t) ? t[LANG].knobs.map(() => 0) : [];
function buildRequest(t, { act, where = '', now = '', picks = [] } = {}) {
  act = wayOf(t, act);
  const a = ASK[LANG], tr = t[LANG], low = s => /^\p{Lu}{2}/u.test(s) ? s : s[0].toLowerCase() + s.slice(1); // chữ viết tắt như AI, CSS thì giữ nguyên chữ hoa
  if (act === 'hunt') return [a.hunt[0].replace(/\bX\b/, () => low(tr.name)), now.trim() && `${a.now}: ${now.trim()}`, a.hunt[1].replace(/\bX\b/, () => tr.ask), a.hunt[2] + (now.trim() ? '' : ` ${a.hunt[3]}`)].filter(Boolean).join('\n');
  const said = { where: where.trim(), now: now.trim() }, fields = fieldsOf(t, act), asks = f => fields.includes(f);
  const title = low(tr.title);
  const wants = act === 'explain' ? [] : tr.knobs.flatMap(([label, options], i) => options[picks[i]] ? [`- ${label}: ${options[picks[i]]}`] : []);
  const lacks = ['fix', 'add', 'mend'].includes(act) && !isUrgent(t) ? fields.filter(f => !said[f]).map(f => a.lack[act === 'add' ? 'place' : f]) : [];
  const open = a[act === 'check' && WAYS.mend.includes(t.id) ? 'find' : act].replace('X', () => `${t.name} (${title})`);
  return [
    `${open}${asks('where') && said.where ? ` ${a.at} ${said.where}` : ''}${act === 'rule' && wants.length ? ':' : '.'}`,
    asks('now') && said.now && `${a.now}: ${said.now}`,
    wants.length && (act === 'rule' ? '' : `${a.want}:\n`) + wants.join('\n'),
    a.end[act === 'mend' && isUrgent(t) ? 'do' : act] + (lacks.length ? ` ${a.unsaid.replace('X', () => lacks.join(a.and))}` : ['fix', 'add', 'mend'].includes(act) && !isUrgent(t) ? ` ${a.unsure}` : ''),
  ].filter(Boolean).join('\n');
}
