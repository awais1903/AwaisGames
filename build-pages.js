"use strict";
/* AwaisGames build step (no framework): reads the game registry out of the
   legacy assets/app.js, enriches it with platform metadata, and generates:
   - assets/games-data.js   (shared registry used by home / library / game pages)
   - game/<slug>.html       (one real static page per game)
   - sitemap.xml            (home + library + every game page)
   Run: node build-pages.js   */
const fs = require("fs");
const path = require("path");
const ROOT = __dirname;
const BASE = "https://awaisgames.netlify.app";

/* ---- extract the registry from assets/games-data.js (the source of truth;
   it was originally generated from the legacy portal data in app.js) ---- */
const dataSrc = fs.readFileSync(path.join(ROOT, "assets", "games-data.js"), "utf8");
const start = dataSrc.indexOf("const GAMES = ");
const end = dataSrc.indexOf("\n];", start);
if (start < 0 || end < 0) throw new Error("GAMES array not found in games-data.js");
const GAMES = JSON.parse(dataSrc.slice(start + "const GAMES = ".length, end + 2));

/* ---- platform metadata (descriptions/controls written for AwaisGames) ---- */
const META = {
  "neon-2048":      { diff:"Normal", pick:true,  best:"neon2048-best", controls:"Arrow keys · WASD · Swipe",
    desc:"Slide the numbered tiles, merge matching pairs and chase the legendary 2048 tile in this slick neon take on the classic number puzzle." },
  "snake":          { diff:"Normal", best:"snake-best", controls:"Arrow keys · WASD · Swipe · On-screen pad",
    desc:"The timeless arcade classic: steer the snake, eat the apples and grow longer and longer — just don't bite your own tail." },
  "block-stack":    { diff:"Normal", best:"blockstack-best", controls:"Arrow keys",
    desc:"Drop the falling blocks, rotate them into place and clear full rows before the stack reaches the top." },
  "flappy-wing":    { diff:"Hard", best:"flappy-best", controls:"Click · Tap · Spacebar",
    desc:"One tap, one flap. Thread your little bird through the pipe gaps and see how far your reflexes take you." },
  "breakout":       { diff:"Normal", best:"breakout-best", controls:"Mouse · Touch · Arrow keys",
    desc:"Bounce the ball off your paddle and smash through every brick in this fast, colourful brick-breaker." },
  "minesweeper":    { diff:"Hard", controls:"Mouse · Touch",
    desc:"A grid of hidden mines and only logic to protect you. Read the numbers, flag the danger and clear the whole board." },
  "memory-match":   { diff:"Easy", best:"memory-best", controls:"Mouse · Touch",
    desc:"Flip the cards two at a time and hunt down every matching pair in as few moves as you can." },
  "simon-glow":     { diff:"Normal", best:"simon-best", controls:"Mouse · Touch",
    desc:"Watch the colours light up, then repeat the sequence from memory as it grows one step longer every round." },
  "tic-tac-toe":    { diff:"Easy", controls:"Mouse · Touch",
    desc:"The classic noughts-and-crosses duel — beat the computer or pass-and-play with a friend on the same device." },
  "space-rocks":    { diff:"Normal", best:"rocks-best", controls:"Arrow keys · On-screen buttons",
    desc:"Pilot your ship through an asteroid field, blast the rocks apart and survive as long as you can." },
  "pong-duel":      { diff:"Normal", controls:"W/S and Arrow keys · Touch",
    desc:"Paddle tennis, the original arcade duel. Face the computer or challenge a friend on one keyboard — first to 7 wins." },
  "sky-hopper":     { diff:"Normal", best:"skyhopper-best", controls:"Arrow keys · Drag",
    desc:"Bounce from platform to platform and climb as high as you can in this cheerful vertical jumper." },
  "desert-runner":  { diff:"Normal", best:"desert-best", controls:"Spacebar · Tap · Arrow Up",
    desc:"Sprint across the desert, leap the cacti, and keep up as the run gets faster and faster." },
  "neon-racer":     { diff:"Normal", best:"racer-best", controls:"Arrow keys · Touch buttons",
    desc:"Weave through night traffic in a neon lane-dodger — near misses earn bonus points, but one crash ends the run." },
  "connect-four":   { diff:"Easy", controls:"Mouse · Touch",
    desc:"Drop your discs and be the first to line up four in a row — play against a friend or the computer." },
  "stack-tower":    { diff:"Hard", pick:true, best:"stack-best", controls:"Click · Tap · Spacebar",
    desc:"A sliding block, a steady hand and perfect timing: drop each floor cleanly and build the tallest tower you can." },
  "color-rush":     { diff:"Hard", pick:true, best:"colorrush-best", controls:"Mouse · Touch",
    desc:"The word lies — trust the ink! A Stroop-effect sprint that tests how fast your brain can pick the real colour." },
  "rapid-reflex":   { diff:"Normal", best:"reflex-best", controls:"Mouse · Touch",
    desc:"Thirty seconds, a screen full of targets and bombs hiding among them. How fast are your fingers, really?" },
  "road-hopper":    { diff:"Normal", controls:"Arrow keys · WASD · Swipe · On-screen pad",
    desc:"A real-3D voxel hopper: dodge the traffic, ride the logs and cross roads, rivers and rails without getting squashed." },
  "car-runner-3d":  { diff:"Normal", controls:"Arrow keys · Swipe",
    desc:"Real-3D traffic racing: change lanes at speed, grab the coins and hit your target before the clock runs out." },
  "tunnel-rush":    { diff:"Hard", pick:true, controls:"Arrow keys · WASD",
    desc:"Fly through a glowing tunnel in real 3D, steering between obstacle rings at ever-increasing speed." },
  "chess":          { diff:"Expert", pick:true, controls:"Mouse · Touch",
    desc:"Full chess against the computer — real rules, real tactics, and a checkmate waiting if you play well." },
  "ludo":           { diff:"Easy", controls:"Mouse · Touch",
    desc:"Race all four of your tokens around the board and home before three AI rivals — land on a rival to send it back." },
  "sudoku":         { diff:"Hard", controls:"Mouse · Touch · Number keys",
    desc:"Fill every row, column and 3×3 box with the numbers 1 to 9. Pure logic, no guessing — and a clock to beat." },
  "bubble-shooter": { diff:"Easy", controls:"Drag to aim · Release to shoot",
    desc:"Aim the cannon, match three or more bubbles of the same colour and pop your way to a clear board." },
  "veggie-merge":   { diff:"Easy", pick:true, controls:"Mouse · Touch",
    desc:"Drop vegetables into the box and watch pairs merge into bigger and bigger produce — just don't let it overflow." },
  "maze-chase":     { diff:"Normal", controls:"Arrow keys · On-screen buttons",
    desc:"Eat every dot in the maze and dodge the ghosts — or grab a power pellet and chase them instead." },
  "penalty-shootout":{ diff:"Easy", controls:"Mouse · Touch",
    desc:"Best of five from the penalty spot: pick your corner to shoot, then read the CPU's kicks and dive to save them." },
  "heads-football": { diff:"Normal", controls:"Arrow keys · Spacebar · Touch buttons",
    desc:"Big heads, one ball, sixty seconds. Outscore the computer in this bouncy little football duel." },
  "grapple-bot":    { diff:"Hard", pick:true, controls:"Hold mouse, touch or Spacebar to swing · Arrow keys to nudge",
    desc:"Swing from anchor to anchor with a grappling hook, snatch the gold bolts and reach the flag across 4 levels." },
  "wobble-wheels":  { diff:"Hard", controls:"D / Right arrow = gas · A / Left arrow = brake",
    desc:"Balance a wobbly truck over endless hills — gas and brake tilt you in the air, so whatever you do, never land on the roof." },
  "trap-dash":      { diff:"Expert", controls:"Arrow keys · Spacebar to jump",
    desc:"A platformer that cheats: bridges vanish, spikes pop up and even the exit door runs away. Reach it through 5 castle halls." },
  "color-territory":{ diff:"Normal", controls:"Arrow keys · WASD · Swipe",
    desc:"Leave your zone to draw a glowing trail, then loop back home to claim everything inside it. Biggest territory in 120 seconds wins." },
  "block-fit-puzzle":{ diff:"Normal", pick:true, controls:"Drag & drop · Touch",
    desc:"Drag chunky pieces onto the 8×8 board and blast full rows and columns clear — the game ends when no piece fits anywhere." },
};
/* Editorial ordering for the "Most Played" shelf (no counts are displayed). */
const POP = ["neon-2048","snake","road-hopper","flappy-wing","block-stack","chess","ludo","neon-racer","maze-chase","bubble-shooter","sudoku","desert-runner"];

GAMES.forEach((g, i) => {
  const m = META[g.slug];
  if (!m) throw new Error("Missing META for " + g.slug);
  g.desc = m.desc; g.controls = m.controls; g.diff = m.diff;
  if (m.pick) g.pick = true;
  if (m.best) g.best = m.best;
  g.added = i + 1;                       /* registry order = order games joined the portal */
  const p = POP.indexOf(g.slug);
  if (p >= 0) g.pop = p + 1;
  if (!g.credit) g.credit = "Original build · AwaisGames";
});

const CAT_LABEL = { puzzle:"Puzzle", racing:"Racing", arcade:"Arcade", "2player":"2 Player", "3d":"3D", board:"Board" };
const CATEGORIES = [
  { id:"all", label:"All Games" },
  { id:"3d", label:"3D Games" },
  { id:"puzzle", label:"Puzzle" },
  { id:"racing", label:"Racing & Cars" },
  { id:"arcade", label:"Classic Arcade" },
  { id:"board", label:"Board Games" },
  { id:"2player", label:"2 Player" },
];

/* ---- assets/games-data.js ---- */
const dataJs =
`"use strict";
/* AwaisGames game registry — generated by build-pages.js from the portal data.
   One entry per game; the homepage, library and game pages all render from this. */
const GAMES = ${JSON.stringify(GAMES, null, 1)};
const CATEGORIES = ${JSON.stringify(CATEGORIES)};
const CAT_LABEL = ${JSON.stringify(CAT_LABEL)};
const DIFFS = ["Easy","Normal","Hard","Expert"];
`;
fs.writeFileSync(path.join(ROOT, "assets", "games-data.js"), dataJs);

/* ---- game/<slug>.html pages ---- */
const esc = s => s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const LOGO_IMG = `<span class="logo-mark" role="img" aria-label="Awais Games logo"></span>`;

function gamePage(g){
  const url = `${BASE}/game/${g.slug}.html`;
  const title = `Play ${g.name} Online Free — AwaisGames`;
  const ld = {
    "@context":"https://schema.org","@type":"VideoGame",
    name:g.name, description:g.desc, genre:CAT_LABEL[g.cat],
    url:url, applicationCategory:"Game", operatingSystem:"Web browser",
    publisher:{"@type":"Organization","name":"AwaisGames"}
  };
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(g.desc)} Play it free on AwaisGames — no downloads, no sign-up.">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(g.desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(g.desc)}">
<link rel="icon" type="image/png" sizes="32x32" href="data:image/png;base64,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">
<link rel="apple-touch-icon" href="../assets/apple-touch-icon.png">
<link rel="stylesheet" href="../assets/style.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body data-slug="${g.slug}">
<script>window.WG_BASE = "../";</script>
<header class="topbar">
  <button class="nav-toggle" type="button" aria-label="Open menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" fill="none"/></svg></button>
  <a class="logo" href="../index.html" aria-label="AwaisGames home">${LOGO_IMG}<span class="logo-text">Awais<em>Games</em></span></a>
  <nav class="topnav" aria-label="Main">
    <a href="../index.html">Home</a>
    <a href="../library.html">Library</a>
  </nav>
  <span class="profile-slot" id="profileSlot"></span>
</header>

<div class="layout no-rail">
  <aside class="sidebar" aria-label="Sidebar">
    <a class="side-link" href="../index.html"><span class="si">🏠</span>Home</a>
    <a class="side-link" href="../index.html#trending"><span class="si">🔥</span>Trending</a>
    <a class="side-link" href="../index.html#most-played"><span class="si">⭐</span>Popular</a>
    <a class="side-link" href="../index.html#recent"><span class="si">🎁</span>New Releases</a>
    <a class="side-link" href="../library.html?cat=2player"><span class="si">👥</span>2 Player</a>
    <a class="side-link" href="../library.html?fav=1"><span class="si">❤️</span>Favorites</a>
    <button class="side-link" type="button" data-open-profile><span class="si">🏆</span>Achievements</button>
    <div class="side-sep"></div>
    <a class="side-link" href="../library.html"><span class="si">🎮</span>All Games</a>
    <a class="side-link" href="../offline.html"><span class="si">📴</span>Offline Games</a>
    <div class="challenge-card" id="challengeCard"></div>
    <p class="side-note">Your profile, favorites and XP are saved on this device only — no sign-up needed.</p>
  </aside>

<main class="game-main">
  <nav class="breadcrumb" aria-label="Breadcrumb">
    <a href="../index.html">Home</a> <span aria-hidden="true">›</span>
    <a href="../library.html">Library</a> <span aria-hidden="true">›</span>
    <a href="../library.html?cat=${g.cat}">${CAT_LABEL[g.cat]}</a> <span aria-hidden="true">›</span>
    <span aria-current="page">${esc(g.name)}</span>
  </nav>

  <h1 class="game-title">${esc(g.name)}</h1>
  <div class="game-meta">
    <span class="meta-chip">${CAT_LABEL[g.cat]}</span>
    <span class="meta-chip diff-${g.diff.toLowerCase()}">${g.diff}</span>
    ${g.trending ? '<span class="meta-chip hot">Trending</span>' : ""}
    <span class="meta-credit">${esc(g.credit)}</span>
  </div>

  <div class="stage" id="stage">
    <iframe id="gameFrame" title="${esc(g.name)} — playable game" src="../games/${g.slug}/index.html" allow="fullscreen" allowfullscreen></iframe>
  </div>
  <div class="stage-bar">
    <button class="sbtn fav" id="btnFav" aria-pressed="false" aria-label="Save to favorites">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.9-10-9.3C.4 8.6 2.3 5 5.7 5c2 0 3.4 1.1 4.3 2.4h4C15 6.1 16.4 5 18.4 5c3.4 0 5.3 3.6 3.6 6.7C19.5 16.1 12 21 12 21z" transform="scale(.92) translate(1,0)"/></svg>
      <span>Favorite</span>
    </button>
    <button class="sbtn" id="btnRestart">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.6M20 3v5h-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span>Restart</span>
    </button>
    <button class="sbtn" id="btnFull">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span>Fullscreen</span>
    </button>
    <a class="sbtn" href="../games/${g.slug}/index.html" target="_blank" rel="noopener">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M9 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span>Open full page</span>
    </a>
  </div>

  <section class="game-about">
    <h2>About ${esc(g.name)}</h2>
    <p>${esc(g.desc)}</p>
    <h2>How to play</h2>
    <p>${esc(g.how)}</p>
    <div class="about-grid">
      <div><h3>Controls</h3><p>${esc(g.controls)}</p></div>
      <div><h3>Difficulty</h3><p>${g.diff} — set for this game in the AwaisGames registry.</p></div>
      <div><h3>Category</h3><p><a href="../library.html?cat=${g.cat}">${CAT_LABEL[g.cat]} games</a></p></div>
    </div>
  </section>

  <section class="section">
    <div class="section-head"><h2>Related games</h2><span>More ${CAT_LABEL[g.cat]} and similar picks</span></div>
    <div class="grid" id="relatedGrid"></div>
  </section>
</main>
</div>

<footer class="footer">
  <p><strong>AwaisGames</strong> — a small, free game portal. Every game here is an original or openly-licensed build that runs fully in your browser. See <a href="../CREDITS.md">CREDITS.md</a> for sources and licences.</p>
  <p class="footer-links"><a href="../index.html">Home</a> · <a href="../library.html">Library</a></p>
</footer>

<div class="toast" id="toast" hidden></div>
<script src="../assets/games-data.js"></script>
<script src="../assets/site.js"></script>
<script src="../assets/game-page.js"></script>
</body>
</html>
`;
}

fs.mkdirSync(path.join(ROOT, "game"), { recursive:true });
for (const g of GAMES) fs.writeFileSync(path.join(ROOT, "game", g.slug + ".html"), gamePage(g));

/* ---- sitemap.xml ---- */
const urls = [
  { loc: BASE + "/", freq:"weekly", pri:"1.0" },
  { loc: BASE + "/library.html", freq:"weekly", pri:"0.9" },
  ...GAMES.map(g => ({ loc:`${BASE}/game/${g.slug}.html`, freq:"monthly", pri:"0.8" })),
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${u.loc}</loc><changefreq>${u.freq}</changefreq><priority>${u.pri}</priority></url>`).join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemap);

console.log(`games-data.js, ${GAMES.length} game pages and sitemap (${urls.length} URLs) written.`);
