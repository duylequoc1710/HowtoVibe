// Chốt chặn riêng tư: repo này công khai, thứ gì đã đẩy lên thì coi như ai cũng đọc được, xoá sau không kịp.
//   node tools/privacy.mjs --install   bật trên máy này (một lần); từ đó mọi lần git push tự quét các lần lưu sắp đẩy
//   node tools/privacy.mjs <tệp>   quét một tệp, ví dụ bản nháp nội dung PR; dùng - để đọc từ ống lệnh
//   node tools/privacy.mjs --test  tự kiểm
// Tên dự án riêng không ghi ở đây. Lấy từ `gh` (mọi repo riêng tư của chủ) và tệp .git/private-names trên máy (mỗi dòng một tên, không bao giờ lên GitHub).
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, copyFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const RULES = [
  ['khoá hoặc mật khẩu', /\bsk-[\w-]{16,}|\bgh[pousr]_\w{20,}|\bgithub_pat_\w{20,}|\bAKIA[0-9A-Z]{16}\b|\bAIza[\w-]{30,}|\bxox[abps]-[\w-]{10,}|\bvc[a-z]_\w{20,}|BEGIN [A-Z ]*PRIVATE KEY|\beyJ[\w-]{20,}\.[\w-]{10,}/g],
  ['mật khẩu gán thẳng', /\b(?:password|passwd|secret|token|api[_-]?key)["']?\s*[:=]\s*["'][^"'\s]{12,}["']/gi],
  ['email', /[\w.+-]+@(?!(?:example\.(?:com|org)|email\.com|users\.noreply\.github\.com|anthropic\.com|github\.com)\b)[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}\b/gi],
  ['đường dẫn máy', /\/(?:Users|home)\/(?!\.\.\.|<)[\w.-]+/g],
];
const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 30 });
const DIR = () => git('rev-parse', '--path-format=absolute', '--git-common-dir').trim();
// Cài vào .git chứ không vào thư mục mã: nhánh cũ chưa có tệp này vẫn phải bị quét. Có bản mới trên main thì tự lấy.
const HOOK = `#!/bin/sh
d=$(git rev-parse --path-format=absolute --git-common-dir)
if git show origin/main:tools/privacy.mjs > "$d/privacy.new" 2>/dev/null; then mv "$d/privacy.new" "$d/privacy.mjs"; else rm -f "$d/privacy.new"; fi
exec node "$d/privacy.mjs" --push
`;

function names() {
  const file = DIR() + '/private-names';
  const list = existsSync(file) ? readFileSync(file, 'utf8').split('\n') : [];
  try {
    list.push(...JSON.parse(execFileSync('gh', ['repo', 'list', '--visibility', 'private', '--limit', '500', '--json', 'name'], { encoding: 'utf8', timeout: 15000, stdio: ['ignore', 'pipe', 'ignore'] })).map(r => r.name).filter(n => !/^HowtoVibe|claude-kit/.test(n)));
  } catch { console.error(list.length ? '⚠ Không hỏi được GitHub: chỉ quét các tên trong .git/private-names.' : '⚠ Không có gh và .git/private-names: CHƯA quét tên dự án riêng, phải tự đọc lại.'); }
  return [...new Set(list.map(s => s.trim()).filter(Boolean))];
}
export function scan(text, priv = []) {
  const rules = priv.length ? [...RULES, ['tên dự án riêng', new RegExp(`(?<![\\p{L}\\p{N}])(?:${priv.map(n => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?![\\p{L}\\p{N}])`, 'giu')]] : RULES;
  return rules.flatMap(([kind, re]) => [...new Set(text.match(re) || [])].map(hit => `${kind}: ${/khoá|mật khẩu/.test(kind) ? hit.slice(0, 8) + '…' : hit}`));
}

function test() {
  const bad = ['sk-' + 'a1'.repeat(12), 'password: "' + 'x'.repeat(14) + '"', 'ai.do@' + 'gmail.com', '/Users/' + 'ai-do/x', 'làm giống Dự-Án-Kín nhé', 'dự-án-kín'];
  const good = ['name@email.com', '327+a@users.noreply.github.com', 'token là gì', '/Users/<tên>', 'Dự-Án-Kíng', 'npm run task-list'];
  for (const s of bad) assert.ok(scan(s, ['Dự-Án-Kín']).length, `phải bắt: ${s}`);
  for (const s of good) assert.deepEqual(scan(s, ['Dự-Án-Kín']), [], `bắt nhầm: ${s}`);
  console.log('Ổn: chốt chặn tự kiểm đạt');
}

const [arg] = process.argv.slice(2), found = [];
if (arg === '--test') test();
else if (arg === '--install') {
  const hook = DIR() + '/hooks/pre-push';
  if (existsSync(hook) && !readFileSync(hook, 'utf8').includes('privacy.mjs')) throw Error(`${hook} đã có việc khác, ghép tay`);
  copyFileSync(fileURLToPath(import.meta.url), DIR() + '/privacy.mjs'); writeFileSync(hook, HOOK, { mode: 0o755 });
  console.log('Đã bật chốt chặn riêng tư trên máy này');
}
else if (arg === '--push') {
  const priv = names(), zero = /^0+$/;
  for (const line of readFileSync(0, 'utf8').split('\n').filter(Boolean)) {
    const [ref, sha, to] = line.split(' '); if (zero.test(sha)) continue;
    found.push(...scan(`${ref} ${to}`, priv).map(h => `tên nhánh: ${h}`));
    for (const c of git('rev-list', sha, '--not', '--remotes=origin').split('\n').filter(Boolean)) {
      // -m: lần merge cũng phải soi. Chỉ dòng thêm vào mới tính, để còn sửa được chỗ cũ.
      const text = git('show', '-m', '--format=%an %ae %cn %ce%n%B', '--unified=0', '--no-color', '--no-ext-diff', c);
      let at = 'lời nhắn', hunk = false; const by = {};
      for (const l of text.split('\n')) {
        if (l.startsWith('diff --git ')) { at = l.split(' b/').pop(); hunk = false; (by[at] ??= []).push(at); }
        else if (l.startsWith('@@')) hunk = true;
        else if (at === 'lời nhắn' || (hunk && l[0] === '+')) (by[at] ??= []).push(l);
      }
      for (const [f, ls] of Object.entries(by)) found.push(...scan(ls.join('\n'), priv).map(h => `${c.slice(0, 7)} ${f}: ${h}`));
    }
  }
} else if (arg) found.push(...scan(readFileSync(arg === '-' ? 0 : arg, 'utf8'), names()));
else { console.error('Cách dùng: xem đầu tệp tools/privacy.mjs'); process.exitCode = 2; }
if (found.length) { console.error(`✗ DỪNG, có ${found.length} chỗ không được công khai:\n` + [...new Set(found)].slice(0, 40).join('\n') + '\nBỏ khỏi chính lần lưu đó (sửa ở lần lưu sau là chưa đủ, lịch sử vẫn giữ), rồi đẩy lại.'); process.exitCode = 1; }
else if (arg && !['--test', '--install'].includes(arg)) console.log('Ổn: không thấy thông tin riêng tư');
