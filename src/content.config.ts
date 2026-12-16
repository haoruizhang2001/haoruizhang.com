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

export const collections = { sideQuests, research };
