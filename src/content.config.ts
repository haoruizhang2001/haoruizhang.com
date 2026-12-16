import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Side Quests: personal posts about games and life outside work. One Markdown
// file per entry in src/content/side-quests/.
export const sideQuestCategories = ["Games", "Life"] as const;

const sideQuests = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/side-quests" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    // Which filter the post sits under on the Side Quests page.
    category: z.enum(sideQuestCategories),
    summary: z.string().optional(),
    tags: z.array(z.string()).default([]),
    // Drafts show up in `npm run dev` only, never in the built site.
    draft: z.boolean().default(false),
  }),
});

// Research: papers, ongoing work and finished projects. One Markdown file per
// entry in src/content/research/.
const research = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/research" }),
  schema: z.object({
    title: z.string(),
    // Optional: finished projects without a publication date leave it out.
    date: z.coerce.date().optional(),
    // Position in the list, lowest first. Entries that leave it out (0) come
    // first, newest date on top, so new work lands above the numbered archive.
    order: z.number().default(0),
    status: z.enum(["In progress", "Working paper", "Published", "Completed"]),
    topic: z.string().optional(),
    // Abstract shown on the card and at the top of the page.
    summary: z.string(),
    // Headline result, e.g. figure: "+55%", figureCaption: "lift over baseline".
    figure: z.string().optional(),
    figureCaption: z.string().optional(),
    authors: z.array(z.string()).default([]),
    // Journal or conference, or the context of the work (course, lab, team).
    venue: z.string().optional(),
    links: z
      .object({
        paper: z.string().optional(),
        pdf: z.string().optional(),
        code: z.string().optional(),
        slides: z.string().optional(),
      })
      .default({}),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// Games: the game log on the Side Quests page, one Markdown file per game in
// src/content/games/. The file name is the game page's URL
// (/side-quests/games/<file name>/); the body is the write-up on that page.
const games = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/games" }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      year: z.number().int(),
      // A later year, for a game played across several years; the game is
      // listed under that later year.
      until: z.number().int().optional(),
      // Cleared means the game was beaten. Leave it out when `cleared` is set:
      // a game with a clear date counts as Cleared unless it says otherwise.
      status: z.enum(["Playing", "Cleared", "Dropped"]).optional(),
      // When the game was beaten, from the Steam achievement or PlayStation
      // trophy that marks the end of the story (or a won run), and its name.
      // For a game on both, the earlier one.
      cleared: z.coerce.date().optional(),
      clearedBy: z.string().optional(),
      // A complete set: every Steam achievement, or on PlayStation the
      // platinum or every trophy. The status stamp then reads "100%
      // Achievements" and the game's card in the game log is gold.
      achievements: z.boolean().default(false),
      // When the set was completed (the earliest, across platforms).
      perfected: z.coerce.date().optional(),
      // e.g. "Steam", "PS5", "Steam / PS4".
      platform: z.string().optional(),
      // Progress, not shown: it orders years without Steam Replay shares and
      // decides which games go under "Also played". Steam achievements
      // unlocked and PlayStation trophies earned, each out of the total.
      achievementsUnlocked: z.number().int().optional(),
      achievementsTotal: z.number().int().optional(),
      trophiesEarned: z.number().int().optional(),
      trophiesTotal: z.number().int().optional(),
      // PSNProfiles game ID with its name, e.g. "15540-elden-ring": the game
      // page links to its trophy list, and a game without a Steam ID uses
      // public/games/psn-<number>.jpg as its cover when there is one.
      psn: z.string().optional(),
      // Out of 10.
      rating: z.number().min(0).max(10).optional(),
      // One line, shown on the Side Quests page and under the title.
      note: z.string().optional(),
      // Steam app ID: the cover is public/games/<id>.jpg, and the game page
      // links to the store page.
      steam: z.number().int().optional(),
      // Percent of that year's play time from Steam Replay (0.5 stands for
      // "<1%"). Not shown: it orders the year's games and decides which go
      // under "Also played".
      share: z.number().optional(),
      // YouTube or Bilibili links; each is embedded on the game page.
      videos: z
        .array(z.object({ url: z.string().url(), title: z.string().optional() }))
        .default([]),
      // Image files next to this Markdown file, e.g. ./silent-hill-f/01.jpg.
      screenshots: z
        .array(z.object({ src: image(), caption: z.string().optional() }))
        .default([]),
    }),
});

export const collections = { sideQuests, research, games };
