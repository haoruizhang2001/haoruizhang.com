import { getCollection } from "astro:content";

// Drafts are visible while developing and left out of the built site.
const visible = (entry: { data: { draft: boolean } }) =>
  import.meta.env.DEV || !entry.data.draft;

const newestFirst = (
  a: { data: { date: Date } },
  b: { data: { date: Date } },
) => b.data.date.getTime() - a.data.date.getTime();

export async function getJournal() {
  return (await getCollection("journal", visible)).sort(newestFirst);
}

export async function getResearch() {
  return (await getCollection("research", visible)).sort(newestFirst);
}

export const formatDate = (date: Date) => date.toISOString().slice(0, 10);

export const readingMinutes = (body: string | undefined) =>
  Math.max(1, Math.round((body ?? "").split(/\s+/).filter(Boolean).length / 220));
