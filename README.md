# ARTUR ULUGBEKOV | Full-Stack Developer portfolio

A static, trilingual (EN / RU / UZ) portfolio built with React, Vite, Tailwind CSS, Framer Motion, Lucide icons and i18next. No backend or database is needed.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # Vitest (translations, validation, data, UI behaviour)
npm run build      # production build in dist/
npm run preview    # serve the production build locally
```

## Editing your content

| What | Where |
| --- | --- |
| Name, GitHub, nav items | `src/data/site.js` |
| Email and Telegram | `.env` (copy `.env.example`), see below |
| Skills (optional `level` per item) | `src/data/skills.js` |
| Projects, stack, screenshots, demo URL | `src/data/projects.js` |
| Experience entries (dates optional) | `src/data/experience.js` |
| All visible text, in 3 languages | `src/i18n/locales/{en,ru,uz}.js` |

**Add a project:** add an entry to `src/data/projects.js`, then add `projects.items.<id>` (name, tagline, overview, features, architecture) to all three locale files. The test suite fails if a locale is missing a key.

**Screenshots:** put images in `public/screenshots/` and list them, e.g. `screenshots: ['/screenshots/dashboard.png']`. Until then, placeholders are shown.

**Demo links:** `demo` is `null` for Education ERP. Set it only to a real URL.

## Contact details and the form

Set these in `.env` (rebuild afterwards; values are public in the bundle):

```
VITE_CONTACT_EMAIL=you@example.com
VITE_TELEGRAM_USERNAME=your_username
```

Until set, the site shows "Not added yet". The form validates input and then:

- **With an email configured:** opens the visitor's email app with the message prefilled (`mailto:`). It does not send anything by itself and says so.
- **Without one:** copies the message to the clipboard and states that nothing was sent.

To receive messages directly you would need a form service or your own API; none is bundled.

## Languages

English is the default. The choice (EN / RU / UZ) is stored in `localStorage` under `lang`, and the page title, meta description, Open Graph tags and `<html lang>` follow it.

## Deployment

`npm run build` outputs static files in `dist/`.

- **Netlify / Vercel / Cloudflare Pages:** build command `npm run build`, output `dist`. Add the env variables in the dashboard.
- **GitHub Pages:** for a project site at `https://<user>.github.io/<repo>/`, add `base: '/<repo>/'` to `vite.config.js`, then publish `dist/`.

After deploying, add `<link rel="canonical">` and an `og:image` (a 1200x630 image) in `index.html` with your real domain.

## Accessibility and performance

Semantic landmarks, skip link, visible focus, keyboard-operable menu (Escape closes), labelled form errors, and `prefers-reduced-motion` support (Framer Motion `MotionConfig` plus CSS). Screenshots use `loading="lazy"`.
