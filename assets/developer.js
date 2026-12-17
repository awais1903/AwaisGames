"use strict";
/* AwaisGames Owner/Admin: direct add/edit/delete/publish, no review queue.
   Static site, no server: password + games live in this browser only
   (password hash in localStorage, games in IndexedDB via registry.js). */
const $ = id => document.getElementById(id);
const PASS_KEY = "awaisgames.owner.passhash.v1";
const SESSION_KEY = "awaisgames.owner.session";
let srcType = "url", editingSlug = null;
let pending = { html: null, htmlName: "", zip: null, zipName: "", thumbnail: "" };

async function sha256(text){
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("awaisgames:" + text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}
function showPanel(){
  $("loginBox").hidden = true; $("panel").hidden = false;
  $("builtinCount").textContent = AG.builtinCount();
  renderMine();
}
function showLogin(){
  $("panel").hidden = true; $("loginBox").hidden = false;
  const first = !localStorage.getItem(PASS_KEY);
  $("loginTitle").textContent = first ? "Set your owner password" : "Enter owner password";
  $("loginSub").textContent = first
    ? "First time here — choose the password only you will use to open this panel on this device."
    : "This panel is for the site owner only.";
  $("confirmWrap").hidden = !first;
  $("loginBtn").textContent = first ? "Set password & open panel" : "Unlock panel";
}
$("loginForm").addEventListener("submit", async e => {
  e.preventDefault();
  const pass = $("ownerPass").value, stored = localStorage.getItem(PASS_KEY);
  if (!stored){
    if (pass !== $("ownerPass2").value){ $("loginMsg").textContent = "Passwords do not match — type the same one twice."; return; }
    localStorage.setItem(PASS_KEY, await sha256(pass));
  } else if (await sha256(pass) !== stored){
    $("loginMsg").textContent = "Wrong password. Try again."; return;
  }
  sessionStorage.setItem(SESSION_KEY, "1");
  $("ownerPass").value = ""; $("ownerPass2").value = ""; $("loginMsg").textContent = "";
  showPanel();
});
$("logoutBtn").addEventListener("click", () => { sessionStorage.removeItem(SESSION_KEY); showLogin(); });

/* ---- source tabs ---- */
document.querySelectorAll(".src-tab").forEach(t => t.addEventListener("click", () => {
  srcType = t.dataset.src;
  document.querySelectorAll(".src-tab").forEach(x => x.classList.toggle("active", x === t));
  ["url","html","zip"].forEach(k => $("src-" + k).hidden = k !== srcType);
}));
function wireDrop(dropId, inputId, onFile){
  const drop = $(dropId), input = $(inputId);
  drop.addEventListener("click", () => input.click());
  ["dragover","dragenter"].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add("over"); }));
  ["dragleave","drop"].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove("over"); }));
  drop.addEventListener("drop", e => { const f = e.dataTransfer.files[0]; if (f) onFile(f); });
  input.addEventListener("change", () => { if (input.files[0]) onFile(input.files[0]); });
}
wireDrop("htmlDrop", "htmlFile", async f => {
  pending.html = await f.text(); pending.htmlName = f.name;
  $("htmlName").textContent = `✓ ${f.name} (${Math.round(f.size/1024)} KB) ready`;
});
wireDrop("zipDrop", "zipFile", async f => {
  pending.zip = await f.arrayBuffer(); pending.zipName = f.name;
  $("zipName").textContent = `✓ ${f.name} (${Math.round(f.size/1024)} KB) ready — index.html will be checked on publish`;
});
wireDrop("thumbDrop", "thumbFile", f => {
  const img = new Image();
  img.onload = () => {
    const scale = Math.min(1, 800 / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    pending.thumbnail = c.toDataURL("image/jpeg", 0.85);
    $("thumbPreview").src = pending.thumbnail; $("fThumbUrl").value = "";
    URL.revokeObjectURL(img.src);
  };
  img.src = URL.createObjectURL(f);
});
$("fThumbUrl").addEventListener("input", () => {
  if ($("fThumbUrl").value.trim()){ pending.thumbnail = ""; $("thumbPreview").src = $("fThumbUrl").value.trim(); }
});
$("fName").addEventListener("input", () => {
  if (!editingSlug) $("fSlug").placeholder = AG.slugify($("fName").value);
  updateSlugHint();
});
$("fSlug").addEventListener("input", updateSlugHint);
function currentSlug(){ return AG.slugify($("fSlug").value || $("fName").value); }
function updateSlugHint(){ $("slugHint").textContent = "Play link: play.html?slug=" + currentSlug(); }

function msg(text, ok){ const m = $("formMsg"); m.textContent = text; m.className = "form-msg " + (ok ? "ok" : "err"); }

$("gameForm").addEventListener("submit", async e => {
  e.preventDefault();
  const name = $("fName").value.trim(), desc = $("fDesc").value.trim(), slug = currentSlug();
  if (!name) return msg("Give the game a title first.", false);
  if (!desc) return msg("Add a short description — players see it on the play page.", false);
  const existing = await AG.get(slug);
  const builtin = GAMES.some(g => g.slug === slug && !g.custom);
  if (builtin) return msg(`“${slug}” is already used by a built-in game. Change the slug.`, false);
  if (existing && editingSlug !== slug) return msg(`You already added a game with slug “${slug}”. Edit it below or change the slug.`, false);

  const game = {
    slug, name, desc, cat: $("fCat").value, diff: $("fDiff").value,
    controls: $("fControls").value.trim() || "Mouse · Touch",
    how: $("fHow").value.trim() || desc,
    trending: $("fTrending").checked, pick: $("fPick").checked,
    status: $("fStatus").value, sourceType: srcType,
    thumbnail: pending.thumbnail || $("fThumbUrl").value.trim() || (existing && existing.thumbnail) || "",
    createdAt: (existing && existing.createdAt) || Date.now(), updatedAt: Date.now()
  };
  if (srcType === "url"){
    const url = $("fUrl").value.trim();
    if (!/^https?:\/\//i.test(url)) return msg("Enter the full game URL starting with https://", false);
    game.url = url;
  } else if (srcType === "html"){
    if (!pending.html && !(existing && existing.html)) return msg("Choose the game's .html file first.", false);
    game.html = pending.html || existing.html; game.fileName = pending.htmlName || existing.fileName || "";
  } else {
    if (!pending.zip && !(existing && existing.zip)) return msg("Choose the game's .zip file first.", false);
    game.zip = pending.zip || existing.zip; game.fileName = pending.zipName || existing.fileName || "";
    try { await AG.zipToPlayableHTML(game.zip.slice(0)); }
    catch(err){ return msg("ZIP check failed: " + err.message, false); }
  }
  await AG.put(game);
  if (editingSlug && editingSlug !== slug) await AG.del(editingSlug);
  await AG.refresh();
  msg(game.status === "published"
    ? `🚀 “${name}” is live! It now appears on Home and in the Library. Play link: play.html?slug=${slug}`
    : `💾 “${name}” saved as draft (hidden from players).`, true);
  resetForm(); renderMine();
});

function resetForm(){
  $("gameForm").reset(); editingSlug = null;
  pending = { html: null, htmlName: "", zip: null, zipName: "", thumbnail: "" };
  $("htmlName").textContent = ""; $("zipName").textContent = "";
  $("thumbPreview").removeAttribute("src");
  $("formTitle").textContent = "Add a new game";
  $("publishBtn").textContent = "🚀 Publish game";
  updateSlugHint();
}
$("resetBtn").addEventListener("click", () => { resetForm(); msg("", true); });

async function renderMine(){
  const mine = (await AG.all()).sort((a,b) => (b.updatedAt||b.createdAt||0) - (a.updatedAt||a.createdAt||0));
  $("myCount").textContent = mine.length
    ? `${mine.length} game${mine.length !== 1 ? "s" : ""} added by you on this device.`
    : "No games added yet — your first one takes a minute above.";
  $("myGames").innerHTML = mine.map(g => `
    <div class="my-game">
      ${g.thumbnail ? `<img src="${AG.esc(g.thumbnail)}" alt="">` : `<img alt="">`}
      <div class="mg-meta"><b>${AG.esc(g.name)}</b>
        <span>${AG.esc(CAT_LABEL[g.cat] || g.cat)} · ${AG.esc(g.sourceType || "url")} · play.html?slug=${AG.esc(g.slug)}</span></div>
      <span class="status-pill status-${g.status === "draft" ? "draft" : "published"}">${g.status === "draft" ? "Draft" : "Live"}</span>
      <a class="btn-ghost" style="text-decoration:none" href="play.html?slug=${encodeURIComponent(g.slug)}" target="_blank" rel="noopener">▶ Play</a>
      <button class="btn-ghost" data-edit="${AG.esc(g.slug)}" type="button">Edit</button>
      <button class="btn-ghost" data-toggle="${AG.esc(g.slug)}" type="button">${g.status === "draft" ? "Publish" : "Unpublish"}</button>
      <button class="btn-danger" data-del="${AG.esc(g.slug)}" type="button">Delete</button>
    </div>`).join("");
  $("myGames").querySelectorAll("[data-edit]").forEach(b => b.addEventListener("click", () => editGame(b.dataset.edit)));
  $("myGames").querySelectorAll("[data-toggle]").forEach(b => b.addEventListener("click", async () => {
    const g = await AG.get(b.dataset.toggle);
    g.status = g.status === "draft" ? "published" : "draft"; g.updatedAt = Date.now();
    await AG.put(g); await AG.refresh(); renderMine();
  }));
  $("myGames").querySelectorAll("[data-del]").forEach(b => b.addEventListener("click", async () => {
    const g = await AG.get(b.dataset.del);
    if (!confirm(`Delete “${g.name}” from AwaisGames? This cannot be undone.`)) return;
    await AG.del(g.slug); await AG.refresh(); renderMine();
  }));
}
async function editGame(slug){
  const g = await AG.get(slug); if (!g) return;
  editingSlug = slug; resetFormKeep();
  $("fName").value = g.name; $("fSlug").value = g.slug; $("fDesc").value = g.desc || "";
  $("fCat").value = g.cat || "arcade"; $("fDiff").value = g.diff || "Normal";
  $("fControls").value = g.controls || ""; $("fHow").value = g.how || "";
  $("fTrending").checked = !!g.trending; $("fPick").checked = !!g.pick;
  $("fStatus").value = g.status || "published";
  document.querySelector(`.src-tab[data-src="${g.sourceType || "url"}"]`).click();
  if (g.url) $("fUrl").value = g.url;
  if (g.html) $("htmlName").textContent = `✓ Current file: ${g.fileName || "game.html"} — choose a new one only to replace it`;
  if (g.zip) $("zipName").textContent = `✓ Current file: ${g.fileName || "game.zip"} — choose a new one only to replace it`;
  if (g.thumbnail){ $("thumbPreview").src = g.thumbnail; if (/^https?:/.test(g.thumbnail)) $("fThumbUrl").value = g.thumbnail; }
  $("formTitle").textContent = "Edit: " + g.name;
  $("publishBtn").textContent = "💾 Save changes";
  updateSlugHint();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function resetFormKeep(){ pending = { html: null, htmlName: "", zip: null, zipName: "", thumbnail: "" }; }

/* ---- export / import ---- */
$("exportBtn").addEventListener("click", async () => {
  const blob = new Blob([await AG.exportJSON()], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = "awaisgames-my-games.json"; a.click();
  URL.revokeObjectURL(a.href);
  $("ioMsg").textContent = "Backup downloaded. Keep it safe — importing it on any device restores your games.";
  $("ioMsg").className = "form-msg ok";
});
$("importBtn").addEventListener("click", () => $("importFile").click());
$("importFile").addEventListener("change", async () => {
  const f = $("importFile").files[0]; if (!f) return;
  try {
    const n = await AG.importJSON(await f.text());
    $("ioMsg").textContent = `Imported ${n} game${n !== 1 ? "s" : ""}. They are now in your list below.`;
    $("ioMsg").className = "form-msg ok"; renderMine();
  } catch(err){
    $("ioMsg").textContent = "Import failed: " + err.message; $("ioMsg").className = "form-msg err";
  }
  $("importFile").value = "";
});

if (sessionStorage.getItem(SESSION_KEY) === "1") showPanel(); else showLogin();
wgRenderSide();


/* ---- site settings + manage ALL games (built-in 34 editable/deletable) ---- */
function fillSettings(){
  const st = AG.getSettings();
  $("sTitle").value = st.siteTitle || "";
  $("sHeroTitle").value = st.heroTitle || "";
  $("sHeroText").value = st.heroText || "";
  $("sFooter").value = st.footerText || "";
  const cats = (st.categories && st.categories.length) ? st.categories
    : CATEGORIES.filter(c => c.id !== "all");
  $("sCategories").value = cats.map(c => `${c.id} = ${c.label}`).join("\n");
  const feat = $("sFeatured");
  feat.innerHTML = '<option value="">Auto (rotates daily)</option>' +
    GAMES.filter(g => !g.hidden).map(g => `<option value="${AG.esc(g.slug)}">${AG.esc(g.name)}</option>`).join("");
  feat.value = st.featuredSlug || "";
  $("fCat").innerHTML = CATEGORIES.filter(c => c.id !== "all")
    .map(c => `<option value="${AG.esc(c.id)}">${AG.esc(c.label)}</option>`).join("");
  fillManageList();
}
function fillManageList(keep){
  const sel = $("mGame"), prev = keep || sel.value;
  sel.innerHTML = GAMES.map(g =>
    `<option value="${AG.esc(g.slug)}">${AG.esc(g.name)}${g.custom ? " (added by you)" : " (built-in)"}${g.hidden ? " — deleted/hidden" : ""}</option>`).join("");
  if ([...sel.options].some(o => o.value === prev)) sel.value = prev;
  fillManageForm();
}
function fillManageForm(){
  const g = GAMES.find(x => x.slug === $("mGame").value); if (!g) return;
  const ov = (AG.getSettings().gameOverrides || {})[g.slug] || {};
  $("mName").value = g.name; $("mDesc").value = g.desc || "";
  $("mCat").innerHTML = CATEGORIES.filter(c => c.id !== "all")
    .map(c => `<option value="${AG.esc(c.id)}">${AG.esc(c.label)}</option>`).join("");
  $("mCat").value = g.cat; $("mDiff").value = g.diff || "Normal";
  $("mControls").value = g.controls || "";
  $("mThumb").value = ov.coverUrl || (g.custom ? (g.coverUrl || "") : "");
  $("mOrder").value = ov.order ?? "";
  $("mTrending").checked = !!g.trending; $("mPick").checked = !!g.pick;
  $("mHidden").checked = !!g.hidden;
  $("deleteBuiltinBtn").textContent = g.hidden ? "♻ Restore to site" : "🗑 Delete from site";
}
$("mGame").addEventListener("change", fillManageForm);
$("saveSettingsBtn").addEventListener("click", () => {
  const cats = $("sCategories").value.split("\n").map(line => {
    const m = line.split("="); if (m.length < 2) return null;
    const id = AG.slugify(m[0]), label = m.slice(1).join("=").trim();
    return id && label ? { id, label } : null;
  }).filter(Boolean);
  AG.saveSettings({
    siteTitle: $("sTitle").value.trim(), heroTitle: $("sHeroTitle").value.trim(),
    heroText: $("sHeroText").value.trim(), footerText: $("sFooter").value.trim(),
    featuredSlug: $("sFeatured").value, categories: cats
  });
  $("settingsMsg").textContent = "✓ Site settings saved. Open Home to see them live.";
  $("settingsMsg").className = "form-msg ok";
  fillSettings();
});
$("resetSettingsBtn").addEventListener("click", () => {
  if (!confirm("Reset title, hero, categories and footer to original? (Game edits stay.)")) return;
  const st = AG.getSettings();
  AG.saveSettings({ siteTitle:"", heroTitle:"", heroText:"", footerText:"", featuredSlug:"", categories:[] });
  location.reload();
});
async function saveOverride(patch, note){
  const slug = $("mGame").value;
  const g = GAMES.find(x => x.slug === slug);
  if (g && g.custom){
    const rec = await AG.get(slug);
    Object.assign(rec, { name:$("mName").value.trim() || rec.name, desc:$("mDesc").value.trim(),
      cat:$("mCat").value, diff:$("mDiff").value, controls:$("mControls").value.trim(),
      trending:$("mTrending").checked, pick:$("mPick").checked,
      status:$("mHidden").checked ? "draft" : "published",
      thumbnail:$("mThumb").value.trim() || rec.thumbnail, updatedAt:Date.now() }, patch || {});
    await AG.put(rec);
  } else {
    const st = AG.getSettings(), ov = st.gameOverrides || {};
    ov[slug] = Object.assign({}, ov[slug], {
      name:$("mName").value.trim(), desc:$("mDesc").value.trim(), cat:$("mCat").value,
      diff:$("mDiff").value, controls:$("mControls").value.trim(),
      coverUrl:$("mThumb").value.trim(), order:$("mOrder").value,
      trending:$("mTrending").checked, pick:$("mPick").checked, hidden:$("mHidden").checked
    }, patch || {});
    AG.saveSettings({ gameOverrides: ov });
  }
  await AG.refresh();
  $("manageMsg").textContent = note || "✓ Saved. Home/Library updated.";
  $("manageMsg").className = "form-msg ok";
  fillManageList(slug); renderMine();
}
$("saveOverrideBtn").addEventListener("click", () => saveOverride());
$("deleteBuiltinBtn").addEventListener("click", async () => {
  const g = GAMES.find(x => x.slug === $("mGame").value);
  if (!g.hidden && !confirm(`Delete “${g.name}” from the site? It disappears from Home, Library and search. You can restore it here anytime.`)) return;
  $("mHidden").checked = !g.hidden;
  await saveOverride({ hidden: !g.hidden },
    g.hidden ? `♻ “${g.name}” restored to the site.` : `🗑 “${g.name}” deleted from the site (restore here anytime).`);
});
$("resetOverrideBtn").addEventListener("click", async () => {
  const slug = $("mGame").value, st = AG.getSettings(), ov = st.gameOverrides || {};
  delete ov[slug]; AG.saveSettings({ gameOverrides: ov });
  await AG.refresh(); fillManageList(slug);
  $("manageMsg").textContent = "✓ Reset to original.";
  $("manageMsg").className = "form-msg ok";
});
const _showPanel = showPanel;
showPanel = function(){ _showPanel(); AG.ready.then(fillSettings); };
if (!$("panel").hidden) AG.ready.then(fillSettings);
