# haoruizhang.com

Source for my personal portfolio site, live at **[haoruizhang.com](https://haoruizhang.com)**.

I'm Henry (Haorui) Zhang, a data scientist working across machine learning, LLM/AI systems and quantitative finance. The site is laid out like a game menu: a title screen with a command list, one page per section (status, career, projects, research, journal), and a full-screen wipe between pages. My background, skills, projects, experience and education live in one file, [`src/config.ts`](src/config.ts). Journal posts and research write-ups are Markdown files under [`src/content/`](src/content/).

## Stack

- [Astro](https://astro.build/) 5 — static site generator
- [Tailwind CSS](https://tailwindcss.com/) v4
- [Tabler Icons](https://tabler.io/icons)
- TypeScript for the site configuration
- GitHub Actions → GitHub Pages on every push to `main`; `public/CNAME` pins the custom domain

## Layout

```
src/
  config.ts            # profile content: name, bio, skills, stats, projects, experience, education
  content.config.ts    # schemas for the two Markdown collections
  content/
    journal/           # one .md per post
    research/          # one .md per research file
  menu.ts              # the sections shown on the title screen
  layouts/BaseLayout.astro   # head, page transition, keyboard handling
  pages/               # index (menu), status, career, projects, research/, journal/
  components/          # PageHead, Reading, SocialLinks, EmptyState, LockIcon
  styles/global.css    # design tokens and all component styles
public/
  CNAME                # custom domain
  favicon.svg
.github/workflows/     # build + deploy to GitHub Pages
```

## Writing

Add a Markdown file to `src/content/journal/` or `src/content/research/`; the front matter fields are defined in `src/content.config.ts`. An entry with `draft: true` is visible under `npm run dev` only. Research and Journal show as locked on the title screen until each has a published entry. The `sample-*.md` files are drafts that show what the layouts support.

## Local development

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
npm run preview
```

## Credits

Built on the [DevPortfolio](https://github.com/RyanFitzgerald/devportfolio) template by Ryan Fitzgerald, released under the MIT License (see [`LICENSE.md`](LICENSE.md)). [`CHANGELOG.md`](CHANGELOG.md) is the template's changelog.
