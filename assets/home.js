"use strict";

/* AwaisGames Homepage
   Dynamic shelves, player history, personalized discovery and safe search.
*/

const CAT_ICONS = {
  "3d": "🧊",
  puzzle: "🧩",
  racing: "🏎️",
  arcade: "🕹️",
  board: "♟️",
  "2player": "👥"
};

const CAT_COLORS = {
  "3d": "#2563eb",
  puzzle: "#7c3aed",
  racing: "#dc2626",
  arcade: "#0891b2",
  board: "#b45309",
  "2player": "#0f766e"
};

const CAT_IMGS = {
  "3d": "cat-3d",
  puzzle: "cat-puzzle",
  racing: "cat-racing",
  arcade: "cat-arcade",
  board: "cat-board",
  "2player": "cat-2player"
};

/* Escape user-provided text before inserting it into HTML. */
function homeEscape(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

/* Poki-inspired mosaic layout. */
function mosaic(games) {
  return games.map((game, index) => {
    const item = index % 9 === 0 && games.length > 6
      ? { ...game, big: true }
      : game;

    return wgTileHTML(item);
  }).join("");
}

/* Homepage category shortcuts. */
function renderChips() {
  const el = document.getElementById("homeChips");
  if (!el) return;

  el.innerHTML =
    `<a class="chip active" href="library.html">
      <i>🎮</i>All Games
    </a>` +
    CATEGORIES
      .filter(category => category.id !== "all")
      .map(category => `
        <a class="chip"
           data-c="${homeEscape(category.id)}"
           href="library.html?cat=${encodeURIComponent(category.id)}">
          <i>${CAT_ICONS[category.id] || "🎮"}</i>
          ${homeEscape(category.label)}
        </a>
      `).join("");
}

/* Build a homepage shelf. */
function sectionHTML(id, title, subtitle, games, moreHref, useMosaic) {
  if (!games || !games.length) return "";

  return `
    <section class="section" id="${id}">
      <div class="section-head">
        <h2>${title}</h2>
        <span>${subtitle}</span>
        ${moreHref ? `<a href="${moreHref}">See all →</a>` : ""}
      </div>

      <div class="grid">
        ${useMosaic
          ? mosaic(games)
          : games.map(wgTileHTML).join("")}
      </div>
    </section>
  `;
}

/* Get the player's actual most-played games on this device. */
function getPlayerMostPlayed(profile) {
  return Object.entries(profile.playedCounts || {})
    .map(([slug, count]) => ({
      game: wgGame(slug),
      count: Number(count) || 0
    }))
    .filter(item => item.game && item.count > 0)
    .sort((a, b) =>
      b.count - a.count ||
      a.game.name.localeCompare(b.game.name)
    )
    .slice(0, 12)
    .map(item => item.game);
}

/* Newest games based on their registry addition number. */
function getNewestGames() {
  return [...GAMES]
    .sort((a, b) =>
      (Number(b.added) || 0) - (Number(a.added) || 0)
    )
    .slice(0, 12);
}

/* Render category cards. */
function renderCategories() {
  const container = document.getElementById("catGrid");
  if (!container) return;

  const categories = CATEGORIES.filter(
    category => category.id !== "all"
  );

  container.innerHTML = categories.map(category => {
    const count = GAMES.filter(
      game => game.cat === category.id
    ).length;

    return `
      <a class="cat-card"
         href="library.html?cat=${encodeURIComponent(category.id)}">

        <span class="cat-art"
              style="background:${CAT_COLORS[category.id] || "#232950"}">

          <span class="cat-emoji" aria-hidden="true">
            ${CAT_ICONS[category.id] || "🎮"}
          </span>

          <img
            src="assets/${CAT_IMGS[category.id] || ""}.webp"
            alt=""
            loading="lazy"
            width="256"
            height="256"
            onerror="this.remove()">

        </span>

        <span>
          <b>${homeEscape(category.label)}</b>
          <span class="cat-count">
            ${count} game${count !== 1 ? "s" : ""}
          </span>
        </span>

      </a>
    `;
  }).join("");
}

/* Main homepage renderer. */
function renderHome() {
  const profile = wgLoad();

  /* Continue playing: based on real player history. */
  const continuePlaying = (profile.history || [])
    .map(item => wgGame(item.slug))
    .filter(Boolean)
    .slice(0, 8);

  /* Favorites saved by this player. */
  const favorites = (profile.favorites || [])
    .map(wgGame)
    .filter(Boolean);

  /* Actual personal play statistics. */
  const mostPlayed = getPlayerMostPlayed(profile);

  /* Curated editorial selection, not global live trends. */
  const featured = GAMES.filter(game => game.trending);

  /* Newest games. */
  const newest = getNewestGames();

  /* Fallback selections for new visitors. */
  const popularPicks = GAMES
    .filter(game => Number.isFinite(Number(game.pop)) && game.pop)
    .sort((a, b) => Number(a.pop) - Number(b.pop))
    .slice(0, 12);

  const allGames = [...GAMES].sort((a, b) =>
    (Number(a.pop) || 999) - (Number(b.pop) || 999) ||
    (Number(b.added) || 0) - (Number(a.added) || 0)
  );

  const shelves = document.getElementById("shelves");
  if (!shelves) return;

  shelves.innerHTML =

    sectionHTML(
      "continue",
      "🕘 Continue Playing",
      "Pick up where you left off",
      continuePlaying,
      "library.html"
    ) +

    sectionHTML(
      "play-now",
      "🎮 Discover Games",
      "Explore games available on AwaisGames",
      allGames,
      "library.html",
      true
    ) +

    sectionHTML(
      "trending",
      "🔥 Featured Games",
      "Curated games selected by AwaisGames",
      featured,
      "library.html"
    ) +

    sectionHTML(
      "most-played",
      mostPlayed.length
        ? "⭐ Your Most Played"
        : "⭐ Popular Picks",
      mostPlayed.length
        ? "Based on your gameplay on this device"
        : "A selection of games to get you started",
      mostPlayed.length ? mostPlayed : popularPicks,
      "library.html"
    ) +

    sectionHTML(
      "recent",
      "🆕 New Games",
      "Recently added games on AwaisGames",
      newest,
      "library.html"
    ) +

    sectionHTML(
      "picks",
      "👍 Editor's Picks",
      "Hand-picked games worth trying",
      GAMES.filter(game => game.pick),
      "library.html"
    ) +

    sectionHTML(
      "favorites",
      "❤️ Your Favorites",
      "Your saved games on this device",
      favorites,
      "library.html"
    );

  renderCategories();
}

/* Search functionality. */
const searchEl = document.getElementById("search");

function renderSearch() {
  if (!searchEl) return;

  const query = searchEl.value.trim().toLowerCase();

  const home = document.getElementById("homeContent");
  const results = document.getElementById("searchResults");

  if (!home || !results) return;

  if (!query) {
    home.hidden = false;
    results.innerHTML = "";
    return;
  }

  const found = GAMES.filter(game => {
    const category = CAT_LABEL[game.cat] || "";

    return [
      game.name,
      game.desc,
      game.how,
      game.cat,
      category,
      game.diff,
      game.controls
    ].some(value =>
      String(value || "").toLowerCase().includes(query)
    );
  });

  home.hidden = true;

  if (found.length) {
    results.innerHTML = `
      <section class="section">
        <div class="section-head">
          <h2>Search Results</h2>
          <span>
            ${found.length} game${found.length !== 1 ? "s" : ""}
            found for "${homeEscape(searchEl.value.trim())}"
          </span>
        </div>

        <div class="grid">
          ${found.map(wgTileHTML).join("")}
        </div>
      </section>
    `;
  } else {
    results.innerHTML = `
      <p class="no-results">
        No games found for "${homeEscape(searchEl.value.trim())}".
        Try searching for Snake, Racing, Puzzle or Arcade.
      </p>
    `;
  }
}

/* Search event. */
if (searchEl) {
  searchEl.addEventListener("input", renderSearch);
}

/* Update the game count automatically. */
const gameCount = document.getElementById("gameCount");

if (gameCount) {
  gameCount.textContent = `${GAMES.length} games`;
}

/* Initialize homepage. */
renderHome();
renderChips();
wgRenderSide();

/* Handle search links and direct game links. */
const params = new URLSearchParams(window.location.search);

if (params.has("q") && searchEl) {
  searchEl.value = params.get("q") || "";
  renderSearch();
}

if (params.has("play")) {
  const slug = params.get("play");

  if (GAMES.some(game => game.slug === slug)) {
    window.location.href =
      `game/${encodeURIComponent(slug)}.html`;
  }
}
