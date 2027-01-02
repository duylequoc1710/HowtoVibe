// node tools/check.mjs [nhóm]  — kiểm cấu trúc dữ liệu, liên kết chéo và tìm kiếm. Thêm --links để gọi thử mọi nguồn.
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { pages } from './pages.mjs';
const read = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const plan = JSON.parse(read('tools/plan.json'));
const only = process.argv[2]?.startsWith('--') ? undefined : process.argv[2];
const groups = Object.keys(plan).filter(g => (!only || g === only) && existsSync(new URL(`../site/data/${g}.js`, import.meta.url)));
assert.ok(groups.length === (only ? 1 : Object.keys(plan).length), `Thiếu tệp nhóm, mới có: ${groups.join(', ') || 'không có'}`);
const kit = new Function(read('site/kit.js') + groups.map(g => read(`site/data/${g}.js`)).join('\n') + read('site/signs.js') + read('site/start.js') + ';return {START,find,SIGNS,signSlug,SIGNS_SLUG,GROUPS,LANGS,terms,buildRequest,related,waysOf,WAYS,isConcept,firstPicks,setLang:l=>LANG=l,slugOf}')();
const ids = new Set(Object.values(plan).flat()), errors = [];
const need = (ok, msg) => ok || errors.push(msg);
groups.forEach((g, i) => assert.deepEqual(kit.GROUPS[i].terms.map(t => t.id), plan[g], `${g}: thiếu hoặc sai thứ tự mục`));
for (const g of kit.GROUPS) for (const l of kit.LANGS) need(g[l]?.name && g[l]?.note, `${g.id}.${l}`);
const slugs = kit.GROUPS.map(g => new Set(kit.LANGS.map(l => kit.slugOf(g, l))));
for (const s of slugs.flatMap(x => [...x])) need(/^[a-z0-9-]+$/.test(s) && !ids.has(s) && slugs.filter(x => x.has(s)).length === 1, `địa chỉ chủ đề "${s}" trùng hoặc có ký tự lạ`);
if (!only) for (const id of Object.values(kit.WAYS).flat()) need(kit.terms().some(t => t.id === id && kit.isConcept(t)) && Object.values(kit.WAYS).flat().filter(x => x === id).length === 1, `WAYS trong kit.js: "${id}" không phải khái niệm hoặc bị ghi hai lần`);
for (const t of kit.terms()) {
  for (const l of kit.LANGS) {
    const tr = t[l]; kit.setLang(l);
    for (const k of ['title', 'def', 'root', 'like', 'when', 'trap']) need(typeof tr?.[k] === 'string' && tr[k].length > 3, `${t.id}.${l}.${k} trống`);
    need(tr.say.length >= 4, `${t.id}.${l}.say cần ít nhất 4 câu`);
    need(Object.keys(tr.not).length, `${t.id}.${l}.not trống`);
    for (const n of Object.keys(tr.not)) need(ids.has(n) && n !== t.id, `${t.id}.${l}.not trỏ tới "${n}" không có`);
    need(tr.knobs.length >= 1 && tr.knobs.every(([a, b]) => a && b.length >= 2), `${t.id}.${l}.knobs`);
    const html = t.demo(); need(html.length > 40 && !/undefined|NaN|\[object/.test(html), `${t.id}.${l}.demo lỗi`);
    need((html.match(/<(div|span|i|b)\b/g) || []).length === (html.match(/<\/(div|span|i|b)>/g) || []).length, `${t.id}.${l}.demo thẻ đóng mở lệch`);
    for (const act of kit.waysOf(t)) for (const picks of [[], kit.firstPicks(t), tr.knobs.map(() => 1)]) {
      const say = kit.buildRequest(t, { act, picks, where: 'A', now: 'B' });
      need(say.includes(t.name) && !/undefined|\baI\b|\bX\b(?! )/.test(say), `${t.id}.${l}: câu mẫu kiểu ${act} bị lỗi`);
    }
    need(!/—/.test(JSON.stringify(tr)), `${t.id}.${l} có dấu gạch dài`);
  }
  need(JSON.stringify(t.vi.knobs.map(k => k[1].length)) === JSON.stringify(t.en.knobs.map(k => k[1].length)), `${t.id}.knobs hai tiếng lệch nhau`);
  need(Object.keys(t.vi.not).join() === Object.keys(t.en.not).join(), `${t.id}.not hai tiếng lệch nhau`);
  const rel = kit.related(t).map(x => x.id); need(rel.length <= 6 && new Set(rel).size === rel.length && !rel.includes(t.id) && !rel.some(x => t.vi.not[x]), `${t.id}: hàng Liên quan lặp hoặc quá dài`);
  need(t.src.length >= 1 && t.src.every(([n, u]) => n && u.startsWith('https://')), `${t.id}.src`);
  for (const name of (t.frames || '').matchAll(/@keyframes\s+([\w-]+)/g)) need(name[1].startsWith(t.id), `${t.id}: keyframes "${name[1]}" phải bắt đầu bằng id`);
  need(!/#[0-9a-f]{3,8}\b/i.test((t.css || '').replace(/#fff\b/g, '')) || t.rawColor, `${t.id}: css có màu cứng, dùng biến --d-* (hoặc đặt rawColor:true nếu mục nói về màu)`);
}
if (!only) for (const m of read('site/app.js').matchAll(/\['\.[^']+', '([a-z-]+)'\]/g)) need(ids.has(m[1]), `màn hình mẫu trỏ tới ${m[1]}`);
// Trang Mới bắt đầu.
if (!only) {
  const S = kit.START, mine = S.path.flat();
  need(mine.every(id => ids.has(id)) && new Set(mine).size === mine.length, 'START.path trỏ tới mục không có hoặc lặp');
  for (const l of kit.LANGS) { kit.setLang(l); need(S[l].steps.length === S.path.length && S[l].pick.length === S.vi.pick.length && S[l].asks.length === S.vi.asks.length && !/—/.test(JSON.stringify(S[l])), `START.${l} lệch hoặc có dấu gạch dài`); for (const q of S[l].say) need(kit.find(q)[0] === S, `tìm "${q}" không ra trang Mới bắt đầu`); }
}
// Trang theo triệu chứng.
if (!only) {
  const taken = new Set([...ids, ...slugs.flatMap(x => [...x]), 'sau-lop', 'tat-ca', 'trieu-chung']);
  for (const x of [...[kit.START, ...kit.SIGNS].map(s => new Set([s.id, ...kit.LANGS.map(l => kit.signSlug(s, l))])), new Set(Object.values(kit.SIGNS_SLUG))]) for (const a of x) { need(/^[a-z0-9-]+$/.test(a) && !a.includes('-vs-') && !taken.has(a), `địa chỉ triệu chứng "${a}" trùng hoặc có ký tự lạ`); taken.add(a); }
  for (const s of kit.SIGNS) {
    for (const l of kit.LANGS) {
      const tr = s[l]; kit.setLang(l);
      need(tr.name && tr.def && tr.ask && !/[.]$/.test(tr.ask) && tr.look.length === 3 && tr.say.length >= 5, `${s.id}.${l} thiếu phần`);
      need(Object.keys(tr.why).length >= 3 && Object.keys(tr.why).every(id => ids.has(id)), `${s.id}.${l}.why trỏ tới mục không có`);
      need(kit.buildRequest(s, {}).includes(tr.ask) && !/—|undefined/.test(JSON.stringify(tr) + kit.buildRequest(s, {})), `${s.id}.${l} có dấu gạch dài hoặc câu mẫu lỗi`);
    }
    need(Object.keys(s.vi.why).join() === Object.keys(s.en.why).join() && !s.vi.now === !s.en.now, `${s.id} hai tiếng lệch nhau`);
    need(s.src.length >= 1 && s.src.every(([n, u]) => n && u.startsWith('https://')), `${s.id}.src`);
  }
}
if (process.argv.includes('--links')) {
  const urls = [...new Set([...kit.terms(), ...kit.SIGNS, kit.START].flatMap(t => t.src.map(s => s[1])))];
  for (let i = 0; i < urls.length; i += 12) await Promise.all(urls.slice(i, i + 12).map(async u => {
    try { const r = await fetch(u, { headers: { 'user-agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(20000) }); if (!r.ok) errors.push(`link ${r.status} ${u}`); } catch (e) { errors.push(`link lỗi ${u} ${e.name}`); }
  }));
}
// Tên lớp của trang mà lọt vào hình sẽ làm vỡ hình, nhất là trên điện thoại.
const pageClasses = new Set(read('site/style.css').replace(/\/\*[^]*?\*\//g, '').split('}').flatMap(r => (r.split('{').at(-2) || '').split(',')).map(x => x.trim().match(/^[^\s.]*\.([\w-]+)/)?.[1]).filter(c => c && !/^(scr|l\d|d|sel)$/.test(c)));
for (const t of kit.terms()) for (const c of new Set([...t.demo().matchAll(/class="([^"]*)"/g)].flatMap(m => m[1].split(/\s+/)))) need(!pageClasses.has(c), `${t.id}.demo: lớp "${c}" trùng với style.css, đặt tên khác`);
// Trang riêng của từng mục phải khớp dữ liệu hiện tại.
if (!only) {
  const made = pages(), at = f => new URL('../site/' + f, import.meta.url), stale = Object.keys(made).filter(f => !existsSync(at(f)) || read('site/' + f) !== made[f]);
  for (const l of kit.LANGS) if (existsSync(at(l))) stale.push(...readdirSync(at(l)).filter(d => d[0] !== '.' && d !== 'index.html' && !made[`${l}/${d}/index.html`]));
  need(!stale.length, `${stale.length} trang riêng đã cũ (${stale.slice(0, 3).join(', ')}…), chạy: node tools/pages.mjs`);
}
errors.forEach(e => console.log('✗', e));
console.log(errors.length ? `${errors.length} lỗi` : `Ổn: ${kit.terms().length} mục, ${kit.LANGS.length} ngôn ngữ`);
process.exitCode = errors.length ? 1 : 0;
