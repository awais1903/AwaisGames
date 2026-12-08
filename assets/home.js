"use strict";
/* AwaisGames homepage: featured hero + registry-driven shelves. */

const CAT_ICONS = { "3d":"🧊", puzzle:"🧩", racing:"🏎️", arcade:"🕹️", board:"♟️", "2player":"👥" };
const CAT_COLORS = { "3d":"#2563eb", puzzle:"#7c3aed", racing:"#dc2626", arcade:"#0891b2", board:"#b45309", "2player":"#0f766e" };
const FEATURED = ["neon-2048", "road-hopper", "block-stack"];

function sectionHTML(id, title, sub, games, moreHref){
  if (!games.length) return "";
  return `<section class="section" id="${id}"><div class="section-head"><h2>${title}</h2><span>${sub}</span>${
    moreHref ? `<a href="${moreHref}">See all →</a>` : ""}</div>
    <div class="grid">${games.map(wgTileHTML).join("")}</div></section>`;
}

function renderHero(){
  const day = Math.floor(Date.now() / 86400000);
  const g = wgGame(FEATURED[day % FEATURED.length]);
  const el = document.getElementById("hero");
  el.innerHTML = `
    <div class="hero-text">
      <span class="hero-kicker">Featured game</span>
      <h1>${g.name}</h1>
      <p>${g.desc}</p>
      <div class="hero-tags">
        <span class="meta-chip">${CAT_LABEL[g.cat]}</span>
        <span class="meta-chip diff-${g.diff.toLowerCase()}">${g.diff}</span>
        <span class="meta-chip">${g.controls}</span>
      </div>
      <a class="play-btn" href="game/${g.slug}.html"><svg viewBox="0 0 24 24"><path d="M6 3l16 9-16 9z" fill="currentColor"/></svg>Play now</a>
    </div>
    <div class="hero-art">${wgTileArt(g)}${g.cover ? `<img src="covers/${g.slug}.jpg" alt="${g.name} game artwork" onerror="this.remove()">` : ""}</div>`;
}

function renderHome(){
  const p = wgLoad();
  const byPop = GAMES.filter(g => g.pop).sort((a,b) => a.pop - b.pop);
  const recent = [...GAMES].sort((a,b) => b.added - a.added).slice(0, 12);
  const picks = GAMES.filter(g => g.pick);
  const trending = GAMES.filter(g => g.trending);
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
    const n = GAMES.filter(g => g.cat === c.id).length;
    return `<a class="cat-card" href="library.html?cat=${c.id}">
      <span class="cat-ico" style="background:${CAT_COLORS[c.id]}">${CAT_ICONS[c.id]}</span>
      <span><b>${c.label}</b><span>${n} game${n !== 1 ? "s" : ""}</span></span></a>`;
  }).join("");
}

/* Homepage search: swaps the shelves for a live results grid. */
const searchEl = document.getElementById("search");
function renderSearch(){
  const q = searchEl.value.trim().toLowerCase();
  const home = document.getElementById("homeContent");
  const results = document.getElementById("searchResults");
  if (!q){ home.hidden = false; results.innerHTML = ""; return; }
  const found = GAMES.filter(g =>
    g.name.toLowerCase().includes(q) || CAT_LABEL[g.cat].toLowerCase().includes(q) || g.diff.toLowerCase() === q);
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

/* Deep link: ?q= from search engines / shared links */
const params = new URLSearchParams(location.search);
if (params.get("q")) { searchEl.value = params.get("q"); renderSearch(); }
if (params.get("play")) location.href = "game/" + params.get("play") + ".html";
