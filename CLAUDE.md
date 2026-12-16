# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal site of Henry (Haorui) Zhang, built with Astro and Tailwind CSS v4. It is styled as a game menu: the home page is a title screen with a command list, each section is its own page, and pages change with a full-screen wipe. Colours are ink, electric blue and gold.

## Tech Stack

- **Astro**: Static site generator, with `<ClientRouter />` for page transitions and content collections for Markdown
- **Tailwind CSS v4**: Via the @tailwindcss/vite plugin
- **TypeScript**: For type-safe configuration
- **Tabler Icons**: Icon library (inlined SVG)

## Development Commands

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build
```

## Architecture

- **Profile content** (`src/config.ts`): Single source of truth for name, bio, skills, stats, experience and education
- **Long-form content** (`src/content/side-quests/`, `src/content/research/`, `src/content/games/`): One Markdown file per entry; schemas are in `src/content.config.ts`. Side Quests are personal posts about games and life; each has a `category` (`Games` or `Life`) that the list page filters by with CSS-only radio buttons (the section was called Journal; `/journal` redirects to `/side-quests/`). Games are one Markdown file each in `src/content/games/` (fields in `src/content.config.ts`): the Side Quests page shows them as a timeline (`GameLog.astro`), and each has its own page at `/side-quests/games/<file name>/` with recordings (`videos`: YouTube or Bilibili links, embedded by `src/lib/video.ts`), the file's body as notes, and `screenshots` (image files beside the Markdown file, optimised by Astro). Covers are downloaded files at `public/games/<steam app id>.jpg`. `hours` is the game's all-time play time (Steam keeps no per-year hours), so it is labelled "all time" and not added up per year; `node scripts/steam-hours.mjs` refreshes it from the Steam Web API. Games from before 2026 are filed under the year Steam last saw them played (Steam keeps no first-played date); in years without Steam Replay shares, games are ordered by hours and those under 2 hours go under "Also played". Steam achievements fill `achievementsUnlocked`/`achievementsTotal`, `cleared` + `clearedBy` (date and name of the achievement that marks beating the game; a game with `cleared` shows as Cleared without a `status`) and `perfected` (the day the last achievement was unlocked). Games with `achievements: true` also appear in the trophy room above the game log (`TrophyRoom.astro`): a timeline of `perfected` dates and a shelf of plaques. Research holds papers, ongoing work and finished projects (there is no separate Projects section; `/projects` redirects to `/research/`)
- **Menu** (`src/menu.ts`): The list of sections, with numbering and locked state. Page headings read from it
- **Layout** (`src/layouts/BaseLayout.astro`): `<head>`, HUD (back control), the wipe overlay, and the one client script (page transition, menu and quest-log keyboard handling)
- **Pages** (`src/pages/`): `index` (title screen and menu), `status`, `career`, `research/`, `side-quests/` (with `games/[slug]`), `404`
- **Components** (`src/components/`): `PageHead`, `TrophyRoom`, `GameLog`, `Reading` (long-form layout shared by side quests and research entries), `SocialLinks`, `EmptyState`, `LockIcon`, `TrophyIcon`
- **Styles** (`src/styles/global.css`): Design tokens in `@theme`, then one block of classes per screen

### Key Architectural Decisions

1. **Single Configuration File**: Profile content is managed through `src/config.ts`
2. **Conditional Rendering**: A section disappears from the menu when its data is removed from the config. Research and Side Quests instead stay in the menu as locked slots until they have a published entry (for Side Quests, a post or a game file)
3. **Drafts**: Entries with `draft: true` show under `npm run dev` only. The side-quests `sample-*.md` files are drafts that demonstrate the layout
4. **Research order and honesty**: Research files sort by `order` (lowest first), then newest `date`; a file without `order` counts as 0, so new work lands above the numbered archive. `date` is optional. Finished projects use status `Completed` and no publication venue (`venue` may name the course or team instead); the Google Scholar citation tags are emitted only for `Published` and `Working paper`
5. **Accent Color System**: `accentColor` and `secondaryColor` in the config are set on `<html>` as `--color-main` and `--color-pop`; every other colour is a token in `global.css`
6. **Three levels of styling**: Menu and transitions at full intensity, list pages in between, and reading pages (`Reading.astro`) kept plain so long text stays readable

## Important Implementation Details

- No linting or testing framework is configured
- All components are `.astro` files (no React/Vue)
- Fonts from Google Fonts: Barlow Condensed (italic, headings), IBM Plex Mono (interface text), IBM Plex Serif (reading pages). The site is English only
- The client script in `BaseLayout.astro` runs once; per-page setup happens on `astro:page-load`. `<html>` attributes are replaced on every navigation, so state that must survive goes on the incoming document in `astro:before-swap`
- The wipe is a persisted element driven by `data-state` (`idle`, `in`, `covered`, `out`); its durations in `global.css` and the constants at the top of the script must match
- `.enter` animates the `translate` property, so do not put it on an element that sets `translate` itself; wrap that element instead
- Animations are disabled under `prefers-reduced-motion`
- `BaseLayout.astro` emits the canonical URL and the Open Graph / Twitter tags for every page. The preview image `public/og.png` and `public/apple-touch-icon.png` are generated files: edit `scripts/og-card.html` or `public/favicon.svg`, then run `scripts/make-social-images.sh` (macOS and Chrome)
- CI: `.github/workflows/build.yml` builds every pull request; `deploy.yml` publishes `main` to GitHub Pages

## Working with Components

1. Read content from `siteConfig` or the content helpers in `src/lib/content.ts`, not from hard-coded strings
2. Shared shapes (skewed bars, notched panels, stamps, chips) are classes in `global.css`; use the colour tokens (`var(--color-main)` etc.) rather than literal colours. Tailwind utilities are available for one-off layout
3. Headings use the `display` class; interface text stays in the monospace font
4. Use Tabler Icons for consistency with existing icons

## Configuration Structure

The `src/config.ts` exports a `siteConfig` object with these sections:
- Basic info: name, title, description, accentColor, secondaryColor
- Social links: email, linkedin, twitter, github (all optional)
- aboutMe: string
- skills: category name -> string[]
- stats: array of {label, short, value} for the radar chart on the Status page (`short` is the code printed on the chart). Currently empty, which hides the chart; it shows with three or more entries
- experience: array of {company, title, dateRange, location, bullets}
- education: array of {school, degree, dateRange, location, achievements, incoming} (`incoming: true` is optional and marks a programme that has not started)

On the Career page an entry with `incoming: true` (or a `dateRange` containing "Incoming") is stamped Incoming, a `dateRange` containing "Present" is stamped Active, and anything else is Cleared. The Status page shows the first school that is not incoming.
