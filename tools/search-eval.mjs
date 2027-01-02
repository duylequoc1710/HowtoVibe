// node tools/search-eval.mjs [--miss]  — đo tìm kiếm bằng câu tả viết mù (tools/queries.json), rồi bằng câu kể chuyện hỏng (tools/queries-signs.json)
import { readFileSync } from 'node:fs';
const read = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const { find, terms, signs } = new Function(read('site/kit.js') + Object.keys(JSON.parse(read('tools/plan.json'))).map(g => { try { return read(`site/data/${g}.js`); } catch { return ''; } }).join('\n') + read('site/signs.js') + read('site/start.js') + ';return {find,terms,signs}')();
const have = new Set(terms().map(t => t.id)), q = JSON.parse(read('tools/queries.json'));
for (const l of ['vi', 'en']) {
  let n = 0, top1 = 0, top4 = 0, top12 = 0;
  for (const [id, both] of Object.entries(q)) if (have.has(id)) {
    const r = find(both[l]).findIndex(t => t.id === id); n++; top1 += r === 0; top4 += r >= 0 && r < 4; top12 += r >= 0 && r < 12;
    if (process.argv.includes('--miss') && (r < 0 || r >= 4)) console.log(l, id.padEnd(22), String(r).padStart(3), both[l], '->', find(both[l]).slice(0, 3).map(t => t.id).join(', '));
  }
  console.log(`${l}: ${n} câu, đúng ngay đầu ${Math.round(top1 / n * 100)}%, trong 4 kết quả ${Math.round(top4 / n * 100)}%, trong 12 kết quả ${Math.round(top12 / n * 100)}%`);
}
const hurt = JSON.parse(read('tools/queries-signs.json'));
for (const l of ['vi', 'en']) {
  const ranks = signs().flatMap(s => (hurt[s.id]?.[l] || []).map(x => { const r = find(x).findIndex(t => t.id === s.id); if (process.argv.includes('--miss') && (r < 0 || r >= 4)) console.log(l, s.id, r, '->', find(x).slice(0, 3).map(t => t.id).join(', ')); return r; }));
  const share = f => Math.round(ranks.filter(f).length / ranks.length * 100);
  console.log(`${l}: ${ranks.length} câu kể chuyện hỏng, đúng ngay đầu ${share(r => r === 0)}%, trong 4 kết quả ${share(r => r >= 0 && r < 4)}%`);
}
