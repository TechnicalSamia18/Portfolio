# Samia Rehman - Portfolio Website

My personal portfolio: [samiarehman.dev](https://portfolio-technicalsamia18.vercel.app/)

A fast, fully static personal website that presents my work as a software engineer — 27 project case studies, notes and devlogs, a résumé page, hackathon achievements and certifications, and a lighter off-duty side (books, places, kitchen). Light and dark themes, keyboard- and screen-reader friendly, no tracking.

## What's inside

| What | Where |
|---|---|
| **All content** — projects, notes, devlogs, achievements, skills, site text | `src/data/content.json` (single source of truth) |
| Pages (App Router) | `src/app/**/page.tsx` |
| Shared UI — nav, mascots, gallery, browsers, contact form | `src/components/` |
| Colours and both themes | `src/app/globals.css` (CSS variables) + `tailwind.config.ts` |
| Photos and the résumé | `public/` (`public/images/`, `public/resume.pdf`) |

## Tech stack

- **Next.js 14** (App Router) with `output: 'export'` — the whole site builds to plain static files
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** for reveals and micro-interactions
- No database, no server: the contact form posts to a configurable endpoint, and everything else is rendered at build time

## Run it locally

```bash
npm install
npm run dev          # http://localhost:3000
```

Requires Node 18.18 or newer.

## Build and deploy

```bash
npm run build        # writes the finished site to /out
```

Deploy the `out/` folder anywhere static files are hosted — Vercel, Netlify, Cloudflare Pages or GitHub Pages. On Vercel, import the repo and deploy with the default settings; no extra configuration is needed.

## Editing content

There is deliberately no admin screen. Everything on the site — projects, notes, achievements, skills, site text — lives in `src/data/content.json`:

- **Add a project**: copy an entry in `projects`, give it a new lowercase `id` (it becomes the page address), fill in the fields, and drop any photos in `public/images/projects/<id>/`.
- **Add an achievement**: add an entry to `badges` (and `timeline` for the résumé page).
- **Add a note**: add an entry to `notes` with `sections` (heading, body, optional image).
- Then rebuild (`npm run build`) and redeploy.

## Contact

- GitHub: [TechnicalSamia18](https://github.com/TechnicalSamia18)
- LinkedIn: [samia-rehman-b0266b335](https://www.linkedin.com/in/samia-rehman-b0266b335)
- Email: samia.rehman11491@gmail.com
