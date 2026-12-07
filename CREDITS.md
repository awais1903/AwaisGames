# AwaisGames — Credits & Licences

Every game on AwaisGames was written from scratch for this portal. No code,
artwork, audio or branding was copied from Poki or any other commercial games
portal, and no game is hotlinked — everything is self-hosted in this repo.

The *mechanics* of the classic games (Snake, Tetris-style falling blocks,
Breakout, Asteroids-style shooters, Minesweeper, Concentration, Simon-style
sequences, Tic-Tac-Toe, Pong, Connect Four, 2048-style sliding tiles,
Flappy-style one-tap flight, endless runners, vertical platform bouncing)
are long-standing, public game concepts that are not owned by any single
author. All implementations below are original code by AwaisGames.

## Original games — designed & built by AwaisGames
| Game | Folder | Notes |
|---|---|---|
| Stack Tower | `games/stack-tower/` | Original timing/stacking game: trimmed overhangs, perfect-drop combos, rising speed. © AwaisGames. |
| Color Rush | `games/color-rush/` | Original Stroop-effect rush game: ink-vs-word rounds, draining timer, streak bonuses. © AwaisGames. |
| Rapid Reflex | `games/rapid-reflex/` | Original 30-second reflex game: gold/star targets, bomb traps, combo multiplier. © AwaisGames. |
| Grapple Bot | `games/grapple-bot/` | Original grapple-swing game: pendulum hook physics, bounce pads, gold bolts, 4 hand-designed levels. Mechanic inspired by popular swing platformers; all code, art and levels original. © AwaisGames. |
| Wobble Wheels | `games/wobble-wheels/` | Original physics driving game: endless procedural hills, air control, coins, suspension bounce. Mechanic inspired by popular hill-balance drivers; all code and art original. © AwaisGames. |
| Trap Dash | `games/trap-dash/` | Original trick platformer: 5 castle halls with vanishing bridges, pop-up spikes and a runaway exit door. Mechanic inspired by popular "troll" platformers; all code, art and levels original. © AwaisGames. |
| Color Territory | `games/color-territory/` | Original territory-capture arena vs 3 AI bots: trail loops, flood-fill claiming, trail knockouts. Mechanic inspired by popular paper-style arena games; all code and art original. © AwaisGames. |
| Block Fit Puzzle | `games/block-fit-puzzle/` | Original drag-and-drop block puzzle: 8×8 board, line clears, ghost preview, combo bonuses. Mechanic inspired by popular block-drag puzzles; all code and art original. © AwaisGames. |

## Original implementations of classic concepts — code by AwaisGames
| Game | Folder | Concept origin |
|---|---|---|
| Neon 2048 | `games/neon-2048/` | Sliding-tile number merger (2048-style, 2014 web classic) |
| Snake | `games/snake/` | Snake (1970s arcade classic) |
| Block Stack | `games/block-stack/` | Falling-block row clearer (Tetris-style, 1984) |
| Flappy Wing | `games/flappy-wing/` | One-tap flap-through-pipes (2013 mobile classic) |
| Breakout Smash | `games/breakout/` | Paddle-and-bricks (Breakout-style, 1976) |
| Mine Sweeper | `games/minesweeper/` | Mine-grid deduction (Minesweeper-style, 1989) |
| Memory Match | `games/memory-match/` | Card-pair memory (Concentration, traditional card game) |
| Simon Glow | `games/simon-glow/` | Colour-sequence memory (Simon-style, 1978) |
| Tic Tac Toe | `games/tic-tac-toe/` | Noughts and crosses (ancient / traditional) |
| Space Rocks | `games/space-rocks/` | Asteroid shooter (Asteroids-style, 1979) |
| Pong Duel | `games/pong-duel/` | Paddle tennis (Pong-style, 1972) |
| Sky Hopper | `games/sky-hopper/` | Vertical platform bouncer (Doodle-Jump-style, 2009) |
| Desert Runner | `games/desert-runner/` | Endless runner with jump/duck (dino-runner style) |
| Neon Racer | `games/neon-racer/` | Lane-dodging traffic racer (classic vertical racers) |
| Connect Four | `games/connect-four/` | Four-in-a-row disc drop (1974 tabletop classic) |

## Portal
Portal design, tile artwork (inline SVG, flat colour) and all portal code:
© AwaisGames. The portal shell itself uses no libraries, fonts, trackers or
CDNs. The sausi-7 games below run on Phaser / Three.js builds that are
**vendored locally** under `lib/` (see "Libraries" below) — nothing is
loaded from a CDN, and the whole site still runs from static files.

## Games from sausi-7/games — MIT License

Eleven games are a curated selection from
[**sausi-7/games**](https://github.com/sausi-7/games) by Saurabh Singh,
used under the MIT License (full text below). The collection's other ~130
games were reviewed and not included (duplicates of concepts already on the
portal, unclear standalone behaviour, or oversized assets).

Integration notes (what AwaisGames changed, gameplay untouched):

- Phaser / Three.js are loaded from vendored copies in `lib/` instead of
  the original CDN links.
- Binary assets (images, music, sound effects, the Outfit font) are
  embedded in each game's `config.json` as base64 data URIs, because this
  repository is published with a text-only snapshot flow; the games
  themselves read them exactly as before.
- Background-music tracks were re-encoded to compact MP3 (one 3½-minute
  track trimmed to a 65-second loop) to keep the portal light; all sound
  effects are the originals.
- Two games were renamed to avoid other brands' trademarks: the source's
  "Crossy Road" appears here as **Road Hopper 3D**, and its "Pac-Man" as
  **Maze Chase**. The source's "level-devil" folder actually contains a
  tunnel flyer, so it appears under its own in-game title, **Tunnel Rush
  3D**. "Fruit Merge" is vegetable-themed (its own title screen says
  "Veggie Merge"), so it is listed as **Veggie Merge**.
- The giant shared menu-background image used by Bubble Shooter and
  Veggie Merge was resized/recompressed (1080×1920 PNG → 810×1440 JPEG).

| Portal game | Folder | Source in sausi-7/games | Tech |
|---|---|---|---|
| Road Hopper 3D | `games/road-hopper/` | `games/arcade/crossy-road` | Three.js r99 |
| Car Runner 3D | `games/car-runner-3d/` | `games/racing/car-race` | Three.js r159 |
| Tunnel Rush 3D | `games/tunnel-rush/` | `games/platformer/level-devil` | Three.js r152 |
| Chess | `games/chess/` | `games/board/chess` | Phaser 3.55.2 |
| Ludo | `games/ludo/` | `games/board/ludo` | Vanilla JS |
| Sudoku | `games/sudoku/` | `games/puzzle/sudoku` | Vanilla JS |
| Bubble Shooter | `games/bubble-shooter/` | `games/casual/bubble-shooter` | Phaser 3.60.0 |
| Veggie Merge | `games/veggie-merge/` | `games/casual/fruit-merge` | Phaser 3.90.0 |
| Maze Chase | `games/maze-chase/` | `games/arcade/pacman` | Phaser 3.60.0 |
| Penalty Shootout | `games/penalty-shootout/` | `games/sports/penalty` | Phaser 3.60.0 |
| Heads Football | `games/heads-football/` | `games/sports/football` | Vanilla JS / Canvas |

### MIT License (sausi-7/games)

```
MIT License

Copyright (c) 2026 Saurabh Singh

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Libraries (vendored under `lib/`)

| File | Library | Licence |
|---|---|---|
| `lib/phaser-3.55.2.min.js` | Phaser 3.55.2 | MIT — © Photon Storm Ltd |
| `lib/phaser-3.60.0.min.js` | Phaser 3.60.0 | MIT — © Photon Storm Ltd |
| `lib/phaser-3.90.0.min.js` | Phaser 3.90.0 | MIT — © Photon Storm Ltd |
| `lib/three-r99.min.js` | Three.js r99 | MIT — © Three.js authors |
| `lib/three-0.152.2.min.js` | Three.js r152 | MIT — © Three.js authors |
| `lib/three-0.159.0.min.js` | Three.js r159 | MIT — © Three.js authors |

Phaser is available at https://phaser.io (source:
https://github.com/phaserjs/phaser) and Three.js at https://threejs.org
(source: https://github.com/mrdoob/three.js); both are distributed under
the MIT License: permission is granted to use, copy, modify and distribute
the software, provided the copyright notice and permission notice are
included in all copies or substantial portions of the software; the
software is provided "as is", without warranty of any kind.
