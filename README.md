# University College London — Fiction Wiki

An editorial, dark-academia worldbuilding archive and character compendium inspired by University College London (UCL), crafted as a modular static web application ready for **GitHub Pages**.

> **Fiction Disclaimer:** University College London is a real institution in Bloomsbury, London. Within this wiki, specific societies, characters, traditions, and narrative details are invented or adapted for creative fiction purposes.

---

## Features

- **Editorial Archival Design:** Warm parchment light theme and candlelit espresso dark theme with subtle paper grain, crimson (`#6b1d2b`) & antique gold (`#a1802f`) accents, Roman/decimal section indexing, drop-cap introductions, and neoclassical portico line-art.
- **Zero Theme Flash (FOUC-Free):** Inline theme bootstrap script in `index.html` detects saved preferences or system `prefers-color-scheme` before styles load, paired with View Transitions API crossfades (with debounced CSS fallback) and a rotate/scale Sun–Moon icon toggle.
- **Slide-Mode Archive & Browser History:** One focused archive entry per view with real browser Back/Forward history (`pushState` / `popstate` / `hashchange`), direct deep linking (including `#profile-1`, `#profile-2`, `#profile-3`), dynamic `document.title` updates, and directional transitions.
- **Live Sidebar Search:** Diacritic-folding archive search that collapses non-matching entries without shifting archival numbering.
- **Character Compendium & Interactive Profiles:** Expandable silky accordions for Personality, NPCs, Character Links (with safe `"Link coming soon"` feedback on placeholder `#` links), and a directional **Opening Message** switcher with smooth height adjustment and a one-click **Copy** button.
- **Reading Progress Hairline:** Delicate `2px` crimson-to-gold scroll progress bar fixed to the top of the reading viewport (auto-hidden when content fits without scrolling).
- **Accessible & Motion-Aware:** Semantic `<aside>`, `<nav>`, and `<main>` landmarks, ARIA states, screen-reader live regions, and strict `@media (prefers-reduced-motion: reduce)` compliance across CSS and JavaScript.

### Keyboard Shortcuts

| Key | Action |
| --- | --- |
| `/` | Focus the sidebar archive search (opens the drawer automatically on mobile/tablet) |
| `Escape` | Clear the active search query, or close the mobile sidebar drawer |
| `ArrowLeft` | Go to the previous archive section — or, when viewing a Character Profile, return to its parent Cast section (`Phoenixes Club`) |
| `ArrowRight` | Go to the next archive section — or, when viewing a Character Profile, cycle to the next sibling profile |
| `Enter` *(in search)* | Jump directly to the first matching archive page |

---

## Tech Stack & Directory Structure

Built with **Vite**, **Vanilla TypeScript** (strict mode), and **Modular CSS** — zero heavy framework runtime and zero third-party CSS reset interference, preserving every archival token and interaction verbatim.

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml            # Automated build & GitHub Pages deployment
├── public/
│   ├── .nojekyll                 # Disables Jekyll processing on GitHub Pages
│   ├── favicon.svg               # Circular UCL crimson & gold monogram
│   └── portraits/                # Drop character portrait images here
├── src/
│   ├── main.ts                   # Application bootstrap & controller wiring
│   ├── types/
│   │   └── wiki.ts               # TypeScript interfaces for lore & cast data
│   ├── data/
│   │   ├── site.ts               # Site identity, hero banner & headline stats
│   │   ├── sections.ts           # Navigation groups & all wiki archive entries
│   │   └── characters.ts         # Phoenixes Club roster & full profile records
│   ├── components/
│   │   ├── IconSprite.ts         # Inline SVG icon sprite & watermark filter
│   │   ├── Topbar.ts             # Sticky mobile/tablet navigation header
│   │   ├── Sidebar.ts            # Archival sidebar, drawer & animated active bar
│   │   ├── Hero.ts               # Overview hero banner & portico artwork
│   │   ├── SectionRenderer.ts    # Cards, info tables, timelines, callouts & grids
│   │   ├── CharacterProfile.ts   # Profiles, accordions, messages & copy button
│   │   ├── Pager.ts              # Previous / Next archive navigation footer
│   │   └── ReadingProgress.ts    # 2px crimson-to-gold reading progress hairline
│   ├── utils/
│   │   ├── dom.ts                # HTML escaping, icon helper & reduced-motion check
│   │   ├── theme.ts              # Theme persistence, View Transitions & fallback
│   │   ├── router.ts             # Unified History API & hashchange router
│   │   ├── search.ts             # Sidebar archive filter
│   │   └── keyboard.ts           # Global keyboard navigation
│   └── styles/
│       ├── main.css              # Master stylesheet import order
│       ├── tokens.css            # Light & dark editorial color & font tokens
│       ├── base.css              # Reset, paper grain overlay & utility classes
│       ├── sidebar.css           # Fixed sidebar, archival counters & search bar
│       ├── hero.css              # Dark hero banner & stats grid
│       ├── components.css        # Headers, cards, tables, timeline, callout & pager
│       ├── characters.css        # Cast cards, profiles, accordions & messages
│       ├── responsive.css        # Tablet (<= 900px) & mobile (<= 700px) layouts
│       └── animations.css        # Directional transitions, hero choreography & motion guards
├── index.html                    # Clean entry HTML with inline FOUC-free theme script
├── package.json
├── tsconfig.json
└── vite.config.ts                # Configured with base: './' for GitHub Pages
```

---

## Local Development

Requires **Node.js 20+** and **npm**.

```bash
# 1. Install dependencies
npm install

# 2. Start the local development server with hot reload
npm run dev

# 3. Run TypeScript typechecking
npm run typecheck

# 4. Build the production bundle into ./dist
npm run build

# 5. Preview the production build locally
npm run preview
```

---

## Authoring Guide

All content is separated from layout and styling inside `src/data/`, so you can expand the wiki without touching HTML or CSS.

### 1. Editing Site Title, Tagline, or Hero Stats
Open [`src/data/site.ts`](src/data/site.ts) and edit `SITE_CONFIG` (university name, tagline, Roman stamp, or the four hero stats).

### 2. Editing Existing Lore or Adding a New Section
Open [`src/data/sections.ts`](src/data/sections.ts). Each sidebar group inside `NAV_GROUPS` contains an array of `sections`.

- **Supported block types:** `'intro'`, `'callout'`, `'info-table'`, `'timeline'`, `'cards'` (`layout: 'grid' | 'two-col'`), `'empty'`, and `'character-grid'`.
- **Work-in-progress badges:** Set `wip: true` on a section to automatically display both the sidebar `wip-dot` and the section header `WIP` badge in sync.
- **Adding a new section:** Append a new object inside any group's `sections` array with a unique `id` (used as its `#hash` route). Sidebar numbering, search, pager, and routing update automatically.

```ts
{
  id: 'secret-societies',
  navLabel: 'Secret Societies',
  title: 'Secret Societies',
  icon: 'flame',
  wip: false,
  blocks: [
    {
      type: 'cards',
      layout: 'grid',
      cards: [
        {
          icon: 'crown',
          title: 'The Gower Circle',
          description: 'An invitation-only society meeting beneath the Wilkins portico.',
          tags: [
            { label: 'Fiction', variant: 'accent' },
            { label: 'Lore' },
          ],
        },
      ],
    },
  ],
}
```

### 3. Adding or Editing Characters
Open [`src/data/characters.ts`](src/data/characters.ts) and edit an entry or append a new object to `CHARACTERS`:

```ts
{
  id: 'profile-4',
  parentId: 'characters', // Matches the parent Cast section id
  number: 'No. 04',
  name: 'Evelyn Vance',
  photo: 'portraits/evelyn.jpg', // Optional — omit to show the archival placeholder
  tags: [
    { label: 'Archivist', variant: 'accent' },
    { label: 'Year 3', variant: 'accent' },
    { label: 'Phoenixes', variant: 'accent' },
  ],
  summary: 'Short blurb displayed on the Cast grid card.',
  bio: 'Longer biographical summary displayed at the top of the profile page.',
  personality: ['First personality paragraph...', 'Second paragraph...'],
  openingMessages: [
    'Opening message variation one...',
    'Opening message variation two...',
  ],
  npcs: [
    { name: 'Dr. Holloway', role: 'Advisor', description: 'Keeps the rare-books key.' },
  ],
  links: [
    { label: 'JanitorAI', url: 'https://example.com/character' },
    { label: 'Chub', url: '#' }, // Leave '#' until ready; clicking safely shows "Link coming soon"
  ],
}
```

### 4. Uploading Character Portraits
1. Add your portrait image (`.jpg`, `.png`, or `.webp`, ideally `4:5` portrait ratio) into `public/portraits/` — for example, `public/portraits/evelyn.jpg`.
2. Reference it on the character object in [`src/data/characters.ts`](src/data/characters.ts) as `photo: 'portraits/evelyn.jpg'`.
3. Relative paths automatically resolve both locally and under a GitHub Pages subpath (`https://<username>.github.io/<repo-name>/`).

---

## Deploying to GitHub Pages

This repository includes a ready-to-use workflow at [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) and `public/.nojekyll`.

1. Commit and push your changes to the `main` branch on GitHub.
2. Open your repository on GitHub and navigate to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The **Deploy to GitHub Pages** workflow will run automatically on every push to `main` (or manually via the **Actions** tab → **Run workflow**).
5. Once complete, your site will be live at `https://<username>.github.io/<repo-name>/`.
