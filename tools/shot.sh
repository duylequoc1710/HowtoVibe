#!/bin/zsh
# tools/shot.sh <nhóm> [mốc ms=2700] [vi|en] [light|dark] -> in ra đường dẫn ảnh chụp toàn bộ hình của nhóm tại mốc thời gian đó
cd "${0:h}/.."; g=$1; t=${2:-2700}; l=${3:-vi}; c=${4:-light}; out="${OUT:-${TMPDIR:-/tmp}/howtovibe-shots}"; mkdir -p $out
f="$out/sheet-$g-$l-$t-$c.html"; site="file://${PWD// /%20}/site"
cat > $f <<H
<!DOCTYPE html><html data-theme="$c"><meta charset=utf-8><link rel=stylesheet href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600&display=swap"><link rel=stylesheet href="$site/style.css"><link rel=stylesheet href="$site/demo.css">
<style>body{display:grid;grid-template-columns:repeat(4,320px);gap:14px;padding:14px;width:1350px}p{font-size:12px}.pic{aspect-ratio:auto;width:320px;height:200px}</style><body>
<script src="$site/kit.js"></script><script src="$site/data/$g.js"></script><script>
LANG='$l';const s=document.createElement('style');s.textContent=terms().map(t=>'.d-'+t.id+'{'+(t.css||'')+'}'+(t.frames||'')).join('');document.head.append(s);
document.body.innerHTML=terms().map(t=>'<div><div class="pic"><div class="d d-'+t.id+'">'+t.demo()+'</div></div><p>'+t.id+'</p></div>').join('');
const go=()=>document.getAnimations().forEach(a=>{a.pause();a.currentTime=$t});go();setTimeout(go,300);</script></body></html>
H
n=$(grep -c "^      id: '" site/data/$g.js); h=$(( ((n + 3) / 4) * 248 + 30 ))
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --user-data-dir="$out/chrome-$g-$$" --window-size=1350,$h --virtual-time-budget=4000 --screenshot="${f%.html}.png" "file://$f" >/dev/null 2>&1
rm -rf "$out/chrome-$g-$$"; echo "${f%.html}.png"
