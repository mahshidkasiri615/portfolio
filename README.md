# Mahshid Kasiri Portfolio

Next.js App Router portfolio for a frontend engineer and tech lead. Requires Node.js 20.9 or later.

```sh
npm install
npm run dev
```

Open http://localhost:3000. The first visit uses the browser's language preference with English as the fallback. Locale routes and language preference use next-intl. Persian and Arabic use RTL document layout.

`npm run build` creates the production build. `npm run start` serves it.

Copy `.env.example` to `.env.local` to set the deployment URL and override contact links. GitHub and résumé links appear when configured. Update localized content in `messages/` and locale metadata in `i18n/routing.ts`. Case studies describe portfolio work and use mock data in the interactive previews. The experience section shows dated roles, education, and language proficiency.

The contact form opens a prefilled Telegram chat by default. To accept messages directly on the site, set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` in the server environment before restarting dev or building and deploying. Use a sending API key and a sender address on a [domain verified in Resend](https://resend.com/docs/dashboard/domains/introduction). Messages go to the portfolio email and use the visitor's email as Reply-To. If delivery fails, the form keeps the draft and offers Telegram.

The artwork uses live WebGL on supported devices and an optimized static poster for reduced motion or unavailable WebGL. To regenerate the poster and social preview from the live scene, install Playwright Chromium, start the site, and run `node scripts/render-sculpture.mjs http://localhost:3000/en`. Self-hosted Fontsource files are prepared automatically at dev/build time.

```sh
npm run check:locales
npm run typecheck
npx playwright install chromium
npm run test:e2e
```
