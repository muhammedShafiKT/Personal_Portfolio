# Shafi Portfolio — Next.js

Full-stack developer portfolio for Muhammed Shafi KT, built with Next.js 14 (App Router) + TypeScript.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build for production

```bash
npm run build
npm start
```

Deploy straight to Vercel — `vercel` or push to a GitHub repo and import it in the Vercel dashboard.

## Content & profile URLs

Profile links (`profile.github`, `profile.linkedin`, `profile.portfolioUrl`) and resume path (`profile.resumePath`) are configured in `lib/data.ts`.

## Search & AI discoverability

- `app/layout.tsx` — canonical URL, unique metadata, Open Graph & Twitter card metadata
- `app/opengraph-image.png` — static Open Graph preview image (1200×630)
- `app/icon.svg` — site favicon
- `app/sitemap.ts` — XML sitemap (`/sitemap.xml`)
- `app/robots.ts` — crawler directives allowing search and AI crawlers (`/robots.txt`)
- `public/llms.txt` — factual Markdown summary for AI search and answer engines
- `components/FAQ.tsx` — visible FAQ matching the `FAQPage` JSON-LD structured data
- `components/StructuredData.tsx` — JSON-LD `@graph` (`Person`, `WebSite`, `ProfilePage`, `FAQPage`, and `ItemList` of projects)

## Editing content

Everything on the page — profile info, capability groups, project case studies, timeline — lives in `lib/data.ts`. Add a new project by pushing another object onto the `projects` array; the layout, gallery, and lightbox all work off that array automatically.

## Structure

```
app/            Next.js App Router entry (layout, page, global CSS)
components/     One component per section, mostly presentational
lib/data.ts     All portfolio content — the single source of truth
lib/hooks.ts    Shared scroll-reveal / reduced-motion hooks
public/assets/  Screenshots, portrait, resume PDF
```
