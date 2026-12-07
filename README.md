# AwaisGames

A free, Poki-style game portal: a colourful tile grid of instant-play games
that run entirely in the browser. No build step, no frameworks, no trackers —
plain HTML/CSS/JS, deployed as static files (e.g. Netlify publish directory
= repo root).

## What's inside
- `index.html` + `assets/` — the portal: live search, category chips,
  Trending / 3D Games / Puzzle / Racing & Cars / Classic Arcade / Board Games / 2 Player sections,
  and a full-screen in-page player (games load only when a tile is tapped).
- `games/<slug>/index.html` — 34 self-contained games. 23 are AwaisGames'
  own builds (15 original implementations of classic concepts + 8
  originals: Stack Tower, Color Rush, Rapid Reflex, Grapple Bot,
  Wobble Wheels, Trap Dash, Color Territory, Block Fit Puzzle); 11 more are a curated
  selection from the MIT-licensed
  [sausi-7/games](https://github.com/sausi-7/games) collection, including
  three real-3D titles. Each works standalone, on touch and keyboard.
- `lib/` — vendored Phaser (3.55.2 / 3.60.0 / 3.90.0) and Three.js
  (r99 / r152 / r159) builds used by the sausi-7 games, so nothing loads
  from a CDN.
- `CREDITS.md` — sources and licences for every game.
- `sitemap.xml`, `robots.txt` — SEO basics (update the domain in both if
  the site is deployed somewhere other than awaisgames.netlify.app).

## Design rules
Flat solid colours only (no gradient backgrounds), flat SVG tile art,
responsive from phone to desktop.
