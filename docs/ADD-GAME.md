# Add a New Game to AwaisGames

1. Copy `games/_template/` to `games/<your-slug>/`
   (slug = lowercase, hyphens, e.g. `games/sky-racer/`).
2. Put the playable HTML5 game in `games/<your-slug>/index.html`.
   Keep it self-contained; no external trackers.
3. Fill `games/<your-slug>/game.json`: name, `cat`
   (`arcade`, `puzzle`, `racing`, `board`, `2player`, `3d`),
   description, controls, difficulty.
4. Add a cover thumbnail `covers/<your-slug>.jpg` (square-ish, ~512x512).
5. Run the build from the repo root:
   `node build.js`
   This regenerates `assets/games-data.js`, creates `game/<your-slug>.html`,
   and adds the game to `sitemap.xml`.
6. Check locally: home page shelf, `library.html` search, and
   `game/<your-slug>.html` play page (desktop + mobile width).
7. Commit + push to `main`. Netlify deploys automatically.
8. Verify live: homepage, library, the new game page, and that no asset
   link is broken.

Rules: original games only (no copied games), no fake ratings,
admin/owner entries never linked from the public frontend.
