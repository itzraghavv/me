# Portfolio redesign: build spec

Handoff for rebuilding raghavv.vercel.app from the new design. Two files go together:

- `portfolio-reference.html`: the finished page as plain HTML + CSS, with both themes. Open it in a browser and use the toggle in the nav to switch between them. **This is the source of truth for layout, spacing and colors.**
- `DESIGN.md` (this file): tokens, components, data and behaviour that the HTML can't show.

The Figma file (Portfolio redesign) and the Claude design canvas hold the same design for visual reference. You don't need either to build it.

---

## 1. Stack assumptions

- Next.js (App Router) + TypeScript + Tailwind CSS, deployed on Vercel.
- Font: **Archivo** variable font with the width axis, loaded with `next/font/google`.
- No UI library needed. Every component here is small.

```ts
// app/fonts.ts
import { Archivo } from 'next/font/google';

export const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],          // needed for the expanded headings (font-stretch: 125%)
  variable: '--font-archivo',
  display: 'swap',
});
```

Headings use `font-stretch: 125%; font-weight: 800`. That is the "display" style. Everything else is Archivo at normal width.

---

## 2. Theme tokens

Themes are CSS variables switched by `data-theme` on `<html>`: `light` (default) and `black`.

| Token | Light | Black | Used for |
|---|---|---|---|
| `--bg` | `#EEF1F5` | `#141414` | page background |
| `--text` | `#141833` | `#EDEDED` | headings, primary text |
| `--body` | `#3A4058` | `#B3B3B3` | paragraphs |
| `--muted` | `#565D73` | `#8A8A8A` | dates, tools, captions |
| `--rule` | `#141833` | `#EDEDED` | 2px section rules |
| `--line` | `#C3C9D6` | `#2A2A2A` | 1px row dividers |
| `--link` | `#2B44E0` | `#EDEDED` | links (underlined) |
| `--btn-bg` / `--btn-text` | `#2B44E0` / `#FFFFFF` | `#EDEDED` / `#141414` | primary button |
| `--card` / `--card-border` | `#FFFFFF` / `#141833` | `#1C1C1C` / `#333333` | screenshot cards |
| `--shot` | `#D9DEE8` | `#242424` | empty screenshot area |
| `--shadow` | `0 18px 40px rgba(20,24,51,.16)` | `0 18px 40px rgba(0,0,0,.6)` | screenshot cards |
| `--slot` | `#8A91A6` | `#3D3D3D` | dashed "Building now" border |
| `--layer-interface` | `#C9D3FF` | `#E6E6E6` | layer marker |
| `--layer-server` | `#A9E5D0` | `#9A9A9A` | layer marker |
| `--layer-data` | `#FFD9A8` | `#5E5E5E` | layer marker |
| `--bar-border` | `#141833` | `#EDEDED` | layer marker outline |
| `--g0` … `--g4` | `#DCE1EA #C9D3FF #8D9EF5 #5368EA #2B44E0` | `#1F1F1F #3A3A3A #5E5E5E #9A9A9A #E6E6E6` | contribution levels 0–4 |
| `--grain` | `0` | `0.07` | opacity of the matte grain overlay |

### Tailwind v4 wiring

Put the variables from the reference file's `<style>` into `globals.css`, then expose them to Tailwind:

```css
@import "tailwindcss";
@custom-variant black (&:where([data-theme="black"], [data-theme="black"] *));

@theme inline {
  --font-sans: var(--font-archivo), system-ui, sans-serif;
  --color-bg: var(--bg);
  --color-text: var(--text);
  --color-body: var(--body);
  --color-muted: var(--muted);
  --color-rule: var(--rule);
  --color-line: var(--line);
  --color-link: var(--link);
  --color-btn: var(--btn-bg);
  --color-btn-text: var(--btn-text);
  --color-card: var(--card);
  --color-card-border: var(--card-border);
  --color-shot: var(--shot);
  --color-slot: var(--slot);
}
```

On Tailwind v3, add the same names under `theme.extend.colors` as `'var(--bg)'` and so on.

### Theme switching

- Default: system preference (`prefers-color-scheme: dark` → `black`). If the visitor picks a theme, save it in `localStorage` under `theme`.
- Set `data-theme` before first paint to avoid a flash. Either use an inline script in `<head>` (see the reference file) or `next-themes` with `attribute="data-theme"`, `defaultTheme="system"`, `themes={['light','dark']}` and `value={{ light: 'light', dark: 'black' }}`, so the "dark" theme writes `data-theme="black"`.
- Toggle: a small pill button at the end of the nav. Its label names the theme it switches **to** ("Black" / "Light"), with `aria-label="Switch theme"`.
- Matte grain (black only): a fixed full-screen SVG `feTurbulence` overlay with `pointer-events: none` and `opacity: var(--grain)`. Copy it from the reference file.

---

## 3. Type scale

| Role | Size | Style |
|---|---|---|
| Name (h1) | `clamp(44px, 5.8vw, 84px)`, line-height .95, tracking -0.025em | display |
| Section title (h2) | `clamp(30px, 3.4vw, 44px)`, line-height 1.05 | display |
| Contact headline | `clamp(36px, 5.4vw, 76px)`, line-height 1, max 14ch | display |
| Project name (h3) | `clamp(24px, 2.4vw, 30px)` | display |
| Lead paragraph | `clamp(18px, 1.6vw, 21px)`, max 34ch | regular, `--body` |
| Body | 17px / 1.55 | regular |
| Small (tools, legend, nav) | 14–15px | regular, `--muted` |

No all-caps labels. Sentence case everywhere.

---

## 4. Layout

- Content column: `max-width: 1180px`, side padding `clamp(20px, 5vw, 56px)`. Everything is left-aligned.
- Sections are spaced with `padding-bottom: clamp(64px, 9vw, 120px)`.
- Responsiveness comes from `flex-wrap` and `flex-basis`, so no breakpoints are needed. The hero, project rows and job row stack on their own below roughly 900px. Keep this approach (or match it with `md:` breakpoints) when porting.

---

## 5. Sections and components

Page order: **Nav → Hero → Contribution graph → Selected work → Experience → Contact**.

### Nav
Logo `raghavv` (display, 20px) on the left. On the right: Work, Experience, Contact (anchor links), Resume (link colour, underlined) and the theme toggle. Wraps on phones.

### Hero
- Left (`Intro`): name on two lines, lead paragraph, then **See my work** (primary button → `#work`) and **Email me** (underlined text link → `#contact`).
- Right (`ScreenshotStack`): three cards for the top three projects, overlapping in a square box (`aspect-ratio: 1/1`, max 520px):
  - Finlytic: top 2%, left 0, rotate −6°
  - Gem Talk: top 13%, left 23%, rotate 5°
  - EduHive: top 40%, left 8%, rotate −1° (front)
  - Each card: 77% wide, 10px padding, 2px border, radius 10, shadow; image at 16:10 with radius 6; caption below (bold 16px).
  - Use `next/image` with real screenshots. Until those exist, show the placeholder box.

### Contribution graph (`ContributionGraph`)
- Header row: "**N contributions in YEAR**" (bold 18px) on the left and the `github.com/itzraghavv` link on the right. 2px rule above.
- Grid: 7 rows × ~53 week columns, 16px cells, 4px gap, radius 3. Colours `--g0`…`--g4` by level.
- On narrow screens the grid scrolls sideways inside an `overflow-x: auto` wrapper. Don't shrink the cells.
- `role="img"` with an `aria-label` that states the total.

**Real data:** fetch it on the server from the GitHub GraphQL API and cache it for a day:

```graphql
query ($login: String!, $from: DateTime!, $to: DateTime!) {
  user(login: $login) {
    contributionsCollection(from: $from, to: $to) {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount contributionLevel } }
      }
    }
  }
}
```

- `contributionLevel` is `NONE | FIRST_QUARTILE | SECOND_QUARTILE | THIRD_QUARTILE | FOURTH_QUARTILE`. Map these to levels 0–4.
- Needs a GitHub token in `GITHUB_TOKEN` (a fine-grained token with read-only public access is enough). Call it from a Server Component or route handler with `next: { revalidate: 86400 }`. Never expose the token to the client.
- Pick one range and label to match: either the previous calendar year ("720 contributions in 2025") or the last 12 months ("N contributions in the last year").
- If the fetch fails, hide the section. Don't show a fake graph.

### Selected work
- Header: "Selected work" plus a legend (Interface / Server / Data swatches) on the right, with a 2px rule under it.
- `ProjectRow` (driven by data, see §6): three columns that wrap:
  1. Layer marker: three stacked bars, 44×9px, radius 2, 1.5px outline. Filled = the project uses that layer; empty = outline only. Give it an `aria-label` like "Touches interface, server and data".
  2. Name (display) + one-line description (max 56ch).
  3. Tools (small, muted) + links ("Live site" only if there is one, then "Source code").
  - 34px vertical padding, 1px `--line` divider.
- `NextProjectSlot`: dashed 2px `--slot` border, radius 10. Shows "Building now: [PROJECT NAME]" plus a one-liner. Render it only when there's a current project in the data.

> Open decision: the interface/server/data markers might be replaced with monochrome tech icons (Simple Icons SVGs using `currentColor`), a project-type tag, or a small thumbnail. Build `ProjectRow` so the marker column is its own component and easy to swap.

### Experience
One row per role: date column (200px, muted) and role column (bold 21px title + description, max 60ch). Same header style as Selected work.

### Contact (footer)
2px rule above. Large display headline "Have something to build? Let's talk.", then the email as a large link, then a bottom row with GitHub / LinkedIn / X / Resume on the left and "© YEAR Raghav Tandulkar" on the right.

---

## 6. Content and data

```ts
// data/projects.ts
export type Layer = 'interface' | 'server' | 'data';
export type Project = {
  name: string;
  description: string;
  tools: string[];
  layers: Layer[];
  liveUrl?: string;
  sourceUrl: string;
  screenshot?: string;    // /public/projects/<slug>.png, used by the hero stack
  featured?: boolean;     // top 3 shown in the hero
};

export const projects: Project[] = [
  { name: 'EduHive', description: 'An AI learning platform that puts videos, notes and an AI study assistant in one place.',
    tools: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Groq AI', 'Supabase'], layers: ['interface', 'server', 'data'],
    liveUrl: '[EDUHIVE LIVE URL]', sourceUrl: 'https://github.com/itzraghavv/eduhive', featured: true },
  { name: 'Finlytic', description: 'An expense tracker. Log income and spending, import bank CSVs and see where the money goes.',
    tools: ['Next.js', 'Hono', 'Clerk', 'Drizzle ORM', 'Neon'], layers: ['interface', 'server', 'data'],
    sourceUrl: 'https://github.com/itzraghavv/finance_platform', featured: true },
  { name: 'Gem Talk', description: 'Upload a PDF and ask it questions. Parses the document and answers with Google Gemini.',
    tools: ['Next.js', 'TypeScript', 'Google Gemini', 'Supabase'], layers: ['interface', 'server', 'data'],
    liveUrl: '[GEM TALK LIVE URL]', sourceUrl: 'https://github.com/itzraghavv/gem-talk', featured: true },
  { name: 'http-server', description: 'An HTTP server written from scratch in Go, with its own routing and static file serving.',
    tools: ['Go', 'standard library'], layers: ['server'],
    sourceUrl: '[HTTP-SERVER REPO URL]' },
];
```

Check the repo URLs and live links against GitHub. The ones above are inferred from the pinned repo names.

**Placeholders still to fill:** `[YOUR EMAIL]`, `[COMPANY]`, `[START DATE]`, the experience description, the "Building now" project, the Resume link, the live URLs and the project screenshots.

Links: GitHub `https://github.com/itzraghavv`, LinkedIn `https://www.linkedin.com/in/raghavv27`, X `https://x.com/rghvv_`.

---

## 7. Quality bar

- Both themes pass WCAG AA contrast with the tokens above. Don't introduce new greys without checking contrast.
- Visible keyboard focus (`:focus-visible` outline in `--link`). Touch targets of at least 44px for the button and toggle.
- Real `alt` text on screenshots ("Gem Talk chat screen", not "screenshot").
- No entrance animations. The only motion is whatever the theme toggle needs. Respect `prefers-reduced-motion`.
- Must look right at 390px wide: nav wraps, hero stacks, graph scrolls sideways, project rows stack.

---

## 8. Prompt for Claude Code

Put `portfolio-reference.html` and `DESIGN.md` in the repo (for example in `/design`), then paste:

```
Rebuild the portfolio home page to match the new design in /design.

- /design/portfolio-reference.html is the source of truth for layout, spacing,
  colours and copy. Open it and port it faithfully. Don't restyle it.
- /design/DESIGN.md has the tokens, component breakdown, theme switching,
  the GitHub contributions data fetch and the projects data shape.

Work in this order and stop after each step so I can review:
1. Fonts + theme tokens (globals.css, Tailwind theme, data-theme switching, no flash).
2. Layout shell: Nav (with theme toggle) and Contact footer.
3. Hero: Intro + ScreenshotStack (use placeholders until I add screenshots).
4. Selected work: ProjectRow driven by data/projects.ts, NextProjectSlot, legend.
5. Experience section.
6. ContributionGraph with the GitHub GraphQL fetch (server side, GITHUB_TOKEN,
   revalidate daily), hidden if the fetch fails.

Keep each change minimal and scoped to the step. Don't run build or git commands.
Leave every [PLACEHOLDER] as-is and list them at the end.
```
