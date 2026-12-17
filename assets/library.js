"use strict";
/* AwaisGames library: instant search + category / difficulty filters + sorting. */

const chipsEl = document.getElementById("libChips");
const searchEl = document.getElementById("search");
const diffEl = document.getElementById("diffFilter");
const sortEl = document.getElementById("sortBy");
const favEl = document.getElementById("favOnly");
const gridEl = document.getElementById("libGrid");
const countEl = document.getElementById("libCount");
const emptyEl = document.getElementById("libEmpty");

let activeCat = "all";
function buildChips(){
chipsEl.innerHTML = "";
CATEGORIES.forEach(c => {
  const b = document.createElement("button");
  b.className = "chip" + (c.id === "all" ? " active" : "");
  b.textContent = c.label;
  b.dataset.cat = c.id;
  b.addEventListener("click", () => {
    activeCat = c.id;
    chipsEl.querySelectorAll(".chip").forEach(x => x.classList.toggle("active", x === b));
    renderLibrary();
  });
  if (c.id === activeCat) b.classList.add("active");
  chipsEl.appendChild(b);
});
}
buildChips();

function renderLibrary(){
  const p = wgLoad();
  const q = searchEl.value.trim().toLowerCase();
  let list = GAMES.filter(g => {
    if (g.hidden) return false;
    if (activeCat !== "all" && g.cat !== activeCat) return false;
    if (diffEl.value !== "all" && g.diff !== diffEl.value) return false;
    if (favEl.checked && !p.favorites.includes(g.slug)) return false;
    if (q && !(g.name.toLowerCase().includes(q) || (CAT_LABEL[g.cat]||g.cat).toLowerCase().includes(q) || g.desc.toLowerCase().includes(q))) return false;
    return true;
  });
  if (sortEl.value === "newest") list.sort((a,b) => b.added - a.added);
  else if (sortEl.value === "az") list.sort((a,b) => a.name.localeCompare(b.name));
  else if (sortEl.value === "category") list.sort((a,b) => (CAT_LABEL[a.cat]||a.cat).localeCompare(CAT_LABEL[b.cat]||b.cat) || a.name.localeCompare(b.name));

  gridEl.innerHTML = list.map(wgTileHTML).join("");
  emptyEl.hidden = list.length > 0;
  countEl.textContent = `Showing ${list.length} of ${GAMES.length} games`;
}

[searchEl, diffEl, sortEl, favEl].forEach(el => {
  el.addEventListener("input", renderLibrary);
  el.addEventListener("change", renderLibrary);
});

/* URL params: ?cat=, ?q=, ?diff= */
const params = new URLSearchParams(location.search);
if (params.get("cat") && CATEGORIES.some(c => c.id === params.get("cat"))){
  activeCat = params.get("cat");
  chipsEl.querySelectorAll(".chip").forEach(x => x.classList.toggle("active", x.dataset.cat === activeCat));
}
if (params.get("q")) searchEl.value = params.get("q");
if (params.get("diff") && DIFFS.includes(params.get("diff"))) diffEl.value = params.get("diff");
if (params.get("fav") === "1") favEl.checked = true;
renderLibrary();
wgRenderSide();
document.addEventListener("ag:settings-updated", () => { buildChips(); renderLibrary(); });
document.addEventListener("ag:games-updated", () => { renderLibrary(); wgRenderSide(); });
