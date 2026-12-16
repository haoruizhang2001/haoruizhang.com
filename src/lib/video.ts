// Turns a YouTube or Bilibili link into an embeddable player URL. Links from
// other sites return null and are shown as plain links instead.

export type VideoEmbed = { site: "YouTube" | "Bilibili"; src: string };

export function videoEmbed(url: string): VideoEmbed | null {
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return null;
  }
  const host = u.hostname.replace(/^(www|m)\./, "");

  // youtube.com/watch?v=ID, youtu.be/ID, youtube.com/shorts/ID, /live/ID
  let id: string | null = null;
  if (host === "youtu.be") id = u.pathname.slice(1);
  else if (host === "youtube.com") {
    id =
      u.searchParams.get("v") ??
      u.pathname.match(/^\/(?:shorts|live|embed)\/([\w-]+)/)?.[1] ??
      null;
  }
  if (id && /^[\w-]{6,}$/.test(id)) {
    const start = parseInt(u.searchParams.get("t") ?? "", 10);
    return {
      site: "YouTube",
      src:
        `https://www.youtube-nocookie.com/embed/${id}` +
        (start > 0 ? `?start=${start}` : ""),
    };
  }

  // bilibili.com/video/BVxxxx (optionally ?p=2 for a part)
  if (host === "bilibili.com") {
    const bvid = u.pathname.match(/\/video\/(BV[\w]+)/i)?.[1];
    if (bvid) {
      const page = parseInt(u.searchParams.get("p") ?? "1", 10) || 1;
      return {
        site: "Bilibili",
        src: `https://player.bilibili.com/player.html?bvid=${bvid}&page=${page}&autoplay=0&high_quality=1`,
      };
    }
  }

  return null;
}
