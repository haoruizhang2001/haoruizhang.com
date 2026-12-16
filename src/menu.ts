import { siteConfig } from "./config";
import { getGames, getResearch, getSideQuests } from "./lib/content";

export type SectionKey =
  | "status"
  | "career"
  | "research"
  | "side-quests";

export type MenuItem = {
  key: SectionKey;
  no: string;
  label: string;
  href: string;
  desc: string;
  /** Shown in the menu but not selectable: the section has no content yet. */
  locked: boolean;
};

/**
 * The main menu. Sections backed by src/config.ts disappear when their data
 * is removed; Research and Side Quests stay visible as locked slots until they have
 * content (for Side Quests, a published post or a game file).
 */
export async function getMenu(): Promise<MenuItem[]> {
  const [research, sideQuests, games] = await Promise.all([
    getResearch(),
    getSideQuests(),
    getGames(),
  ]);
  // Side Quests opens with either a published post or a logged game.
  const hasSideQuests =
    sideQuests.length + games.length > 0;
  const hasCareer =
    (siteConfig.experience?.length ?? 0) + (siteConfig.education?.length ?? 0) >
    0;

  const items: (Omit<MenuItem, "no"> & { show: boolean })[] = [
    {
      key: "status",
      label: "Status",
      href: "/status/",
      desc: "Bio and skill set",
      locked: false,
      show: true,
    },
    {
      key: "career",
      label: "Career",
      href: "/career/",
      desc: "Quest log: work experience and education",
      locked: false,
      show: hasCareer,
    },
    {
      key: "research",
      label: "Research",
      href: "/research/",
      desc: research.length
        ? "Research and builds, with status and key results"
        : "Locked: research files are on the way",
      locked: research.length === 0,
      show: true,
    },
    {
      key: "side-quests",
      label: "Side Quests",
      href: "/side-quests/",
      desc: hasSideQuests
        ? "Off the main path: games and life"
        : "Locked: the first side quest is not written yet",
      locked: !hasSideQuests,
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
