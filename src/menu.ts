import { siteConfig } from "./config";
import { getJournal, getResearch } from "./lib/content";

export type SectionKey =
  | "status"
  | "career"
  | "projects"
  | "research"
  | "journal";

export type MenuItem = {
  key: SectionKey;
  no: string;
  label: string;
  zh: string;
  href: string;
  desc: string;
  /** Shown in the menu but not selectable: the section has no content yet. */
  locked: boolean;
};

/**
 * The main menu. Sections backed by src/config.ts disappear when their data
 * is removed; Research and Journal stay visible as locked slots until their
 * first entry is published.
 */
export async function getMenu(): Promise<MenuItem[]> {
  const [research, journal] = await Promise.all([getResearch(), getJournal()]);
  const hasCareer =
    (siteConfig.experience?.length ?? 0) + (siteConfig.education?.length ?? 0) >
    0;
  const hasProjects = (siteConfig.projects?.length ?? 0) > 0;

  const items: (Omit<MenuItem, "no"> & { show: boolean })[] = [
    {
      key: "status",
      label: "Status",
      zh: "状态",
      href: "/status/",
      desc: "Bio, parameters and skill set",
      locked: false,
      show: true,
    },
    {
      key: "career",
      label: "Career",
      zh: "履历",
      href: "/career/",
      desc: "Quest log: work experience and education",
      locked: false,
      show: hasCareer,
    },
    {
      key: "projects",
      label: "Projects",
      zh: "项目",
      href: "/projects/",
      desc: "Things I have built",
      locked: false,
      show: hasProjects,
    },
    {
      key: "research",
      label: "Research",
      zh: "研究",
      href: "/research/",
      desc: research.length
        ? "Research files, status and key results"
        : "Locked: research files are on the way",
      locked: research.length === 0,
      show: true,
    },
    {
      key: "journal",
      label: "Journal",
      zh: "日志",
      href: "/journal/",
      desc: journal.length
        ? "Posts and notes"
        : "Locked: the first entry is not written yet",
      locked: journal.length === 0,
      show: true,
    },
  ];

  return items
    .filter((item) => item.show)
    .map(({ show, ...item }, i) => ({
      ...item,
      no: String(i + 1).padStart(2, "0"),
    }));
}
