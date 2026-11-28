# Shruti Prajapati Portfolio

A Windows/IDE-style personal portfolio for Shruti Prajapati, built with React + Vite and plain CSS. Content is data-driven from `src/data/` and the site works as a static front end.

## Overview

- **Stack:** React + Vite, JavaScript, plain CSS (no TypeScript, no CSS framework)
- **Style:** Windows-style shell with draggable/minimizable/maximizable windows, boot intro, and IDE-themed content windows
- **Data source:** All personal text, numbers, and links live in `src/data/`
- **Phase 5 (later):** Optional Spring Boot backend for live LeetCode stats; front end keeps `src/data/contest.js` as fallback

## Run locally

```bash
npm install
npm run dev
```

Vite will print the local dev URL (usually `http://localhost:5173`).

## Build

```bash
npm run build
```

Production output is written to `dist/`.

## Edit content

Update these files only for personal/content changes:

- `src/data/profile.js` — name, roles, email parts, links, resume path, skills/proof text, boot/home labels
- `src/data/projects.js` — project summaries, status, services, stack, GitHub links, learned points
- `src/data/contest.js` — LeetCode rating, rank, percent, counts, difficulty, contest history

Design tokens/colors live in `src/styles/theme.css`. Do not hard-code colors in components.

## Deploy on Vercel

1. Push this repository to GitHub.
2. In Vercel, click **Add New... > Project** and import the GitHub repository.
3. Framework Preset: **Vite** (Vercel should detect it automatically).
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Click **Deploy**.

After deploy:

- Set `SITE_URL` in `src/data/site.js` to your deployed origin, for example `https://your-domain.vercel.app`.
- Replace `SITE_URL` in `index.html` Open Graph/Twitter `og:image`, `og:url`, and `twitter:image` meta tags with that same origin so social previews use absolute URLs.
- Redeploy after updating the URL.

## Notes

- `public/resume.pdf` is the public resume (no phone number).
- `public/og-image.png` is the 1200x630 social preview image.
- `vercel.json` rewrites all routes to `index.html` so the in-app 404 screen works on direct URL visits.
