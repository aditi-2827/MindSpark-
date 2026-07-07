# MindSpark

**A calm, ad-free platform for news, general knowledge, Indian polity, and mythology — built for the naturally curious.**

MindSpark brings together live news headlines, a searchable knowledge library, and a daily quiz in a single, clean interface. It is designed with students and exam aspirants in mind, but is useful to anyone who wants to stay informed and keep learning without the noise of the modern web.

---

## Table of contents

1. [Features](#features)
2. [Tech stack](#tech-stack)
3. [Architecture](#architecture)
4. [Project structure](#project-structure)
5. [Getting started](#getting-started)
6. [Environment variables](#environment-variables)
7. [Content management](#content-management)
8. [Available scripts](#available-scripts)
9. [Deployment](#deployment)
10. [Design system](#design-system)
11. [Accessibility](#accessibility)
12. [Roadmap](#roadmap)
13. [License](#license)

---

## Features

- **Live news aggregation** across four categories (National, International, Education, Technology) from trusted sources including The Hindu, Times of India, Hindustan Times, and BBC.
- **Searchable knowledge library** with 100+ curated entries across General Knowledge (9 themes), Indian Polity (6 themes), and Mythology (5 themes).
- **Interactive daily quiz** with topic selection, instant feedback, per-question explanations, and scored results.
- **Rotating "Spark of the day"** — a curated fact featured on the homepage that changes on every visit.
- **Content management via Sanity CMS** — non-technical editors can add, edit, and publish content through a hosted studio; changes go live within a minute, without a redeploy.
- **Feed health monitoring** — a live dashboard reports which RSS sources are reachable and how quickly they respond.
- **No ads, no trackers, no dark patterns.** Reading, not clicks, is the point.
- **Fully responsive** and keyboard-accessible, with reduced-motion support.

---

## Tech stack

| Layer | Technology |
| --- | --- |
| Web framework | [Astro 5](https://astro.build) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) with a custom design system |
| Content management | [Sanity CMS](https://sanity.io) |
| News aggregation | [rss-parser](https://github.com/rbren/rss-parser) |
| Hosting (site) | [Vercel](https://vercel.com) (via `@astrojs/vercel` adapter) |
| Hosting (studio) | Sanity's hosted `*.sanity.studio` service |
| Fonts | Fraunces (display) + Inter (UI), served via Google Fonts |

---

## Architecture

```
┌────────────────┐        publish        ┌──────────────────────┐
│  Sanity Studio │ ────────────────────► │ Sanity Content Lake  │
│  (editors)     │                       │ (structured content) │
└────────────────┘                       └──────────┬───────────┘
                                                    │  read (cached ~60s)
                                                    ▼
┌────────────────┐        HTTPS          ┌──────────────────────┐
│   Visitors     │ ────────────────────► │  Vercel (Astro SSR)  │
│  (any device)  │                       │  Renders each page   │
└────────────────┘                       └──────────┬───────────┘
                                                    │  fallback to
                                                    ▼  seed content
                                            src/lib/content.js
```

- Content pages (`gk`, `politics`, `mythology`, `quiz`, `index`, `admin`) are **server-rendered on every request** so newly published content appears within the cache window (~60 seconds) with no redeploy.
- If Sanity is unreachable or not configured, the site falls back to a bundled seed library, so it can never render empty.
- News feeds are fetched at request time and cached in memory for 5 minutes.

---

## Project structure

```
mindspark/
├── public/                     # Static assets (favicon, robots, etc.)
├── src/
│   ├── components/             # Reusable Astro components
│   │   ├── Explorer.astro      # Search + filter + card grid for knowledge sections
│   │   ├── Icon.astro          # Inline SVG icon set
│   │   ├── NewsCard.astro      # Article card
│   │   └── SectionHead.astro   # Consistent section headings
│   ├── layouts/
│   │   └── Layout.astro        # Global shell (header, footer, fonts)
│   ├── lib/
│   │   ├── cache.js            # In-memory TTL cache
│   │   ├── content.js          # Fallback seed content library
│   │   ├── db.js               # (Optional) MongoDB helper for future features
│   │   ├── rssFeedService.js   # News aggregation and health checks
│   │   ├── rssUtils.js         # Small formatting helpers
│   │   └── sanity.js           # Sanity client with graceful fallback
│   ├── pages/
│   │   ├── api/                # JSON endpoints (news feeds, feed status)
│   │   ├── about.astro
│   │   ├── admin.astro         # Content & feed overview
│   │   ├── gk.astro            # General Knowledge
│   │   ├── index.astro         # Homepage
│   │   ├── mythology.astro
│   │   ├── news.astro
│   │   ├── politics.astro
│   │   ├── quiz.astro
│   │   └── rss-monitor.astro   # Live feed health dashboard
│   ├── server/
│   │   └── news.js             # News aggregator for the homepage / news page
│   └── styles/
│       └── global.css          # Design system (tokens, typography, primitives)
├── scripts/
│   └── seed-sanity.mjs         # One-time migration of seed content into Sanity
├── studio/                     # Sanity Studio (editor app) — its own package
│   ├── schemas/                # Content type definitions
│   ├── sanity.config.js
│   ├── sanity.cli.js
│   └── package.json
├── astro.config.mjs
├── package.json
├── SETUP-SANITY.md             # Detailed CMS setup guide
└── README.md
```

---

## Getting started

### Prerequisites

- **Node.js 18.20+** (Node 20+ recommended)
- **npm** (bundled with Node)
- A **Sanity** account (free) — optional for local development; required to publish new content
- A **Vercel** account (free) — optional; only needed to deploy the live site

### Local setup

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/mindspark.git
cd mindspark

# 2. Install dependencies
npm install

# 3. Copy the environment template and fill it in
cp .env.example .env      # or create .env manually on Windows

# 4. Run the site locally
npm run dev
```

The site is now available at **http://localhost:4321**.

Without any `.env` values, the site runs happily against its bundled seed content. To enable live content and live news, fill in the environment variables below.

---

## Environment variables

Create a `.env` file in the project root:

```env
# Sanity CMS (content) — optional for local dev, required for editable content
SANITY_PROJECT_ID=your_project_id
SANITY_DATASET=production

# Seed script only (do NOT commit); delete after seeding
SANITY_API_TOKEN=

# MongoDB (reserved for future features like saved quiz scores)
MONGODB_URI=
MONGODB_DB_NAME=mindspark
```

**Never commit `.env` to source control.** The included `.gitignore` excludes it by default.

---

## Content management

All site content — knowledge entries, quiz questions, homepage sparks — is managed through **Sanity CMS**. Editors do not need access to the codebase.

### Editor workflow

1. Open the deployed Studio (e.g. `https://mindspark.sanity.studio`).
2. Sign in with an approved account.
3. Choose a content type (General Knowledge, Indian Polity, Mythology, Quiz, or Sparks).
4. Fill in the form. Categories and quiz topics are constrained dropdowns to prevent typos.
5. Click **Publish**. The website reflects the change within about a minute.

Full setup, seeding, and Studio deployment instructions live in **[SETUP-SANITY.md](./SETUP-SANITY.md)**.

### Local Studio development

```bash
cd studio
npm install
npm run dev            # opens http://localhost:3333
```

To deploy the Studio publicly so editors can reach it from a browser:

```bash
cd studio
npm run deploy
```

---

## Available scripts

Run from the project root:

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Build for production (outputs to `dist/` and `.vercel/`) |
| `npm run preview` | Preview the production build locally |
| `npm run seed` | Migrate seed content into a configured Sanity project (one-time) |

Run from the `studio/` folder:

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the Studio locally |
| `npm run build` | Build the Studio for production |
| `npm run deploy` | Deploy the Studio to `*.sanity.studio` |

---

## Deployment

### Website (Vercel)

The project is preconfigured with the Vercel adapter.

1. Push the repository to GitHub.
2. In Vercel, click **Add New → Project** and import the repository.
3. Add the environment variables (`SANITY_PROJECT_ID`, `SANITY_DATASET`).
4. Click **Deploy**.

Every subsequent `git push` to the main branch triggers an automatic redeploy.

### Studio (Sanity)

```bash
cd studio
npm run deploy
```

The Studio is hosted for free at your chosen `*.sanity.studio` hostname. Invite editors under **sanity.io/manage → Members**.

---

## Design system

The visual system is codenamed **Modern Almanac** and is defined in `src/styles/global.css`.

- **Type:** Fraunces (display serif) paired with Inter (UI sans-serif) — an editorial pairing that reads as clear, considered, and unmistakably not a template.
- **Palette:** a cool paper canvas (`#F4F5F7`), near-black ink, indigo as the primary brand colour, and a warm marigold "spark" as the accent.
- **Wayfinding:** each content section has its own accent colour (News = blue, Knowledge = teal, Polity = violet, Mythology = saffron, Quiz = rose) applied consistently to headers, chips, and cards.
- **Primitives:** `.btn`, `.chip`, `.card`, `.field`, `.badge`, `.eyebrow`, and a shared shadow/radius scale — all as vanilla CSS custom properties, so they compose predictably with Tailwind utilities where needed.

---

## Accessibility

- Semantic HTML throughout (landmarks, headings, `<details>` for progressive disclosure).
- Visible focus states on every interactive element.
- Keyboard-navigable navigation, filters, and quiz flow.
- Category filters use `aria-pressed`; the mobile menu button uses `aria-expanded`.
- All decorative icons are marked `aria-hidden`.
- Motion respects `prefers-reduced-motion`.
- Colour pairings meet WCAG AA contrast for body text.

---

## Roadmap

- User accounts and saved quiz scores
- Bookmark and read-later for news
- Email digest of the day's headlines and a "spark"
- Additional knowledge sections (Economy deep-dives, Modern Indian History)
- Multi-language content (Hindi first)
- Progressive Web App install support

---

## License

This project is currently maintained as a private educational project. All content and code © the project author. Trademarks and third-party content (news headlines linked from the News section) remain the property of their respective owners.

---
