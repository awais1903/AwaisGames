# Repository structure and file ownership

| Path | Ownership | Purpose |
|---|---|---|
| `index.html` | Source | Portal homepage shell |
| `library.html` | Source | Browse/search page shell |
| `assets/home.js` | Source | Homepage content rendering |
| `assets/library.js` | Source | Library filters and search |
| `assets/site.js` | Source | Shared profile and portal helpers |
| `assets/game-page.js` | Source | Generated game detail page behavior |
| `assets/style.css` | Source | Shared base styles |
| `assets/portal.css` | Source | Portal-specific theme |
| `games/<slug>/index.html` | Source | Playable game |
| `games/<slug>/game.json` | Source | Game metadata |
| `games/<slug>/thumb.*` | Source | Optional cover thumbnail |
| `assets/games-data.js` | Generated | Registry consumed by portal scripts |
| `game/<slug>.html` | Generated | SEO/detail page for each game |
| `sitemap.xml` | Generated | Search-engine sitemap |
| `lib/` | Vendor | Local Phaser/Three.js distributions |
| `scripts/` | Source | Local server and validation tooling |

## How to find something

- Homepage hero/shelves: `assets/home.js` and `index.html`.
- Portal appearance: `assets/portal.css` and `assets/style.css`.
- A game's gameplay: `games/<slug>/index.html`.
- A game's title/category/description: `games/<slug>/game.json`.
- Player XP/favorites/history: `assets/site.js`.
- Game detail layout: `build.js` (the page template) and `assets/game-page.js`.
- Search and category filters: `assets/library.js`.
