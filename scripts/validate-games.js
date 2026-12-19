#!/usr/bin/env node
"use strict";

/**
 * AwaisGames repository validator.
 * Checks the source-of-truth game folders before deployment.
 */
const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");
const gamesRoot = path.join(root, "games");
const allowedCategories = new Set(["puzzle", "racing", "arcade", "2player", "3d", "board"]);
const errors = [];
const warnings = [];
const slugs = [];

for (const entry of fs.readdirSync(gamesRoot, { withFileTypes: true })) {
  if (!entry.isDirectory() || entry.name.startsWith("_") || entry.name.startsWith(".")) continue;
  const slug = entry.name;
  const dir = path.join(gamesRoot, slug);
  const html = path.join(dir, "index.html");
  const json = path.join(dir, "game.json");

  if (!fs.existsSync(html)) {
    errors.push(`${slug}: missing index.html`);
    continue;
  }
  if (!fs.existsSync(json)) {
    errors.push(`${slug}: missing game.json`);
    continue;
  }

  let meta;
  try {
    meta = JSON.parse(fs.readFileSync(json, "utf8"));
  } catch (error) {
    errors.push(`${slug}: invalid game.json (${error.message})`);
    continue;
  }

  if (!meta.name || typeof meta.name !== "string") errors.push(`${slug}: game.json needs a string "name"`);
  if (!allowedCategories.has(meta.cat)) errors.push(`${slug}: invalid cat "${meta.cat}"`);
  if (!meta.desc || typeof meta.desc !== "string") warnings.push(`${slug}: missing description`);
  if (!meta.controls || typeof meta.controls !== "string") warnings.push(`${slug}: missing controls`);
  slugs.push(slug);
}

const registry = path.join(root, "assets", "games-data.js");
if (!fs.existsSync(registry)) errors.push("Missing generated assets/games-data.js");
const generatedPages = path.join(root, "game");
for (const slug of slugs) {
  if (!fs.existsSync(path.join(generatedPages, `${slug}.html`))) {
    errors.push(`${slug}: generated page game/${slug}.html is missing; run node build.js`);
  }
}

console.log(`AwaisGames validation: ${slugs.length} registered games`);
for (const warning of warnings) console.warn(`WARNING: ${warning}`);
if (errors.length) {
  for (const error of errors) console.error(`ERROR: ${error}`);
  process.exit(1);
}
console.log("All game folders, metadata and generated game pages are valid.");
