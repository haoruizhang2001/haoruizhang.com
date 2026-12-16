import { getCollection } from "astro:content";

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
export const gameCover = (game: GameEntry) =>
  game.data.steam ? `/games/${game.data.steam}.jpg` : "";
export const gameSpan = (game: GameEntry) =>
  game.data.until && game.data.until !== game.data.year
    ? `${game.data.year} – ${game.data.until}`
    : "";
// Class for each status stamp (see `.stamp` in global.css).
export const gameStampClass = {
  Playing: "stamp--solid",
  Cleared: "",
  Dropped: "stamp--muted",
} as const;

// The status shown: the one in the file, else Cleared for a game with a
// clear date.
export const gameStatus = (game: GameEntry) =>
  game.data.status ?? (game.data.cleared ? ("Cleared" as const) : undefined);

// "46/50 achievements", or nothing when the count is unknown or complete
// (a complete set shows the trophy mark instead).
export const gameAchievements = ({
  achievements,
  achievementsUnlocked: unlocked,
  achievementsTotal: total,
}: {
  achievements: boolean;
  achievementsUnlocked?: number;
  achievementsTotal?: number;
}) =>
  !achievements && unlocked !== undefined && total ? `${unlocked}/${total} achievements` : "";

// All-time hours, as Steam reports them, e.g. "1,010 h all time".
// Steam counts in minutes, so 0 means a few minutes at most.
export const gameHours = (hours: number) =>
  `${hours > 0 ? hours.toLocaleString("en-US", { maximumFractionDigits: 1 }) : "<0.1"} h all time`;
