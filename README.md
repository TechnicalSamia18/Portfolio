# Samia Rehman, portfolio website

Next.js (static export) + TypeScript + Tailwind CSS + Framer Motion. Light and dark themes.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # writes the finished site to /out
```
Needs Node 18.18 or newer. Upload the `out` folder to Netlify, Cloudflare Pages or GitHub Pages.

## Where things live

| What | Where |
|---|---|
| All content (projects, notes, devlogs, places, books, kitchen, path, certificates, skills, site text) | `src/data/content.json` |
| Colours and both themes | `src/app/globals.css` (CSS variables) and `tailwind.config.ts` |
| Pages | `src/app/**/page.tsx` |
| Shared pieces (nav, mascots, polaroids, gallery) | `src/components` |
| Photos and the résumé | `public/` (`public/resume.pdf`, `public/images/`) |

Photos: put the file in `public/images/` and set `"img": "/images/your-photo.jpg"` on the item in `content.json`.
Resize photos to about 1400 px wide first, and remove location data from trip photos.

## Settings
Copy `.env.example` to `.env.local` and fill in your address and form endpoint.

## How to change something later
There is deliberately no admin screen. Edit `src/data/content.json`, run `npm run build`, and upload `out/` again.
- Add a project: copy an entry in `projects`, give it a new lowercase `id` (it becomes the web address), fill in the fields.
- Add a note: add an entry to `notes` with `sections` (heading, body, optional img and alt).
- Add a video: paste a YouTube or Vimeo link into a devlog's `video`; chapters like `{"at":"1:20","label":"The trade"}` become jump buttons.
- Add photos: put files in `public/images/`, then point to them (`"img": "/images/photo.jpg"`, or `gallery` / `nature`).

## Still to do
- Repository links for projects that do not have one yet.
- The résumé PDF is your current CV: update the placeholder portfolio link on it.
