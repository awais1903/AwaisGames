"use strict";
/* AwaisGames developer registry.
   Built-in games come from games-data.js (34 games). Games added in
   /developer are stored in this browser's IndexedDB (large HTML/ZIP files
   do not fit localStorage) and merged into GAMES at runtime, so home,
   library, search and play pages all see them with no code edits.
   NOTE: this is a static site with no server — added games live on the
   device/browser where they were added. Use Export JSON in /developer
   to back them up or move them to another device. */
window.AG = (() => {
  const DB = "awaisgames.developer.v1", STORE = "games";
  let dbp = null;
  function db(){
    if (!dbp) dbp = new Promise((res, rej) => {
      const r = indexedDB.open(DB, 1);
      r.onupgradeneeded = () => r.result.createObjectStore(STORE, { keyPath: "slug" });
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
    return dbp;
  }
  async function tx(mode, fn){
    const d = await db();
    return new Promise((res, rej) => {
      const t = d.transaction(STORE, mode), s = t.objectStore(STORE);
      const out = fn(s);
      t.oncomplete = () => res(out && out._v);
      t.onerror = () => rej(t.error);
      if (out && out.addEventListener) out.addEventListener("success", () => { out._v = out.result; });
    });
  }
  const all = () => tx("readonly", s => s.getAll()).then(v => v || []);
  const get = slug => tx("readonly", s => s.get(slug));
  const put = g => tx("readwrite", s => s.put(g));
  const del = slug => tx("readwrite", s => s.delete(slug));

  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const slugify = s => String(s || "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "my-game";
  const PALETTES = [["#7c3aed","#312e81"],["#0891b2","#164e63"],["#dc2626","#7f1d1d"],["#16a34a","#14532d"],["#d97706","#78350f"],["#db2777","#831843"]];

  function normalize(g){
    const i = [...g.slug].reduce((a,c) => a + c.charCodeAt(0), 0) % PALETTES.length;
    return {
      slug: g.slug, name: g.name, cat: CAT_LABEL[g.cat] ? g.cat : "arcade",
      desc: g.desc || "", how: g.how || g.desc || "", controls: g.controls || "Mouse · Touch",
      diff: ["Easy","Normal","Hard","Expert"].includes(g.diff) ? g.diff : "Normal",
      trending: !!g.trending, pick: !!g.pick, custom: true, status: g.status || "published",
      coverUrl: g.thumbnail || "", added: 1000 + Math.floor((g.createdAt || Date.now()) / 1000) % 100000,
      art: [PALETTES[i][0], PALETTES[i][1],
        `<text x="76" y="92" font-size="52" font-weight="900" text-anchor="middle" fill="#fff" opacity=".92">${esc((g.name||"?").trim().charAt(0).toUpperCase())}</text>`],
      credit: "Added via AwaisGames Developer"
    };
  }

  /* ---- site settings + built-in game overrides (localStorage, small) ---- */
  const SET_KEY = "awaisgames.settings.v1";
  function getSettings(){
    try { return JSON.parse(localStorage.getItem(SET_KEY)) || {}; } catch(e){ return {}; }
  }
  function saveSettings(patch){
    const next = Object.assign(getSettings(), patch);
    try { localStorage.setItem(SET_KEY, JSON.stringify(next)); } catch(e){}
    applySettings(); return next;
  }
  function applySettings(){
    const st = getSettings();
    if (Array.isArray(st.categories) && st.categories.length){
      CATEGORIES.splice(0, CATEGORIES.length, { id:"all", label:"All Games" },
        ...st.categories.filter(c => c.id && c.id !== "all"));
      for (const k of Object.keys(CAT_LABEL)) delete CAT_LABEL[k];
      st.categories.forEach(c => CAT_LABEL[c.id] = c.label);
    }
    const ov = st.gameOverrides || {};
    for (const g of GAMES){
      if (g.custom) continue;
      const o = ov[g.slug]; if (!o) continue;
      if (!g._orig) g._orig = { name:g.name, desc:g.desc, how:g.how, cat:g.cat, diff:g.diff,
        controls:g.controls, trending:g.trending, pick:g.pick, coverUrl:g.coverUrl || "" };
      Object.assign(g, g._orig);
      for (const k of ["name","desc","how","cat","diff","controls","trending","pick","coverUrl"])
        if (o[k] !== undefined && o[k] !== "") g[k] = o[k];
      g.hidden = !!o.hidden; g.order = (o.order === "" || o.order == null) ? null : +o.order;
    }
    GAMES.sort((a,b) => ((a.order ?? 9999) - (b.order ?? 9999)) || ((a.added||0) - (b.added||0)));
    // branding in DOM
    const applyDom = () => {
      if (st.siteTitle){
        document.querySelectorAll(".logo-text").forEach(el => el.textContent = st.siteTitle);
        if (/AwaisGames/.test(document.title)) document.title = document.title.replace(/AwaisGames/g, st.siteTitle);
      }
      if (st.footerText) document.querySelectorAll(".footer p:first-child").forEach(el => el.textContent = st.footerText);
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", applyDom);
    else applyDom();
    document.dispatchEvent(new CustomEvent("ag:settings-updated", { detail: st }));
    return st;
  }

  let custom = [];
  async function refresh(){
    try { custom = await all(); } catch(e) { custom = []; }
    // remove previously merged custom games, re-merge published ones
    for (let i = GAMES.length - 1; i >= 0; i--) if (GAMES[i].custom) GAMES.splice(i, 1);
    custom.filter(g => (g.status || "published") === "published")
      .sort((a,b) => (b.createdAt||0) - (a.createdAt||0))
      .forEach(g => { if (!GAMES.some(x => x.slug === g.slug)) GAMES.push(normalize(g)); });
    applySettings();
    document.dispatchEvent(new CustomEvent("ag:games-updated", { detail: { custom } }));
    return custom;
  }
  const ready = refresh();

  /* ---- export / import (zip stored as base64 in JSON) ---- */
  const bufToB64 = buf => { let s=""; const b=new Uint8Array(buf); for(let i=0;i<b.length;i+=8192) s+=String.fromCharCode(...b.subarray(i,i+8192)); return btoa(s); };
  const b64ToBuf = b64 => { const s=atob(b64), b=new Uint8Array(s.length); for(let i=0;i<s.length;i++) b[i]=s.charCodeAt(i); return b.buffer; };
  async function exportJSON(){
    const games = (await all()).map(g => ({ ...g, zip: g.zip ? bufToB64(g.zip) : undefined, zipEncoding: g.zip ? "base64" : undefined }));
    return JSON.stringify({ app:"AwaisGames", version:1, exportedAt:new Date().toISOString(), settings:getSettings(), games }, null, 2);
  }
  async function importJSON(text){
    const data = JSON.parse(text);
    const games = Array.isArray(data) ? data : data.games;
    if (!Array.isArray(games)) throw new Error("No games array in this file.");
    let n = 0;
    for (const g of games){
      if (!g || !g.name) continue;
      g.slug = slugify(g.slug || g.name);
      if (g.zip && g.zipEncoding === "base64") g.zip = b64ToBuf(g.zip);
      delete g.zipEncoding;
      await put(g); n++;
    }
    if (data && data.settings) saveSettings(data.settings);
    await refresh();
    return n;
  }

  /* ---- minimal ZIP reader (stored + deflate via DecompressionStream) ---- */
  async function unzip(buf){
    const v = new DataView(buf), u8 = new Uint8Array(buf);
    let eocd = -1;
    for (let i = buf.byteLength - 22; i >= 0; i--) if (v.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    if (eocd < 0) throw new Error("Not a valid ZIP file.");
    const count = v.getUint16(eocd + 10, true);
    let p = v.getUint32(eocd + 16, true);
    const files = new Map();
    for (let n = 0; n < count; n++){
      if (v.getUint32(p, true) !== 0x02014b50) break;
      const method = v.getUint16(p + 10, true);
      const csize = v.getUint32(p + 20, true);
      const nlen = v.getUint16(p + 28, true), elen = v.getUint16(p + 30, true), clen = v.getUint16(p + 32, true);
      const lho = v.getUint32(p + 42, true);
      const name = new TextDecoder().decode(u8.subarray(p + 46, p + 46 + nlen)).replace(/\\/g, "/");
      const lnlen = v.getUint16(lho + 26, true), lelen = v.getUint16(lho + 28, true);
      const start = lho + 30 + lnlen + lelen;
      const data = buf.slice(start, start + csize);
      if (!name.endsWith("/")){
        let out;
        if (method === 0) out = data;
        else if (method === 8){
          const stream = new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
          out = await new Response(stream).arrayBuffer();
        } else throw new Error("Unsupported ZIP compression in " + name);
        files.set(name, out);
      }
      p += 46 + nlen + elen + clen;
    }
    return files;
  }
  const MIME = { html:"text/html", htm:"text/html", js:"text/javascript", css:"text/css", json:"application/json",
    png:"image/png", jpg:"image/jpeg", jpeg:"image/jpeg", gif:"image/gif", webp:"image/webp", svg:"image/svg+xml",
    mp3:"audio/mpeg", wav:"audio/wav", ogg:"audio/ogg", mp4:"video/mp4", wasm:"application/wasm", txt:"text/plain" };
  async function zipToPlayableHTML(buf){
    const files = await unzip(buf);
    let entry = [...files.keys()].find(k => /(^|\/)index\.html?$/i.test(k))
             || [...files.keys()].find(k => /\.html?$/i.test(k));
    if (!entry) throw new Error("ZIP has no index.html inside.");
    const base = entry.includes("/") ? entry.slice(0, entry.lastIndexOf("/") + 1) : "";
    const urls = new Map();
    for (const [name, data] of files){
      const ext = name.split(".").pop().toLowerCase();
      urls.set(name, URL.createObjectURL(new Blob([data], { type: MIME[ext] || "application/octet-stream" })));
    }
    const resolve = ref => {
      if (/^(https?:|data:|blob:|#|mailto:)/i.test(ref)) return ref;
      const clean = ref.split(/[?#]/)[0].replace(/^\.\//, "").replace(/^\//, "");
      return urls.get(base + clean) || urls.get(clean) || ref;
    };
    // rewrite url(...) inside CSS files first
    for (const [name, data] of files){
      if (!/\.css$/i.test(name)) continue;
      const css = new TextDecoder().decode(data).replace(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g, (m, r) => `url(${resolve(r)})`);
      URL.revokeObjectURL(urls.get(name));
      urls.set(name, URL.createObjectURL(new Blob([css], { type: "text/css" })));
    }
    let html = new TextDecoder().decode(files.get(entry));
    html = html.replace(/(src|href)\s*=\s*(["'])([^"']+)\2/gi, (m, a, q, r) => `${a}=${q}${resolve(r)}${q}`);
    return html;
  }

  return { all, get, put, del, refresh, ready, esc, slugify, normalize, exportJSON, importJSON, zipToPlayableHTML,
           getSettings, saveSettings, applySettings,
           builtinCount: () => GAMES.filter(g => !g.custom).length };
})();
