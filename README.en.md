# HowtoVibe

**Describe it in everyday words and get the right name.** A visual dictionary of interfaces, websites and apps, for people who build with AI but do not code.

### [Open HowtoVibe](https://howtovibe.vercel.app/) · [Đọc bằng tiếng Việt](README.md)

[![HowtoVibe home page: describe "box covering the whole screen", get the name Modal and a sentence for your AI](docs/images/home.png)](https://howtovibe.vercel.app)

The site opens in Vietnamese the first time. Choose **EN** at the top right to switch, and it remembers your choice.

## Why it exists
You see something on a screen and want your AI to fix it, but you do not know what it is called. You write "that box thing that shows up" and the AI changes something else.

With the right name, the AI understands you. HowtoVibe takes you from a description to the name, and explains how the thing works so you can say it yourself next time.

## How to use it
1. **Describe what you see** in plain words: "greyed out button", "grey blocks while loading".
2. **Get the right name**, with a moving picture and an explanation.
3. **Copy the ready-made sentence** for your AI, or adjust a few choices first.

## What each entry gives you
- **A moving picture** with a frame around the thing being named.
- **What is really going on:** what it is, why it exists and how it works, with an everyday comparison.
- **When to use it** and the **common mistake**.
- **A sentence for your AI** that you can adjust to your own screen.
- **Original sources**, so you can check for yourself.

[![The Modal entry: name, explanation and a picture of a delete confirmation box](docs/images/entry.png)](https://howtovibe.vercel.app/en/modal/)

Not sure which of two similar things you mean? Put them side by side, for example [Modal or Popover](https://howtovibe.vercel.app/en/modal-vs-popover/).

## 275 entries in 18 topics
| Topic | Entries | Examples |
|---|---|---|
| Layout | 17 | Grid, Padding, Sticky |
| Look | 19 | Font weight, Contrast, Dark mode |
| Interface styles | 10 | Flat design, Glassmorphism, Bento grid |
| Ready-made interface kits | 10 | Bootstrap, Tailwind CSS, shadcn/ui |
| Content blocks | 16 | Card, Table, Badge |
| Buttons and inputs | 20 | Button, Toggle switch, Date picker |
| Navigation | 14 | Navbar, Tabs, Breadcrumb |
| Things that pop up | 12 | Modal, Tooltip, Toast |
| States | 14 | Hover, Disabled, Skeleton |
| Motion and gestures | 18 | Fade, Easing, Swipe |
| Usable by everyone | 12 | Alt text, Screen reader, Touch target |
| Common flows | 14 | Onboarding, Checkout, Paywall |
| Phone apps | 12 | Push notification, Deep link, Safe area |
| Behind the screen | 24 | API, Database, Cache |
| Safety and data | 12 | Backup, HTTPS, Leaked secret |
| How products get made | 27 | Commit, Deploy, Bug |
| Working with AI | 12 | AI agent, MCP, Hallucination |
| Getting found and measuring | 12 | SEO, Sitemap, Analytics |

## Free and private
- Free to use, no account, no ads.
- The site collects no visitor data. Only the font is loaded from Google Fonts.
- Vietnamese and English, light and dark, and a button that stops all motion.

## How accurate is it
The entries were written with AI, then checked against the sources by a separate AI that did not write them. Every entry links to its sources. If something looks wrong or unclear, please [tell the author](https://github.com/duylequoc1710/HowtoVibe/issues).

## License
[MIT](LICENSE): use, change and share both the code and the content, commercially too, as long as you keep the copyright notice.

## For developers
A static site with no libraries and no build step. Preview it with `python3 -m http.server 4817 --directory site`. Notes on the code, in Vietnamese, are in [README.md](README.md#dành-cho-người-phát-triển).
