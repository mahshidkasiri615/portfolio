# Mahshid Kasiri Portfolio

Next.js App Router portfolio for a frontend engineer and tech lead. Requires Node.js 20.9 or later.

```sh
npm install
npm run dev
```

Open http://localhost:3000. The first visit uses the browser's language preference with English as the fallback. Locale routes and language preference use next-intl. Persian and Arabic use RTL document layout.

`npm run build` creates the production build. `npm run start` serves it.

## Project structure

- `app/` contains the localized routes, metadata, API entry point, and global styles.
- `features/` groups each part of the site with its components, data, and styles. The homepage composes the hero, about, projects, experience, skills, lab, and contact sections. Case studies and both project galleries live in `features/projects/`.
- `shared/` contains the section heading, locale font configuration, and site URLs. Routing configuration lives in `i18n/` and translations in `messages/`.

The portfolio sections render on the server. Client components handle interactions such as the galleries, navigation, and lab demos. The lab loads each secondary demo when selected and reserves the panel's height while it loads.

## Microsoft Clarity

The shared locale layout loads Clarity project `zqkd2zlkuo` once per browser document, after page load and only when a visitor allows analytics in the top bar's **Privacy settings**. Visitors can change the stored choice from any page. Clarity receives consent through Consent V2, with advertising storage denied.

In the Clarity dashboard, go to **Settings → Setup** and turn off default cookie placement to enable Consent Mode. Confirm this setting before publishing. See [Microsoft's Consent Mode setup guide](https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-mode).

## Docker and a public domain

For a local preview, start Docker Desktop or Docker Engine and run:

```sh
docker build -t portfolio .
docker run --rm --name portfolio-preview -p 127.0.0.1:3000:3000 portfolio
```

Open http://localhost:3000/en or http://localhost:3000/fa. Stop the preview with Ctrl+C.

To publish the site on a Linux VPS:

1. Install [Docker Engine and the Compose plugin](https://docs.docker.com/engine/install/ubuntu/), then put a copy of this repository on the server.
2. Pick a hostname. In your DNS provider, create an `A` record pointing to the server's public IPv4 address. Use `@` for the root domain or `cv` for a hostname such as `cv.example.com`. If you add an `AAAA` record, point it to the server's public IPv6 address. Allow inbound TCP 80 and 443 in the server and hosting firewalls.
3. In the repository on the server, run `cp .env.example .env` for the first deployment. Uncomment `SITE_DOMAIN` and set it to your actual hostname, without `https://` or a path. Compose derives `NEXT_PUBLIC_SITE_URL` from that hostname for the sitemap, canonical URLs and social previews.
4. To offer a résumé PDF, put the public copy at `public/resume.pdf` before building and set `PORTFOLIO_RESUME=/resume.pdf` in `.env`. You can also set it to an existing public HTTPS link. The PDF link appears in the contact section.
5. Run the following from the repository on the server:

   ```sh
   docker compose up -d --build
   docker compose ps
   docker compose logs --tail=100 caddy
   ```

   [Caddy issues and renews the HTTPS certificate](https://caddyserver.com/docs/automatic-https) and redirects HTTP to HTTPS. Open the public `/en` and `/fa` pages, check `/sitemap.xml` for the real hostname, and open `/resume.pdf` if you included the PDF. Share the root URL for automatic language selection, or use `/en` or `/fa` to choose the language explicitly.

The form uses Telegram by default. For email delivery, set both `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` in the server's `.env` and use a [verified Resend sender domain](https://resend.com/docs/dashboard/domains/introduction). Compose passes the key to the running container and gives the build only an email-enabled flag. Keep `.env` on the server.

After updating the source, domain, résumé, or contact settings, run `docker compose up -d --build` again from the same directory.

## Free hosting with GitHub Pages

In the public source repository, set **Settings → Pages → Source** to **GitHub Actions**. The [Pages workflow](.github/workflows/pages.yml) builds and deploys the site on every push to `main`. Set `mahshidkasiri.ir` as the custom domain. The production build expects to run at the root of that domain. Follow [GitHub's custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) to add the hostname and enable HTTPS.

For a local export, run `npm ci` and `npm run build:pages`. The build prints the folder containing the public site. Set `NEXT_PUBLIC_SITE_URL` in your shell before building to use a different HTTPS domain. To include a download link to a PDF in `public/resume.pdf`, set `PORTFOLIO_RESUME=/resume.pdf` for the build.

The static site opens in English from `/` and offers the existing language picker. The contact form uses Telegram on GitHub Pages.

## Site settings

Copy `.env.example` to `.env.local` to set the deployment URL and override contact links. GitHub and résumé links appear when configured. Update localized content in `messages/` and locale metadata in `i18n/routing.ts`. Case studies describe portfolio work and use mock data in the interactive previews. The experience section shows dated roles, education, and language proficiency.

The contact form opens a prefilled Telegram chat by default. To accept messages directly on the site, set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` in the server environment before restarting dev or building and deploying. Use a sending API key and a sender address on a [domain verified in Resend](https://resend.com/docs/dashboard/domains/introduction). Messages go to the portfolio email and use the visitor's email as Reply-To. If delivery fails, the form keeps the draft and offers Telegram.

The artwork uses live WebGL on supported devices and an optimized static poster for reduced motion or unavailable WebGL. To regenerate the poster and social preview from the live scene, install Playwright Chromium, start the site, and run `node scripts/render-sculpture.mjs http://localhost:3000/en`. Self-hosted Fontsource files are prepared automatically at dev/build time.

```sh
npm run check:locales
npm run lint
npm run typecheck
npx playwright install chromium
npm run test:e2e
```
