#!/usr/bin/env node
// Writes each game's all-time Steam play time into the `hours` field of its
// file in src/content/games/ (games with a `steam` app ID only).
//
//   STEAM_API_KEY=... node scripts/steam-hours.mjs [steam id]
//
// The key comes from https://steamcommunity.com/dev/apikey and is sent in the
// x-webapi-key header. Without STEAM_API_KEY the request is sent without a
// key, which works only where something adds it on the way (as the Claude
// Code cloud environment does). The Steam profile's game details must be
// public while this runs.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const STEAM_ID = process.argv[2] ?? process.env.STEAM_ID ?? "76561198969716219";
const DIR = new URL("../src/content/games/", import.meta.url).pathname;

const url =
  "https://api.steampowered.com/IPlayerService/GetOwnedGames/v1/" +
  `?steamid=${STEAM_ID}&include_played_free_games=1&include_appinfo=1`;
const headers = process.env.STEAM_API_KEY
  ? { "x-webapi-key": process.env.STEAM_API_KEY }
  : {};

const res = await fetch(url, { headers });
if (!res.ok) {
  console.error(`Steam answered ${res.status} ${res.statusText}. Check the key.`);
  process.exit(1);
}
const games = (await res.json()).response?.games;
if (!games?.length) {
  console.error("Steam returned no games: is the profile's game details public?");
  process.exit(1);
}
const minutes = new Map(games.map((g) => [g.appid, g.playtime_forever]));

// Whole hours from 10 h up, one decimal below that.
const toHours = (min) => {
  const h = min / 60;
  return h >= 10 ? Math.round(h) : Math.round(h * 10) / 10;
};

let updated = 0;
for (const file of (await readdir(DIR)).filter((f) => f.endsWith(".md"))) {
  const path = join(DIR, file);
  const text = await readFile(path, "utf8");
  const end = text.indexOf("\n---", 3);
  const front = text.slice(0, end);
  const id = Number(front.match(/^steam:\s*(\d+)/m)?.[1]);
  if (!id) continue;
  if (!minutes.has(id)) {
    console.warn(`${file}: app ${id} is not in the library (or is private)`);
    continue;
  }
  const line = `hours: ${toHours(minutes.get(id))}`;
  const next = /^hours:.*$/m.test(front)
    ? front.replace(/^hours:.*$/m, line)
    : front.replace(/^(steam:.*)$/m, `${line}\n$1`);
  if (next !== front) {
    await writeFile(path, next + text.slice(end));
    updated++;
  }
  console.log(`${file}: ${line}`);
}
console.log(`Updated ${updated} file(s).`);
