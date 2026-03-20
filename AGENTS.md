# AGENTS.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

Gram Panchayat Nashera — a public-facing informational website for the Nashera village (Mokhada Taluka, Palghar District, Maharashtra). It is a static, client-side-only React app with no backend or API integrations. Content is primarily in Marathi, with Hindi and English translations.

## Commands

- **Dev server:** `npm start` (runs on http://localhost:3000)
- **Production build:** `npm run build`
- **Run all tests:** `npm test`
- **Run a single test:** `npm test -- --testPathPattern=<filename>` (e.g. `npm test -- --testPathPattern=App.test`)
- **Lint:** ESLint is configured via `react-app` preset in `package.json` (`eslintConfig` field); lint errors surface in the dev server console. There is no separate lint script — run `npx eslint src/` to lint explicitly.

## Architecture

This is a Create React App (CRA) project using React 19, react-router-dom v7, framer-motion, and react-icons.

### Routing & Layout (`src/App.js`)

`App.js` is the shell: it renders the navbar, a `<Routes>` block, and the footer. All routes are defined here. Language state (`'mr'` | `'hi'` | `'en'`, default `'mr'`) is managed via `useState` in `App` and passed as the `language` prop to every page component. The navbar includes a language-selector toggle and a mobile hamburger menu.

Routes:
- `/` → Home, `/about` → About, `/services` → Services, `/schemes` → Schemes
- `/gallery` → Gallery, `/village-map` → VillageMap, `/contact` → Contact

### Internationalization (`src/i18n.js`)

A single `translations` object is exported with keys `mr`, `hi`, `en`. Each key maps UI label keys (e.g. `home`, `birthCert`, `contactUs`) to translated strings. Pages consume translations via `const t = translations[language]`. To add a new translatable string, add the key to all three language objects in `i18n.js`.

Note: Some page content (especially in Services, Schemes, About, FAQ) is hardcoded in Marathi and is **not** wired through `i18n.js`. Only navbar labels, section titles, and Home page text are fully translated.

### Pages (`src/pages/`)

Each page is a standalone functional component receiving `{ language }` as a prop. Pages are self-contained with inline styles and framer-motion animations. There is no shared layout component beyond what `App.js` provides (navbar/footer).

### Components (`src/components/`)

- **`Weather.js`** — Simulated weather/AQI widget displayed on the Home page. Uses randomized data in a `useEffect`; no real API call. Intended to be replaced with a real weather API in production.
- **`FAQ.js`** — Accordion-style FAQ section with hardcoded English Q&A. Used on the Home page. Not connected to `i18n.js`.

### Styling

All global styles live in `src/App.css`. There are no CSS modules or styled-components. Pages use a mix of CSS class names (defined in `App.css`) and inline `style` objects.

### Static Assets

`public/img/` contains local images. Many pages also reference external Unsplash URLs directly in `<img>` tags.

### Testing

Uses Jest + React Testing Library (configured in `src/setupTests.js`). Currently only a minimal smoke test exists in `src/App.test.js`.
