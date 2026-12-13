# OneVerce Solutions

The website of Oneverce, a small product and web studio. Live at [onevercesolution.in](https://onevercesolution.in).

## What's in it

- **Marketing site.** Services, process, featured work, team, FAQ and a contact form, built as a single-page React app with smooth scrolling and motion.
- **Website audit tool.** Visitors enter a URL and get a short AI-generated review of the site. It runs as a Vercel serverless function (`api/audit.ts`) that calls the Gemini API, so the key never reaches the browser.
- **Installable.** Configured as a PWA with `vite-plugin-pwa`.
- **Accessibility.** Skip link, keyboard-friendly navigation, and automated axe checks in the end-to-end tests.

## Stack

React 19, TypeScript, Vite, Tailwind CSS, Motion, Lenis, Gemini API, Vercel.

## Quality checks

- Unit and component tests with Vitest and Testing Library.
- End-to-end and accessibility tests with Playwright and axe.
- ESLint, Prettier and Husky pre-commit hooks.
- GitHub Actions runs type-check, lint, tests and build on every push.

## Run locally

```bash
npm install
cp .env.example .env     # add GEMINI_API_KEY for the audit tool
npm run dev              # http://localhost:3000
```

Other scripts: `npm test`, `npm run e2e`, `npm run lint`, `npm run build`.
