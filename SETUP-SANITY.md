# MindSpark × Sanity — Setup Guide

Your content now lives in **Sanity CMS**. Editors add and edit entries in a
friendly web app (the Studio), press **Publish**, and the website updates
**instantly** — no code, no redeploy.

Until Sanity is connected, the site automatically uses its built-in starter
content, so nothing is ever broken.

---

## Part 1 — Create your Sanity project (≈5 min, you do this once)

1. Go to **sanity.io** and sign up (free — Google/GitHub login works).
2. At **sanity.io/manage**, click **Create new project**.
   - Name: `MindSpark` · Dataset: `production` · Visibility: **Public** (read-only public is fine — writing always needs a token).
3. Copy the **Project ID** (looks like `ab12cd34`).

## Part 2 — Connect the website

1. Open `.env` in the project root and fill in:
   ```
   SANITY_PROJECT_ID=ab12cd34
   SANITY_DATASET=production
   ```
2. That's it — run `npm run dev` and the site now *tries* Sanity first.
   (It's empty until you seed, so you'll still see fallback content.)

## Part 3 — Migrate the existing content (one command)

1. At **sanity.io/manage → your project → API → Tokens**, click **Add API token**.
   - Name: `seed` · Permissions: **Editor**. Copy the token.
2. Paste it into `.env` as `SANITY_API_TOKEN=sk...`
3. Run:
   ```
   npm run seed
   ```
   This pushes all ~125 entries (GK, polity, mythology, quiz, sparks) into
   Sanity. Safe to re-run — it updates rather than duplicates.
4. You can delete the token from `.env` afterwards; the website only reads.

## Part 4 — The Studio (where editors work)

```
cd studio
cp .env.example .env        # fill in the same project ID
npm install
npm run dev                 # opens http://localhost:3333
```

To give non-technical editors access **without installing anything**:

```
npm run deploy              # choose a name like mindspark
```

That hosts the Studio at `https://mindspark.sanity.studio` — a link anyone
can open. Then invite people at **sanity.io/manage → Members** (free plan
includes up to 10 users). They log in, see friendly forms, and publish.

> First time running the Studio locally, Sanity may ask to add
> `http://localhost:3333` to the project's CORS origins — say yes.

## Part 5 — Deploy the website (Vercel)

The project is already configured with the Vercel adapter, so content pages
render live on every visit (this is what makes edits instant — and it also
makes the **news feeds live** instead of frozen at build time).

1. Push the project to GitHub.
2. On **vercel.com**: New Project → import the repo.
3. Add environment variables: `SANITY_PROJECT_ID`, `SANITY_DATASET`.
4. Deploy. Done — editors publish in the Studio, the site updates in seconds.

---

## How it fits together

```
Editors → Sanity Studio (forms, login, history) → Sanity Content Lake
                                                        │  (read, cached ~60s)
Visitors → Vercel (Astro, rendered per request) ────────┘
           └─ falls back to built-in content if Sanity is unreachable
```

## Adding a new category later

Categories are dropdowns in the Studio (prevents typos). To add one, edit
`studio/schemas/index.js` — add the name to the right list — and the website
picks it up automatically once entries use it. Filter chips and grouping are
generated from the data.
