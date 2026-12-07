# AwaisGames

A free, Poki-style game portal: a colourful tile grid of instant-play games
that run entirely in the browser. No build step, no frameworks, no trackers —
plain HTML/CSS/JS, deployed as static files (e.g. Netlify publish directory
= repo root).

## What's inside
- `index.html` + `assets/` — the portal: live search, category chips,
  Trending / Puzzle / Racing & Cars / Classic Arcade / 2 Player sections,
  and a full-screen in-page player (games load only when a tile is tapped).
- `games/<slug>/index.html` — 18 self-contained games (15 original
  implementations of classic concepts + 3 AwaisGames originals:
  Stack Tower, Color Rush, Rapid Reflex). Each works standalone, on touch
  and keyboard, with best scores saved in `localStorage`.
- `CREDITS.md` — sources and licences for every game.
- `sitemap.xml`, `robots.txt` — SEO basics (update the domain in both if
  the site is deployed somewhere other than awaisgames.netlify.app).

## Design rules
Flat solid colours only (no gradient backgrounds), flat SVG tile art,
responsive from phone to desktop.
