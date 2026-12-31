// node tools/search-eval.mjs [--miss]  — đo tìm kiếm bằng câu tả viết mù (tools/queries.json)
import { readFileSync } from 'node:fs';
const read = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const { find, terms } = new Function(read('site/kit.js') + Object.keys(JSON.parse(read('tools/plan.json'))).map(g => { try { return read(`site/data/${g}.js`); } catch { return ''; } }).join('\n') + ';return {find,terms}')();
const have = new Set(terms().map(t => t.id)), q = JSON.parse(read('tools/queries.json'));
for (const l of ['vi', 'en']) {
  let n = 0, top1 = 0, top4 = 0, top12 = 0;
  for (const [id, both] of Object.entries(q)) if (have.has(id)) {
    const r = find(both[l]).findIndex(t => t.id === id); n++; top1 += r === 0; top4 += r >= 0 && r < 4; top12 += r >= 0 && r < 12;
    if (process.argv.includes('--miss') && (r < 0 || r >= 4)) console.log(l, id.padEnd(22), String(r).padStart(3), both[l], '->', find(both[l]).slice(0, 3).map(t => t.id).join(', '));
  }
  console.log(`${l}: ${n} câu, đúng ngay đầu ${Math.round(top1 / n * 100)}%, trong 4 kết quả ${Math.round(top4 / n * 100)}%, trong 12 kết quả ${Math.round(top12 / n * 100)}%`);
}
