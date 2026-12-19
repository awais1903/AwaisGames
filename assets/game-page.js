"use strict";
/* AwaisGames game page: records the play (XP / history / achievements),
   wires the stage controls, favorites and related games. */

const slug = document.body.dataset.slug;
const game = wgGame(slug);
const frame = document.getElementById("gameFrame");
const stage = document.getElementById("stage");

/* Related: same category first, then Editor's picks, then the rest. */
(function renderRelated(){
  const rel = GAMES.filter(g => g.slug !== slug)
    .sort((a,b) => {
      const rank = g => (g.cat === game.cat ? 0 : g.pick ? 1 : 2);
      return rank(a) - rank(b) || a.name.localeCompare(b.name);
    })
    .slice(0, 8);
  document.getElementById("relatedGrid").innerHTML = rel.map(wgTileHTML).join("");
})();

/* Stage controls — every button does exactly what it says. */
document.getElementById("btnRestart").addEventListener("click", () => {
  frame.src = frame.src; /* reloads the game from the start */
});
document.getElementById("btnFull").addEventListener("click", () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else if (stage.requestFullscreen) stage.requestFullscreen();
});

const favBtn = document.getElementById("btnFav");
function paintFav(){
  const on = wgIsFav(slug);
  favBtn.setAttribute("aria-pressed", on ? "true" : "false");
  favBtn.querySelector("span").textContent = on ? "Favorited" : "Favorite";
}
favBtn.addEventListener("click", () => {
  const r = wgToggleFav(slug);
  paintFav();
  wgToast(r.added ? `Saved ${game.name} to your favorites ❤️` : `Removed ${game.name} from favorites`);
  if (r.unlocked.length) wgAnnounce(r.unlocked, false, wgLoad());
});
paintFav();

/* Count this visit as a play and reward XP. */
const res = wgRecordPlay(slug);
wgRenderChip();
wgRenderSide();
if (res.unlocked.length || res.leveledUp) wgAnnounce(res.unlocked, res.leveledUp, res.profile);
