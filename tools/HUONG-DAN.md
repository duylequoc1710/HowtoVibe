# Writing entries for "HowtoVibe"

A free visual dictionary (Vietnamese + English) for people who build software with AI but have no design or coding background. They see something on a screen, do not know its name, and waste time and tokens describing it wrongly. Each entry teaches the ROOT of the thing: what it is, why it exists, how it really works, in words a shop owner understands. It is not a prompt or component library.

The reader cannot check facts. Accuracy is your responsibility.

## Files
- Gold standard to imitate for tone, length and drawing quality: `site/data/hien-len.js` (read it fully first).
- Helpers: `site/kit.js` (icons in PATHS, `win`, `phone`, `ln`, `ptr`, `hand`, `ic`, `_`). Drawing classes: `site/demo.css`.
- Full list of ids and their order: `tools/plan.json`. Write exactly your ids, in that order, one file per group `site/data/<group>.js`.
- Touch ONLY your own data files. Do not edit kit.js, demo.css, app.js, style.css or other groups.

## Entry fields
`id`, `name` (the English term a developer would say, e.g. "Loading spinner"), then `vi:{}` and `en:{}` with the same keys, then `src`, `demo`, `css`, optional `frames`.
Per language:
- `title` plain-language name, 2-6 words, sentence case.
- `def` what you see, 1-2 sentences, no jargon.
- `root` 2-3 sentences: why it exists and what is really happening underneath. This is the heart of the entry.
- `like` one everyday comparison that is actually true to the mechanism.
- `when` when to use it (for concepts: when you run into it).
- `trap` one common mistake and its consequence.
- `say` 5-9 phrases a layperson would type when they do NOT know the name: how it looks, where it is, what happens, what is wrong ("chữ bị dính sát mép"). Include common synonyms in the last ones. Each language has its own natural phrases, not translations.
- `not` 1-3 easily confused ids from plan.json, each with one sentence on the difference. Same ids in both languages.
- `knobs` 1-3 decisions the person should state when asking an AI, each `[label, [2-3 options]]`; first option is the sensible default (preselected only for entries about how the AI should work). A new concept entry starts as "check my project"; if it is a problem, a working habit or something to set up, add its id to `WAYS` in `kit.js`. Same shape in both languages. Options are lowercase fragments that read well after "Label: ".
- `src` 1-2 `[label, https url]` pages you actually opened with WebFetch in this session and that support your text. Prefer MDN, W3C/WAI, web.dev, Material Design, Apple HIG, NN/g, GitHub Docs, git-scm, official docs. No blogs of unknown origin, no Wikipedia unless nothing better exists. If a page is JavaScript-only and comes back empty, choose another source. If a source contradicts what you believed, the source wins.

## Symptoms (`site/signs.js`)
For people who say "it is broken" and do not know a name yet. One object per symptom, ordered like the list page. Same sourcing, voice and fact-check rules as entries; no drawing.
- `id` is the English address, `vi.slug` the Vietnamese one. Both are shared links: never change them.
- `name` what happened, in the person's words. `def` what they see, one sentence.
- `now` only when waiting makes it worse (lost data, leaks, a stolen key). One or two safe steps.
- `look` exactly 3 checks a person can do without code. Say what each result means. Nothing that deletes, charges or shows a secret.
- `why` 3-5 `{entry id: how that causes this symptom}`, same ids in both languages.
- `ask` what the AI should look at, a fragment that follows "Xem giúp tôi: " / "Check this for me: ", no final full stop. Forbid the tempting wrong fix when there is one.
- `say` 12 or more phrases an annoyed shop owner would type. Do not read `tools/queries-signs.json`.

## Voice
Vietnamese: natural, everyday, the way a patient colleague talks; keep English technical terms (owner's rule): server, file, icon, form, modal, branch, merge, request, database, code, font, environment variable, not máy chủ, tệp, biểu tượng, hộp thoại, nhánh. Everyday Vietnamese is for explaining: the short `title` gloss, `like`, the phrases in `say`, a symptom's `name` and `def`, or a gloss in brackets where a word first matters. Not a word-for-word translation of the English, and no stiff textbook phrasing. English: plain and equally natural. No em dashes, no emoji, no exclamation marks, no "không chỉ... mà còn", no hype. State numbers only if a source supports them or they are clearly a suggestion ("khoảng 0,3 giây").

## Drawing (`demo`)
A 320x200 canvas showing a believable miniature interface, monochrome. The blue selection frame is the only colour and marks exactly the thing the term names: add class `sel` to that element (not on an element with overflow hidden; wrap it). One or two `.sel` per drawing, all parts of a frame inside the canvas (it extends 5px outwards).
- `demo` is a function returning HTML; all text through `_('tiếng Việt', 'English')`. Few words, and both languages must fit.
- Colours only through `var(--d-*)` (bg line ink mute fill key onkey bad good) and `var(--sel)`, so dark mode works. If the entry is about colour itself you may use raw colours and set `rawColor: true`.
- `css` is nested automatically under `.d-<id>`; write plain rules like `.box{...}`. Keyframes go in `frames` and their names start with the id.
- Shared 5 second rhythm: before (0-28%), after (34-88%), back. Use `t-show t-hide t-move t-open t-late t-type t-spin t-pulse t-press` with `--dx --dy --s --w`. The resting state with no animation must show the "after" picture, because reduced-motion users see that. Animate transform and opacity, avoid layout properties.
- The picture must explain the idea by itself, without the caption: show cause and effect, before and after, or a labelled part. Abstract ideas (API, commit, token) need a concrete little scene, not boxes with the term's name written in them. Vary the scenes; do not make every drawing the same window.
- No emoji, no text below 10px, nothing overlapping or cut off by accident.

## Verify before you finish
1. `node tools/check.mjs <group>` must print "Ổn".
2. `tools/shot.sh <group> 2700 vi` prints a PNG path; open it with Read and look at every drawing. Repeat at `600 vi` (the before state), `2700 en`, and `2700 vi dark`. Fix anything cut off, overlapping, unreadable, or unclear, then look again.
3. Re-read every `root`, `like` and `trap` once as a sceptical senior engineer/designer and fix anything that is not strictly true.
Do not use any browser tools. Do not publish or start servers.

Final report, under 150 words: entries done, anything you were unsure about factually (id + what), any icon or helper you missed. Do not paste content back.
