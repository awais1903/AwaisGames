# Adding a game

## Folder layout

```text
games/my-new-game/
├── game.json
├── index.html
└── thumb.webp       # optional
```

The existing game collection is intentionally kept as independent HTML5 games. A game can keep its CSS and JavaScript inside `index.html`; when a game is upgraded, it can be split into `src/`, `styles/` and `assets/` within its own folder without changing the portal's registry contract.

## Metadata

Copy `games/_template/game.json` and set:

- `name`: player-facing title
- `cat`: one of `puzzle`, `racing`, `arcade`, `2player`, `3d`, `board`
- `desc`: concise, accurate game description
- `how`: instructions shown on the game page
- `controls`: actual controls supported by the game
- `diff`: `Easy`, `Normal` or `Hard`
- `trending`: editorial shelf flag, not live analytics
- `pick`: editor's pick flag
- `credit`: original work or source/licence attribution

## Build

```bash
npm run check
```

The build generates the homepage registry, game detail pages and sitemap. Review the game in desktop and mobile browsers after adding it.
