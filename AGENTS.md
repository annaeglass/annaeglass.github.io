# annaeglass-portfolio

Anna Glass's personal portfolio site. React + Vite + Tailwind CSS, developed locally in VS Code and deployed to GitHub Pages.

This file is supplied as project instructions at the start of each task. Do not reread it before opening source.

## Running locally

- `npm install` once, then `npm run dev`. The dev server runs on http://localhost:5173 and opens a browser tab; changes hot-reload.
- `npm run build` writes the production site to `dist/`; `npm run preview` serves that build.
- `npx tsc --noEmit` typechecks. `npm run format` formats with oxfmt.
- Use npm (there is a `package-lock.json`), not pnpm or yarn.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to GitHub Pages. `public/CNAME` sets the custom domain and must stay in `public/` so it is copied into the build.

## Project structure

Start with task-relevant files below. Only follow imports or inspect other files when required, when a documented path is missing, or when the repository contradicts this guide.

- `src/App.tsx` - The whole site: page sections, the `projects` list (portfolio content), Data Humanism captions, galleries, and the lightbox
- `src/index.css` - Global CSS, Tailwind v4 import, fonts, and most component styles
- `src/main.tsx` - React entrypoint; imports `src/index.css` and mounts `App`
- `index.html` - Vite HTML shell (page title, `#root`)
- `vite.config.ts` - Vite config: React, Tailwind, the public-images plugin, and the `@` alias for `src`
- `vite-plugin-public-images.ts` - Provides `virtual:public-images`, which lists image files in `public/art` and each `public/data-humanism/<folder>` so those galleries update when files are added, removed, or renamed. No code change is needed to add art or Data Humanism images.

## Assets in `public/`

Files in `public/` are served from the site root. In code, reference them by path relative to `public/` and wrap with `assetUrl()` (or use the `Photo` component, which does this).

- `public/portfolio/` - Images for the projects in the `projects` list in `App.tsx` (e.g. `"portfolio/wpdx-1.jpg"`)
- `public/art/` - Artwork gallery; every image is shown, sorted by name with numbers in natural order
- `public/data-humanism/projectN/` - One folder per hand-drawn data vis project; the first image (alphabetically) is the cover, the rest are thumbnails. Titles and captions live in `App.tsx`.
- `public/portrait.jpg`, `public/kid.jpg`, `public/resume.pdf` - About page and résumé
- `public/chance-encounters/` - A standalone older project page, served as-is at `/chance-encounters/`
- `public/CNAME` - Custom domain for GitHub Pages

## Dependencies

- Runtime: React 19 and React DOM 19
- Styling: Tailwind CSS v4 with the `@tailwindcss/vite` plugin
- Build tooling: Vite 8, TypeScript 5.7, and `@vitejs/plugin-react`
- Formatting: oxfmt

## Styling

This project uses **Tailwind CSS v4** through the `@tailwindcss/vite` plugin configured in `vite.config.ts`. `src/index.css` imports Tailwind with `@import 'tailwindcss';`. Put global CSS or Tailwind v4 theme customization in `src/index.css`. There is no Tailwind config file or PostCSS config, and none is needed.

Keep CSS `@import` statements first in `src/index.css`, then any `@font-face` rules and font-family defaults.

Tailwind emits utility classes in `@layer utilities`, and CSS outside any cascade layer overrides every layer regardless of specificity. Put global element styles, such as resets and defaults for `body`, headings, `button`, or `input`, inside `@layer base { ... }` so utility classes on those elements still apply. Tailwind's Preflight already applies `box-sizing: border-box`, removes default margins, and sets `font: inherit` on form controls, so do not repeat those rules.

## Code quality

- Use double quotes for strings containing apostrophes (`"We're here to help"`), or escape them in single-quoted strings. An unescaped apostrophe in a single-quoted string breaks the build.
- Ensure JSX tags are closed and braces are balanced.
- Export components as default exports.
- Run `npx tsc --noEmit` and `npm run build` before considering a change done.
