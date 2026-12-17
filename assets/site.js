"use strict";
/* AwaisGames shared site module: game tiles + local player system.
   Everything is stored on this device only (localStorage) — guest play
   needs no account, and no data ever leaves the browser. */

const WG_BASE = window.WG_BASE || "";
const WG_KEY = "awaisgames.profile.v1";
const WG_AVATARS = ["🎮","🕹️","👾","🚀","🏎️","🧩","♟️","🐍","⭐","🔥","🦊","🐼"];
const WG_CHALLENGE_GOAL = 3;
const WG_CHALLENGE_XP = 30;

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
           unique:[], totalPlays:0, days:[], achievements:[],
           playedCounts:{}, playsByDay:{}, challengeClaimed:"" };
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
function wgToday(){ return new Date().toISOString().slice(0,10); }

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
  p.playedCounts[slug] = (p.playedCounts[slug] || 0) + 1;
  const today = wgToday();
  p.playsByDay[today] = (p.playsByDay[today] || 0) + 1;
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

/* ---- Daily challenge: play 3 games today, claim +30 XP (once per day) ---- */
function wgChallenge(p){
  p = p || wgLoad();
  const count = Math.min(p.playsByDay[wgToday()] || 0, WG_CHALLENGE_GOAL);
  return { count, goal: WG_CHALLENGE_GOAL, done: count >= WG_CHALLENGE_GOAL,
           claimed: p.challengeClaimed === wgToday() };
}
function wgClaimChallenge(){
  const p = wgLoad();
  const c = wgChallenge(p);
  if (!c.done || c.claimed) return null;
  const before = wgLevel(p.xp);
  p.xp += WG_CHALLENGE_XP;
  p.challengeClaimed = wgToday();
  const unlocked = wgCheckAchievements(p);
  wgSave(p);
  return { profile:p, leveledUp: wgLevel(p.xp) > before, unlocked };
}

/* ---- tile rendering (shared by home, library and related-games) ---- */
function wgTileArt(g){
  return `<svg viewBox="0 0 152 152" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="152" height="152" fill="${g.art[0]}"/>${g.art[2]}</svg>`;
}
function wgGameHref(g){ return g.custom ? `${WG_BASE}play.html?slug=${encodeURIComponent(g.slug)}` : `${WG_BASE}game/${g.slug}.html`; }
function wgTileHTML(g){
  const esc = window.AG ? AG.esc : (x => x);
  const cover = g.coverUrl ? `<img class="tile-cover" src="${esc(g.coverUrl)}" alt="${esc(g.name)} game artwork" loading="lazy" onerror="this.remove()">`
    : g.cover ? `<img class="tile-cover" src="${WG_BASE}covers/${g.slug}.jpg" alt="${g.name} game artwork" loading="lazy" onerror="this.remove()">` : "";
  return `<a class="tile${g.big ? " big" : ""}" href="${wgGameHref(g)}" aria-label="Play ${esc(g.name)}">
    <span class="tile-art">${wgTileArt(g)}${cover}
    ${g.trending ? '<span class="tile-badge">Hot</span>' : ""}
    <span class="tile-play"><svg viewBox="0 0 24 24"><path d="M6 3l16 9-16 9z" fill="currentColor"/></svg>Play</span></span>
    <span class="tile-name">${esc(g.name)}</span>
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

/* ---- sidebar daily-challenge card + right-rail cards ---- */
function wgRenderSide(){
  const p = wgLoad();
  const card = document.getElementById("challengeCard");
  if (card){
    const c = wgChallenge(p);
    card.innerHTML = `
      <div class="challenge-ico">🏆</div>
      <h3>Daily Challenge</h3>
      <p>Play ${c.goal} games today</p>
      <div class="xpbar"><i style="width:${(c.count / c.goal) * 100}%"></i></div>
      <p class="xp-note">${c.count} / ${c.goal} played today</p>
      ${c.claimed
        ? `<button class="claim-btn" disabled>Reward claimed ✓</button>`
        : `<button class="claim-btn" id="claimBtn" ${c.done ? "" : "disabled"}>${c.done ? `🎁 Claim +${WG_CHALLENGE_XP} XP` : `Reward: +${WG_CHALLENGE_XP} XP`}</button>`}`;
    const btn = document.getElementById("claimBtn");
    if (btn && c.done && !c.claimed) btn.addEventListener("click", () => {
      const r = wgClaimChallenge();
      if (r){
        wgToast(`Daily challenge complete: +${WG_CHALLENGE_XP} XP 🎉`);
        if (r.unlocked.length || r.leveledUp) wgAnnounce(r.unlocked, r.leveledUp, r.profile);
        wgRenderChip(); wgRenderSide();
      }
    });
  }
  const railProfile = document.getElementById("railProfile");
  if (railProfile){
    const lvl = wgLevel(p.xp);
    const into = p.xp - (lvl - 1) * 100;
    railProfile.innerHTML = `
      <h3 class="rail-title">Your Profile</h3>
      <div class="rail-id">
        <span class="avatar">${p.avatar}</span>
        <div class="rail-id-meta"><b>${p.name}</b><span class="lvl-badge">Lv.${lvl}</span></div>
      </div>
      <div class="xpbar"><i style="width:${into}%"></i></div>
      <p class="xp-note">${into} / 100 XP to level ${lvl + 1}</p>
      <div class="rail-stats">
        <div><b>${p.unique.length}</b><span>Games</span></div>
        <div><b>${p.achievements.length}</b><span>Achievements</span></div>
        <div><b>${p.favorites.length}</b><span>Favorites</span></div>
      </div>
      <button class="claim-btn" data-open-profile>Open profile</button>`;
  }
  const railTop = document.getElementById("railTop");
  if (railTop){
    const mine = Object.entries(p.playedCounts)
      .map(([slug, n]) => ({ g: wgGame(slug), n }))
      .filter(x => x.g)
      .sort((a,b) => b.n - a.n)
      .slice(0, 5);
    if (mine.length){
      railTop.innerHTML = `<h3 class="rail-title">🏅 Your Most Played</h3><div class="mini-list">${
        mine.map((x, i) => `<div class="score-row"><span>${i + 1}. <a href="${wgGameHref(x.g)}">${x.g.name}</a></span><b>${x.n} play${x.n !== 1 ? "s" : ""}</b></div>`).join("")
      }</div>`;
    } else {
      const top = GAMES.filter(g => g.pop).sort((a,b) => a.pop - b.pop).slice(0, 5);
      railTop.innerHTML = `<h3 class="rail-title">🏅 Top Games</h3><div class="mini-list">${
        top.map((g, i) => `<div class="score-row"><span>${i + 1}. <a href="${wgGameHref(g)}">${g.name}</a></span><b>${CAT_LABEL[g.cat]}</b></div>`).join("")
      }</div><p class="xp-note" style="margin-top:8px">Play games to build your own most-played list here.</p>`;
    }
  }
  wgWireProfileButtons();
}

function wgWireProfileButtons(){
  document.querySelectorAll("[data-open-profile]").forEach(b => {
    if (!b.dataset.wired){ b.dataset.wired = "1"; b.addEventListener("click", wgOpenPanel); }
  });
}

/* ---- mobile bottom nav (injected on every page) ---- */
function wgBottomNav(){
  if (document.getElementById("bottomNav")) return;
  const nav = document.createElement("nav");
  nav.className = "bottomnav";
  nav.id = "bottomNav";
  nav.setAttribute("aria-label", "Mobile");
  nav.innerHTML = `
    <a href="${WG_BASE}index.html"><span>⚡</span>Play</a>
    <a href="${WG_BASE}library.html?fav=1"><span>❤️</span>Favorites</a>
    <a href="${WG_BASE}index.html#continue"><span>🕘</span>History</a>
    <button type="button" data-open-profile><span>🏅</span>Achievements</button>
    <button type="button" data-open-rewards><span>🎁</span>Rewards</button>`;
  document.body.appendChild(nav);
  nav.querySelector("[data-open-rewards]").addEventListener("click", wgOpenRewards);
  wgWireProfileButtons();
}

/* ---- daily-rewards panel (mobile Rewards tab + any [data-open-rewards]) ---- */
function wgOpenRewards(){
  wgClosePanel();
  document.body.classList.remove("drawer-open");
  const p = wgLoad();
  const c = wgChallenge(p);
  const overlay = document.createElement("div");
  overlay.className = "panel-overlay";
  overlay.id = "profileOverlay";
  overlay.innerHTML = `<div class="panel" role="dialog" aria-modal="true" aria-label="Daily rewards">
    <div class="panel-head">
      <span class="avatar">🎁</span>
      <h2>Daily Rewards</h2>
      <button class="panel-close" id="panelClose">✕ Close</button>
    </div>
    <div class="challenge-ico" style="margin-top:16px">🏆</div>
    <h3 style="margin-top:6px">Daily Challenge</h3>
    <p class="xp-note" style="font-size:.95rem">Play ${c.goal} games today to earn +${WG_CHALLENGE_XP} XP. The reward can be claimed once per day.</p>
    <div class="xpbar"><i style="width:${(c.count / c.goal) * 100}%"></i></div>
    <p class="xp-note">${c.count} / ${c.goal} played today</p>
    ${c.claimed
      ? `<button class="claim-btn" disabled>Reward claimed ✓ — come back tomorrow</button>`
      : `<button class="claim-btn" id="claimBtn" ${c.done ? "" : "disabled"}>${c.done ? `🎁 Claim +${WG_CHALLENGE_XP} XP` : `Play ${c.goal - c.count} more game${c.goal - c.count !== 1 ? "s" : ""} to unlock`}</button>`}
    <h3>Your progress</h3>
    <div class="stat-chips">
      <span class="stat-chip"><b>${p.xp}</b> XP</span>
      <span class="stat-chip"><b>Level ${wgLevel(p.xp)}</b></span>
      <span class="stat-chip"><b>${p.achievements.length}/${WG_ACHIEVEMENTS.length}</b> achievements</span>
    </div>
    <div class="row" style="margin-top:16px"><button class="sbtn" data-open-profile>🏅 View achievements</button></div>
  </div>`;
  document.body.appendChild(overlay);
  document.body.style.overflow = "hidden";
  document.getElementById("panelClose").addEventListener("click", wgClosePanel);
  overlay.addEventListener("click", e => { if (e.target === overlay) wgClosePanel(); });
  const btn = document.getElementById("claimBtn");
  if (btn && c.done && !c.claimed) btn.addEventListener("click", () => {
    const r = wgClaimChallenge();
    if (r){
      wgToast(`Daily challenge complete: +${WG_CHALLENGE_XP} XP 🎉`);
      if (r.unlocked.length || r.leveledUp) wgAnnounce(r.unlocked, r.leveledUp, r.profile);
      wgRenderChip(); wgRenderSide(); wgOpenRewards();
    }
  });
  wgWireProfileButtons();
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
      const g = wgGame(s); return g ? `<a href="${wgGameHref(g)}">❤️ ${g.name}</a>` : "";
    }).join("")}</div>` : ""}

    ${recent.length ? `<h3>Recently played</h3><div class="mini-list">${recent.map(g =>
      `<a href="${wgGameHref(g)}">▶ ${g.name}</a>`).join("")}</div>` : ""}
  </div>`;
  document.body.appendChild(overlay);
  document.body.style.overflow = "hidden";
  document.getElementById("panelClose").addEventListener("click", wgClosePanel);
  overlay.addEventListener("click", e => { if (e.target === overlay) wgClosePanel(); });
  document.getElementById("profileSave").addEventListener("click", () => {
    const np = wgLoad();
    const v = document.getElementById("profileName").value.trim();
    if (v) np.name = v;
    wgSave(np); wgRenderChip(); wgRenderSide(); wgOpenPanel(); wgToast("Profile saved");
  });
  overlay.querySelectorAll(".avatar-pick").forEach(b => b.addEventListener("click", () => {
    const np = wgLoad(); np.avatar = b.dataset.avatar; wgSave(np);
    wgRenderChip(); wgRenderSide(); wgOpenPanel();
  }));
}
function wgClosePanel(){
  const o = document.getElementById("profileOverlay");
  if (o) o.remove();
  document.body.style.overflow = "";
}
document.addEventListener("keydown", e => {
  if (e.key === "Escape"){ wgClosePanel(); document.body.classList.remove("drawer-open"); }
});

/* ---- mobile chrome: sidebar drawer + expanding topbar search ---- */
function wgChrome(){
  const toggle = document.querySelector(".nav-toggle");
  const sidebar = document.querySelector(".sidebar");
  if (toggle && sidebar){
    let bd = document.querySelector(".drawer-backdrop");
    if (!bd){
      bd = document.createElement("div");
      bd.className = "drawer-backdrop";
      document.body.appendChild(bd);
    }
    const close = () => document.body.classList.remove("drawer-open");
    toggle.addEventListener("click", () => document.body.classList.toggle("drawer-open"));
    bd.addEventListener("click", close);
    sidebar.querySelectorAll("a, button").forEach(el => el.addEventListener("click", close));
  }
  const sToggle = document.querySelector(".search-toggle");
  if (sToggle){
    sToggle.addEventListener("click", () => {
      const bar = document.querySelector(".topbar");
      const wrap = bar && bar.querySelector(".search-wrap");
      const input = document.getElementById("search");
      if (wrap){
        if (bar.classList.toggle("search-open") && input) input.focus();
      } else if (input){
        input.scrollIntoView({ block:"center", behavior:"smooth" });
        setTimeout(() => { try { input.focus({ preventScroll:true }); } catch(e) { input.focus(); } }, 350);
      }
    });
  }
}
document.addEventListener("DOMContentLoaded", () => { wgRenderChip(); wgBottomNav(); wgWireProfileButtons(); wgChrome(); });

/* Offline support: register the service worker that saves the offline
   mini-games page (/offline.html) on the first visit, so it can open when
   the visitor's connection drops. Defensive by design — a failure here
   must never affect normal browsing. */
try {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      try {
        navigator.serviceWorker.register((WG_BASE || "") + "sw.js").catch(() => {});
      } catch (e) {}
    });
  }
} catch (e) {}
