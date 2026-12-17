"use strict";
/* AwaisGames homepage: featured hero + registry-driven shelves. */

const CAT_ICONS = { "3d":"🧊", puzzle:"🧩", racing:"🏎️", arcade:"🕹️", board:"♟️", "2player":"👥" };
const CAT_COLORS = { "3d":"#2563eb", puzzle:"#7c3aed", racing:"#dc2626", arcade:"#0891b2", board:"#b45309", "2player":"#0f766e" };
const CAT_IMGS = { "3d":"cat-3d", puzzle:"cat-puzzle", racing:"cat-racing", arcade:"cat-arcade", board:"cat-board", "2player":"cat-2player" };
const FEATURED = ["neon-2048", "road-hopper", "block-stack"];

function sectionHTML(id, title, sub, games, moreHref){
  if (!games.length) return "";
  return `<section class="section" id="${id}"><div class="section-head"><h2>${title}</h2><span>${sub}</span>${
    moreHref ? `<a href="${moreHref}">See all →</a>` : ""}</div>
    <div class="grid">${games.map(wgTileHTML).join("")}</div></section>`;
}

function renderHero(){
  const st = window.AG ? AG.getSettings() : {};
  const day = Math.floor(Date.now() / 86400000);
  const g = (st.featuredSlug && wgGame(st.featuredSlug)) || wgGame(FEATURED[day % FEATURED.length]);
  const el = document.getElementById("hero");
  el.innerHTML = `
    <img class="hero-bg" src="assets/hero.webp" alt="" fetchpriority="high">
    <div class="hero-text">
      <span class="hero-kicker">⚡ ${GAMES.length} free games · No downloads · No sign-up</span>
      <h1>${st.heroTitle ? AG.esc(st.heroTitle) : 'Welcome to <span class="grad">Awais Games</span>'}</h1>
      <p>${st.heroText ? AG.esc(st.heroText) : "Instant-play browser games — puzzles, racing, real 3D, board classics and 2-player duels. Pick a game and you're playing in seconds, on phone or desktop."}</p>
      <div class="hero-featured">
        <span>Featured today: <b>${g.name}</b></span>
        <span class="meta-chip">${CAT_LABEL[g.cat]}</span>
        <span class="meta-chip diff-${g.diff.toLowerCase()}">${g.diff}</span>
      </div>
      <a class="play-btn" href="game/${g.slug}.html"><svg viewBox="0 0 24 24"><path d="M6 3l16 9-16 9z" fill="currentColor"/></svg>Start Playing</a>
    </div>`;
}

function renderHome(){
  const p = wgLoad();
  const byPop = GAMES.filter(g => g.pop && !g.hidden).sort((a,b) => a.pop - b.pop);
  const recent = GAMES.filter(g => !g.hidden).sort((a,b) => b.added - a.added).slice(0, 12);
  const picks = GAMES.filter(g => g.pick && !g.hidden);
  const trending = GAMES.filter(g => g.trending && !g.hidden);
  const cont = p.history.map(h => wgGame(h.slug)).filter(Boolean).slice(0, 8);
  const favs = p.favorites.map(wgGame).filter(Boolean);

  document.getElementById("shelves").innerHTML =
    sectionHTML("continue", "Continue Playing", "Pick up where you left off", cont) +
    sectionHTML("trending", "Trending", "Hot on AwaisGames right now", trending, "library.html") +
    sectionHTML("most-played", "Most Played", "The games players keep coming back to", byPop, "library.html") +
    sectionHTML("recent", "Recently Added", "Newest games on the portal", recent, "library.html") +
    sectionHTML("picks", "Editor's Picks", "Hand-picked favourites", picks, "library.html") +
    sectionHTML("favorites", "Your Favorites", "Saved by you, on this device", favs);

  const cats = CATEGORIES.filter(c => c.id !== "all");
  document.getElementById("catGrid").innerHTML = cats.map(c => {
    const n = GAMES.filter(g => g.cat === c.id && !g.hidden).length;
    return `<a class="cat-card" href="library.html?cat=${c.id}">
      <span class="cat-art" style="background:${CAT_COLORS[c.id]}"><span class="cat-emoji" aria-hidden="true">${CAT_ICONS[c.id]}</span><img src="assets/${CAT_IMGS[c.id]}.webp" alt="" loading="lazy" width="256" height="256" onerror="this.remove()"></span>
      <span><b>${c.label}</b><span class="cat-count">${n} game${n !== 1 ? "s" : ""}</span></span></a>`;
  }).join("");
}

/* Homepage search: swaps the shelves for a live results grid. */
const searchEl = document.getElementById("search");
function renderSearch(){
  const q = searchEl.value.trim().toLowerCase();
  const home = document.getElementById("homeContent");
  const results = document.getElementById("searchResults");
  if (!q){ home.hidden = false; results.innerHTML = ""; return; }
  const found = GAMES.filter(g => !g.hidden && (
    g.name.toLowerCase().includes(q) || (CAT_LABEL[g.cat]||g.cat).toLowerCase().includes(q) || g.diff.toLowerCase() === q));
  home.hidden = true;
  results.innerHTML = found.length
    ? `<section class="section"><div class="section-head"><h2>Search results</h2><span>${found.length} game${found.length !== 1 ? "s" : ""} match “${searchEl.value.trim()}”</span></div><div class="grid">${found.map(wgTileHTML).join("")}</div></section>`
    : `<p class="no-results">No games match that search yet — try “snake”, “car” or “puzzle”.</p>`;
}
searchEl.addEventListener("input", renderSearch);

document.getElementById("gameCount").textContent = GAMES.length + " games";
renderHero();
renderHome();
wgRenderSide();
document.addEventListener("ag:settings-updated", () => { renderHero(); renderHome(); });
document.addEventListener("ag:games-updated", () => { document.getElementById("gameCount").textContent = GAMES.length + " games"; renderHero(); renderHome(); wgRenderSide(); if (searchEl.value.trim()) renderSearch(); });

/* Deep link: ?q= from search engines / shared links */
const params = new URLSearchParams(location.search);
if (params.get("q")) { searchEl.value = params.get("q"); renderSearch(); }
if (params.get("play")) location.href = "game/" + params.get("play") + ".html";
