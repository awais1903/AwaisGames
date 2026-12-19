# AwaisGames

AwaisGames is a dependency-light HTML5 game portal. The portal is built with plain HTML, CSS and JavaScript; each game is kept as an independent HTML5 project. The build process reads each game's `game.json` and generates the game registry, SEO landing pages and sitemap.

## Quick start

Requirements: Node.js 18 or newer.

```bash
npm run check
npm run dev
```

Open `http://localhost:4173`.

There are no runtime npm dependencies. Phaser and Three.js libraries used by games are kept in `lib/` and referenced by the game source files.

## Build and deploy

```bash
npm run build
npm run validate
```

Netlify is configured in `netlify.toml` to run `npm run check` and publish the repository root. Connect the GitHub repository to Netlify; no environment variables are required for the current static site.

## Source of truth

**Edit `games/<slug>/` to change a game.** Do not edit generated files by hand.

- `games/<slug>/index.html` — the actual playable game source. Some current games keep their HTML, CSS and JavaScript together in this file.
- `games/<slug>/game.json` — title, category, descriptions, controls and discovery flags.
- `games/<slug>/thumb.*` — optional game thumbnail (webp, jpg, jpeg, png or gif).

Run `npm run build` after changing game metadata or adding a game.

## Repository map

```text
AwaisGames/
├── index.html                 # Homepage
├── library.html               # Searchable game library
├── offline.html               # Offline/fallback page
├── package.json               # Build and validation commands
├── netlify.toml               # Netlify build configuration
├── build.js                   # Reads games/*/game.json and generates site data
├── build-pages.js             # Existing page-generation utility
├── games/                     # Source-of-truth game projects
│   ├── _template/             # Copy this when adding a game
│   ├── grapple-bot/
│   │   ├── game.json
│   │   └── index.html
│   ├── trap-dash/
│   ├── color-territory/
│   ├── wobble-wheels/
│   └── ...                    # One folder per game
├── game/                      # Generated SEO/game detail pages; do not hand-edit
├── assets/
│   ├── games-data.js          # Generated game registry
│   ├── home.js                # Homepage shelves and category rendering
│   ├── library.js             # Library/search behavior
│   ├── game-page.js           # Game detail page behavior
│   ├── site.js                # Shared profile, favorites, XP and tile systems
│   ├── style.css              # Base styles
│   ├── portal.css             # Portal theme
│   └── ...                    # Covers, logos, icons and category art
├── covers/                    # Existing cover artwork
├── lib/                       # Vendored game libraries (Phaser/Three.js)
├── scripts/
│   ├── serve.js               # Local preview server
│   └── validate-games.js      # Pre-deploy integrity checks
├── docs/                      # Developer documentation
├── sitemap.xml                # Generated sitemap
└── sw.js                      # Service worker
```

## Current game catalog

The build scans each game folder and creates a portal entry when both `index.html` and `game.json` exist. The repository supplied for this rebuild contained 26 playable game folders. Three folders (`sudoku`, `tunnel-rush`, `veggie-merge`) had no metadata file, so matching `game.json` files have been added and all 26 are now included in the generated catalog.

## Add a new game

1. Copy `games/_template/` to `games/my-new-game/`.
2. Put the playable game at `games/my-new-game/index.html`.
3. Add a thumbnail such as `games/my-new-game/thumb.webp` (optional).
4. Edit `games/my-new-game/game.json`.
5. Run `npm run check`.
6. Commit the source folder and generated outputs.

See [docs/ADDING-A-GAME.md](docs/ADDING-A-GAME.md).

## Important editing rule

The generated files are:
- `assets/games-data.js`
- `game/<slug>.html`
- `sitemap.xml`

Edit the source files under `games/` and run the build instead of hand-editing generated outputs.

## Player data and privacy

The current profile, XP, favorites and play history systems use browser local storage on the player's device. The current implementation does not require player accounts or send those profile details to a server.

## Publishing note

This repository is a static HTML5 portal. Individual CrazyGames submissions may need their own packaging, SDK integration, monetization setup and review. A successful Netlify build does not guarantee acceptance by any third-party game platform.
