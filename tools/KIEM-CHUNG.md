# Independent fact check

You did not write these entries. The people who will read them have no technical background and cannot notice a mistake, so you are the last line of defence. Read `tools/HUONG-DAN.md` for the format and voice.

For every entry in your groups:
1. Open each `src` with WebFetch. It must load, be about this term, and support the text. Replace a source that is dead, empty (JavaScript-only), off-topic or generic with a better official page that you opened.
2. Judge `def`, `root`, `like`, `when`, `trap`, `not` and `knobs` in BOTH languages as a sceptical senior engineer and designer. Look for: false statements, absolute claims that are only usually true, invented numbers, a comparison that teaches the wrong mechanism, advice that would harm accessibility, security or data, a wrong first-option default, Vietnamese and English that disagree, two entries that contradict each other.
3. Look at the drawing (`tools/shot.sh <group> 2700 vi`, then Read the PNG): does it show the term itself and not a neighbour concept? Is the blue frame on the right thing?
4. Read the Vietnamese aloud in your head: fix stiff, translated-sounding or unclear sentences, and jargon that is not explained. Fix spelling and diacritics.

Fix problems directly in `site/data/<group>.js`, with the smallest change that makes it right. Leave good text alone; do not restyle. Edit only the groups assigned to you. Do not use browser tools, do not publish.
Finish with `node tools/check.mjs <group> --links` printing "Ổn" for each group (a 403 from a site that blocks scripts is acceptable if you did read it with WebFetch).

Report under 250 words: number of entries checked; a list `id: what was wrong -> what it says now` for factual corrections only; number of sources replaced; anything still doubtful that you could not settle.
