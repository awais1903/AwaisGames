#!/usr/bin/env node
"use strict";
// Tiny dependency-free local preview server for the static portal.
const http = require("http");
const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");
const port = Number(process.env.PORT || 4173);
const mime = {
  ".html":"text/html; charset=utf-8", ".css":"text/css; charset=utf-8",
  ".js":"text/javascript; charset=utf-8", ".json":"application/json; charset=utf-8",
  ".png":"image/png", ".jpg":"image/jpeg", ".jpeg":"image/jpeg",
  ".webp":"image/webp", ".svg":"image/svg+xml", ".ico":"image/x-icon",
  ".xml":"application/xml; charset=utf-8", ".txt":"text/plain; charset=utf-8",
  ".mp3":"audio/mpeg", ".ogg":"audio/ogg", ".wav":"audio/wav",
  ".woff":"font/woff", ".woff2":"font/woff2"
};
http.createServer((req, res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname); }
  catch { res.writeHead(400).end("Bad request"); return; }
  let file = path.resolve(root, "." + pathname);
  if (!file.startsWith(root)) { res.writeHead(403).end("Forbidden"); return; }
  if (pathname.endsWith("/")) file = path.join(file, "index.html");
  fs.stat(file, (err, stat) => {
    if (err || !stat.isFile()) { res.writeHead(404).end("Not found"); return; }
    res.writeHead(200, { "Content-Type": mime[path.extname(file).toLowerCase()] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  });
}).listen(port, () => console.log(`AwaisGames preview: http://localhost:${port}`));
