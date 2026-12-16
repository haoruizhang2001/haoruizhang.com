# haoruizhang.com

Source for my personal portfolio site, live at **[haoruizhang.com](https://haoruizhang.com)**.

I'm Henry (Haorui) Zhang, a data scientist working across machine learning, LLM/AI systems and quantitative finance. The site is laid out like a game menu: a title screen with a command list, one page per section (status, career, research, side quests), and a full-screen wipe between pages. My background, skills, experience and education live in one file, [`src/config.ts`](src/config.ts). Side quests (posts about games and life), research write-ups and projects are Markdown files under [`src/content/`](src/content/).

## Stack

- [Astro](https://astro.build/) 5 — static site generator
- [Tailwind CSS](https://tailwindcss.com/) v4
- [Tabler Icons](https://tabler.io/icons)
- TypeScript for the site configuration
- GitHub Actions → GitHub Pages on every push to `main`; `public/CNAME` pins the custom domain

## Layout

```
src/
  config.ts            # profile content: name, bio, skills, stats, experience, education
  content.config.ts    # schemas for the two Markdown collections
  content/
    side-quests/       # one .md per post (category: Games or Life)
    games/             # one .md per game in the game log, plus its screenshots
    research/          # one .md per research file or project
  menu.ts              # the sections shown on the title screen
  layouts/BaseLayout.astro   # head, page transition, keyboard handling
  pages/               # index (menu), status, career, research/, side-quests/, 404
  components/          # PageHead, Reading, SocialLinks, EmptyState, LockIcon
  styles/global.css    # design tokens and all component styles
public/
  CNAME                # custom domain
  favicon.svg
  apple-touch-icon.png # generated, see below
  og.png               # link preview image, generated, see below
scripts/
  og-card.html             # source of og.png
  make-social-images.sh    # renders og.png and apple-touch-icon.png
.github/workflows/
  deploy.yml           # build + deploy to GitHub Pages on push to main
  build.yml            # build check on pull requests
```

## Writing

Add a Markdown file to `src/content/side-quests/` or `src/content/research/`; the front matter fields are defined in `src/content.config.ts`. An entry with `draft: true` is visible under `npm run dev` only. Research and Side Quests show as locked on the title screen until each has a published entry. The `sample-*.md` files are drafts that show what the layouts support.

### Adding a game

Each game in the game log is one file in `src/content/games/`, named the way its page URL should read (`silent-hill-f.md` becomes `/side-quests/games/silent-hill-f/`). Only `name` and `year` are required:

```markdown
---
name: "Silent Hill f"
year: 2026
status: "Cleared"        # Playing, Cleared (beaten) or Dropped
achievements: true       # every achievement unlocked
platform: "Steam"
hours: 30
rating: 9                # out of 10
note: "One line, shown on the timeline and under the title."
steam: 2947440           # Steam app ID: cover at public/games/2947440.jpg
videos:
  - url: "https://www.bilibili.com/video/BV..."   # or a YouTube link
    title: "Final boss"
screenshots:
  - src: ./silent-hill-f/01.jpg                   # image beside this file
    caption: "Optional caption"
---

Write-up for the game page goes here.
```

## Link preview and icons

`public/og.png` is the image shown when a link to the site is shared. It is rendered from `scripts/og-card.html`, which has the name and title written into it, so edit that file if they change and then run:

```bash
./scripts/make-social-images.sh
```

The script needs macOS and Google Chrome. It also re-renders `public/apple-touch-icon.png` from `public/favicon.svg`.

## Local development

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
npm run preview
```

## Credits

Built on the [DevPortfolio](https://github.com/RyanFitzgerald/devportfolio) template by Ryan Fitzgerald, released under the MIT License (see [`LICENSE.md`](LICENSE.md)). [`CHANGELOG.md`](CHANGELOG.md) is the template's changelog.
