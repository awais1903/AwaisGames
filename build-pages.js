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
const FAVICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%237c3aed'/%3E%3Ccircle cx='24' cy='32' r='6' fill='%23fff'/%3E%3Cpath d='M42 24v16M34 32h16' stroke='%23fff' stroke-width='6' stroke-linecap='round'/%3E%3C/svg%3E";
const LOGO_SVG = `<svg class="logo-mark" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#7c3aed"/><circle cx="23" cy="34" r="6.5" fill="#fff"/><path d="M43 23v18M34 32h18" stroke="#fff" stroke-width="6.5" stroke-linecap="round"/><circle cx="47" cy="24" r="3" fill="#fde68a"/><circle cx="52" cy="38" r="3" fill="#6ee7b7"/></svg>`;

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
<link rel="icon" href="${FAVICON}">
<link rel="stylesheet" href="../assets/style.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body data-slug="${g.slug}">
<script>window.WG_BASE = "../";</script>
<header class="topbar">
  <a class="logo" href="../index.html" aria-label="AwaisGames home">${LOGO_SVG}<span class="logo-text">Awais<em>Games</em></span></a>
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
