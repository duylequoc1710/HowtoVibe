#!/bin/zsh
# tools/screens.sh <mẫu,mẫu> [phong cách,...|all] [wide|phone] [vi|en] -> in đường dẫn ảnh: mỗi phong cách một ô cho từng mẫu
# Ví dụ: tools/screens.sh shop,admin glassmorphism,bento-grid phone en
cd "${0:h}/.."; k=$1; s=${2:-all}; w=${3:-wide}; l=${4:-vi}; out="${OUT:-${TMPDIR:-/tmp}/howtovibe-shots}"; mkdir -p $out
[[ $s = all ]] && s=$(node -p "JSON.parse(require('fs').readFileSync('tools/plan.json'))['phong-cach'].join()")
f="$out/screens-${k//,/-}-$w-$l-$$.html"; site="file://${PWD// /%20}/site"; [[ $w = phone ]] && { cw=312 base=390 h=562 per=5 } || { cw=788 base=1040 h=485 per=2 }
n=$(( $(echo $s | tr ',' '\n' | wc -l) * $(echo $k | tr ',' '\n' | wc -l) ))
cat > $f <<H
<!DOCTYPE html><meta charset=utf-8><link rel=stylesheet href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600&display=swap"><link rel=stylesheet href="$site/style.css"><link rel=stylesheet href="$site/screens.css">
<body style="margin:8px;display:flex;flex-wrap:wrap;gap:8px;width:1600px"><script src="$site/kit.js"></script><script src="$site/screens.js"></script><script>
LANG='$l';for(const id of '$s'.split(','))for(const k of '$k'.split(',')){const d=document.createElement('div');d.style.width='${cw}px';d.innerHTML=styleScreen(id,k);document.body.append(d);const e=d.firstChild;e.classList.toggle('narrow',$base<600);e.style.setProperty('--z',$((cw-2))/$base)}</script>
H
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --user-data-dir="$out/chrome-screens-$$" --window-size=1616,$(( (n + per - 1) / per * (h + 8) + 16 )) --virtual-time-budget=4000 --screenshot="${f%.html}.png" "file://$f" >/dev/null 2>&1
rm -rf "$out/chrome-screens-$$" $f; echo "${f%.html}.png"
