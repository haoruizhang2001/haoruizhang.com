import { getCollection } from "astro:content";
import { existsSync } from "node:fs";
import { join } from "node:path";

// Drafts are visible while developing and left out of the built site.
const visible = (entry: { data: { draft: boolean } }) =>
  import.meta.env.DEV || !entry.data.draft;

const newestFirst = (
  a: { data: { date: Date } },
  b: { data: { date: Date } },
) => b.data.date.getTime() - a.data.date.getTime();

export async function getSideQuests() {
  return (await getCollection("sideQuests", visible)).sort(newestFirst);
}

// Research is ordered by `order` (lowest first), then newest first.
export async function getResearch() {
  return (await getCollection("research", visible)).sort(
    (a, b) =>
      a.data.order - b.data.order ||
      (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0),
  );
}

export const formatDate = (date: Date) => date.toISOString().slice(0, 10);

export const readingMinutes = (body: string | undefined) =>
  Math.max(1, Math.round((body ?? "").split(/\s+/).filter(Boolean).length / 220));

export type GameEntry = Awaited<ReturnType<typeof getGames>>[number];

// Games, in file order; GameLog groups and orders them.
export async function getGames() {
  return getCollection("games");
}

export const gameYear = (game: GameEntry) => game.data.until ?? game.data.year;

export const gameHref = (game: GameEntry) => `/side-quests/games/${game.id}/`;
// The cover: public/games/<steam app id>.jpg, else for a PlayStation game
// public/games/psn-<PSNProfiles id>.jpg (its Steam store image where the game
// is also sold on Steam, otherwise its PlayStation Store cover art). No file,
// no cover.
const coverFile = (name: string) =>
  existsSync(join(process.cwd(), "public", "games", name)) ? `/games/${name}` : "";
export const gameCover = (game: GameEntry) =>
  game.data.steam
    ? `/games/${game.data.steam}.jpg`
    : game.data.psn
      ? coverFile(`psn-${game.data.psn.split("-")[0]}.jpg`)
      : "";
export const gameSpan = (game: GameEntry) =>
  game.data.until && game.data.until !== game.data.year
    ? `${game.data.year} – ${game.data.until}`
    : "";
// Class for each status stamp (see `.stamp` in global.css).
export const gameStampClass = {
  Playing: "stamp--solid",
  "100% Achievements": "",
  Cleared: "",
  Dropped: "stamp--muted",
} as const;

export type GameStatus = keyof typeof gameStampClass;

// The status stamp. Playing and Dropped come from the file; otherwise a
// complete set reads "100% Achievements" (it implies Cleared), and a game
// with a clear date, or `status: "Cleared"`, reads Cleared.
export const gameStatus = ({ data }: GameEntry): GameStatus | undefined => {
  if (data.status === "Playing" || data.status === "Dropped") return data.status;
  if (data.achievements) return "100% Achievements";
  if (data.status === "Cleared" || data.cleared) return "Cleared";
  return undefined;
};

// Share of achievements or trophies earned, 0 to 1 (the better platform);
// undefined when there are none to count.
export const gameProgress = ({ data }: GameEntry) => {
  const parts = [
    data.achievementsTotal ? (data.achievementsUnlocked ?? 0) / data.achievementsTotal : undefined,
    data.trophiesTotal ? (data.trophiesEarned ?? 0) / data.trophiesTotal : undefined,
  ].filter((part) => part !== undefined);
  return parts.length ? Math.max(...parts) : undefined;
};
