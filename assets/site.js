"use strict";
/* AwaisGames shared site module: game tiles + local player system.
   Everything is stored on this device only (localStorage) — guest play
   needs no account, and no data ever leaves the browser. */

const WG_BASE = window.WG_BASE || "";
const WG_KEY = "awaisgames.profile.v1";
const WG_AVATARS = ["🎮","🕹️","👾","🚀","🏎️","🧩","♟️","🐍","⭐","🔥","🦊","🐼"];

const WG_ACHIEVEMENTS = [
  { id:"first",   ico:"▶️", name:"First Game",      desc:"Play your first game",        test:p => p.unique.length >= 1 },
  { id:"five",    ico:"🧭", name:"Explorer",        desc:"Play 5 different games",      test:p => p.unique.length >= 5 },
  { id:"fifteen", ico:"🗺️", name:"Adventurer",      desc:"Play 15 different games",     test:p => p.unique.length >= 15 },
  { id:"all",     ico:"👑", name:"Completionist",   desc:"Play every game on the site", test:p => p.unique.length >= GAMES.length },
  { id:"plays25", ico:"💪", name:"Dedicated",       desc:"Play games 25 times",         test:p => p.totalPlays >= 25 },
  { id:"fav1",    ico:"❤️", name:"Collector",       desc:"Save a favorite game",        test:p => p.favorites.length >= 1 },
  { id:"fav10",   ico:"💎", name:"Super Collector", desc:"Save 10 favorite games",      test:p => p.favorites.length >= 10 },
  { id:"lvl5",    ico:"🏆", name:"Level 5 Hero",    desc:"Reach player level 5",        test:p => wgLevel(p.xp) >= 5 },
  { id:"days3",   ico:"📅", name:"Regular",         desc:"Play on 3 different days",    test:p => p.days.length >= 3 },
];

function wgDefaultProfile(){
  return { name:"Player", avatar:"🎮", xp:0, favorites:[], history:[],
           unique:[], totalPlays:0, days:[], achievements:[] };
}
function wgLoad(){
  try {
    const p = JSON.parse(localStorage.getItem(WG_KEY));
    if (p && typeof p === "object") return Object.assign(wgDefaultProfile(), p);
  } catch(e) {}
  return wgDefaultProfile();
}
function wgSave(p){ try { localStorage.setItem(WG_KEY, JSON.stringify(p)); } catch(e) {} }
function wgLevel(xp){ return Math.floor(xp / 100) + 1; }
function wgGame(slug){ return GAMES.find(g => g.slug === slug); }

function wgCheckAchievements(p){
  const unlocked = [];
  for (const a of WG_ACHIEVEMENTS){
    if (!p.achievements.includes(a.id) && a.test(p)){ p.achievements.push(a.id); unlocked.push(a); }
  }
  return unlocked;
}

/* Record a play: +10 XP (+15 bonus the first time a game is played). */
function wgRecordPlay(slug){
  const p = wgLoad();
  const firstTime = !p.unique.includes(slug);
  if (firstTime) p.unique.push(slug);
  p.totalPlays += 1;
  const today = new Date().toISOString().slice(0,10);
  if (!p.days.includes(today)) p.days.push(today);
  p.history = [{ slug, ts: Date.now() }].concat(p.history.filter(h => h.slug !== slug)).slice(0, 24);
  const before = wgLevel(p.xp);
  p.xp += firstTime ? 25 : 10;
  const unlocked = wgCheckAchievements(p);
  wgSave(p);
  return { profile:p, leveledUp: wgLevel(p.xp) > before, unlocked };
}

function wgIsFav(slug){ return wgLoad().favorites.includes(slug); }
function wgToggleFav(slug){
  const p = wgLoad();
  const i = p.favorites.indexOf(slug);
  let added;
  if (i >= 0){ p.favorites.splice(i,1); added = false; }
  else { p.favorites.push(slug); added = true; }
  const unlocked = wgCheckAchievements(p);
  wgSave(p);
  return { added, unlocked };
}

/* ---- tile rendering (shared by home, library and related-games) ---- */
function wgTileArt(g){
  return `<svg viewBox="0 0 152 152" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="152" height="152" fill="${g.art[0]}"/>${g.art[2]}</svg>`;
}
function wgTileHTML(g){
  const cover = g.cover ? `<img class="tile-cover" src="${WG_BASE}covers/${g.slug}.jpg" alt="${g.name} game artwork" loading="lazy" onerror="this.remove()">` : "";
  return `<a class="tile${g.big ? " big" : ""}" href="${WG_BASE}game/${g.slug}.html" aria-label="Play ${g.name}">
    <span class="tile-art">${wgTileArt(g)}${cover}
    ${g.trending ? '<span class="tile-badge">Hot</span>' : ""}
    <span class="tile-play"><svg viewBox="0 0 24 24"><path d="M6 3l16 9-16 9z" fill="currentColor"/></svg>Play</span></span>
    <span class="tile-name">${g.name}</span>
    <span class="tile-meta"><span class="cat-tag">${CAT_LABEL[g.cat]}</span><span class="diff diff-${g.diff.toLowerCase()}">${g.diff}</span></span>
  </a>`;
}

/* ---- toast ---- */
let wgToastTimer = null;
function wgToast(msg){
  let t = document.getElementById("toast");
  if (!t){
    t = document.createElement("div");
    t.className = "toast"; t.id = "toast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(wgToastTimer);
  wgToastTimer = setTimeout(() => { t.hidden = true; }, 3400);
}
function wgAnnounce(unlocked, leveledUp, profile){
  if (leveledUp) wgToast(`Level up! You are now level ${wgLevel(profile.xp)} 🎉`);
  unlocked.forEach((a, i) => setTimeout(() => wgToast(`Achievement unlocked: ${a.ico} ${a.name}`), leveledUp ? 3600 * (i + 1) : 3600 * i));
}

/* ---- profile chip + panel ---- */
function wgRenderChip(){
  const slot = document.getElementById("profileSlot");
  if (!slot) return;
  const p = wgLoad();
  slot.innerHTML = `<button class="profile-chip" id="profileChip" aria-label="Open your player profile">
    <span class="avatar">${p.avatar}</span>
    <span class="pmeta"><span class="pname">${p.name}</span><span class="plvl">Level ${wgLevel(p.xp)} · ${p.xp} XP</span></span>
  </button>`;
  document.getElementById("profileChip").addEventListener("click", wgOpenPanel);
}

function wgBestScores(p){
  const rows = [];
  for (const g of GAMES){
    if (!g.best) continue;
    const v = +(localStorage.getItem(g.best) || 0);
    if (v > 0) rows.push({ name:g.name, slug:g.slug, score:v });
  }
  return rows.sort((a,b) => b.score - a.score);
}

function wgOpenPanel(){
  wgClosePanel();
  const p = wgLoad();
  const lvl = wgLevel(p.xp);
  const into = p.xp - (lvl - 1) * 100;
  const bests = wgBestScores(p);
  const recent = p.history.slice(0, 6).map(h => wgGame(h.slug)).filter(Boolean);
  const overlay = document.createElement("div");
  overlay.className = "panel-overlay";
  overlay.id = "profileOverlay";
  overlay.innerHTML = `<div class="panel" role="dialog" aria-modal="true" aria-label="Player profile">
    <div class="panel-head">
      <span class="avatar">${p.avatar}</span>
      <h2>${p.name}</h2>
      <button class="panel-close" id="panelClose">✕ Close</button>
    </div>
    <div class="xpbar"><i style="width:${into}%"></i></div>
    <p class="xp-note">Level ${lvl} · ${p.xp} XP total · ${100 - into} XP to level ${lvl + 1} · progress is saved on this device only</p>

    <h3>Your name & avatar</h3>
    <div class="row">
      <input type="text" id="profileName" maxlength="20" value="${p.name.replace(/"/g,"&quot;")}" aria-label="Display name">
      <button class="sbtn" id="profileSave">Save</button>
    </div>
    <div class="row" style="margin-top:10px">${WG_AVATARS.map(a =>
      `<button class="avatar-pick${a === p.avatar ? " sel" : ""}" data-avatar="${a}" aria-label="Choose avatar ${a}">${a}</button>`).join("")}
    </div>

    <h3>Stats</h3>
    <div class="stat-chips">
      <span class="stat-chip"><b>${p.unique.length}</b> games played</span>
      <span class="stat-chip"><b>${p.totalPlays}</b> total plays</span>
      <span class="stat-chip"><b>${p.favorites.length}</b> favorites</span>
      <span class="stat-chip"><b>${p.achievements.length}/${WG_ACHIEVEMENTS.length}</b> achievements</span>
    </div>

    <h3>Achievements</h3>
    <div class="ach-grid">${WG_ACHIEVEMENTS.map(a => {
      const has = p.achievements.includes(a.id);
      return `<div class="ach${has ? "" : " locked"}"><span class="ach-ico">${a.ico}</span><b>${a.name}</b><span>${has ? "Unlocked" : a.desc}</span></div>`;
    }).join("")}</div>

    ${bests.length ? `<h3>Your best scores</h3><div class="mini-list">${bests.map(b =>
      `<div class="score-row"><span>${b.name}</span><b>${b.score}</b></div>`).join("")}</div>` : ""}

    ${p.favorites.length ? `<h3>Favorite games</h3><div class="mini-list">${p.favorites.map(s => {
      const g = wgGame(s); return g ? `<a href="${WG_BASE}game/${g.slug}.html">❤️ ${g.name}</a>` : "";
    }).join("")}</div>` : ""}

    ${recent.length ? `<h3>Recently played</h3><div class="mini-list">${recent.map(g =>
      `<a href="${WG_BASE}game/${g.slug}.html">▶ ${g.name}</a>`).join("")}</div>` : ""}
  </div>`;
  document.body.appendChild(overlay);
  document.body.style.overflow = "hidden";
  document.getElementById("panelClose").addEventListener("click", wgClosePanel);
  overlay.addEventListener("click", e => { if (e.target === overlay) wgClosePanel(); });
  document.getElementById("profileSave").addEventListener("click", () => {
    const np = wgLoad();
    const v = document.getElementById("profileName").value.trim();
    if (v) np.name = v;
    wgSave(np); wgRenderChip(); wgOpenPanel(); wgToast("Profile saved");
  });
  overlay.querySelectorAll(".avatar-pick").forEach(b => b.addEventListener("click", () => {
    const np = wgLoad(); np.avatar = b.dataset.avatar; wgSave(np);
    wgRenderChip(); wgOpenPanel();
  }));
}
function wgClosePanel(){
  const o = document.getElementById("profileOverlay");
  if (o) o.remove();
  document.body.style.overflow = "";
}
document.addEventListener("keydown", e => { if (e.key === "Escape") wgClosePanel(); });
document.addEventListener("DOMContentLoaded", wgRenderChip);
