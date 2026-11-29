# Workelana

Website for [Workelana](https://workelana.com): AI training and remote jobs checked for applicants in Indonesia, plus a free Discord community for test tips, new openings and scam alerts.

**Live site: [workelana.com](https://workelana.com)**

![Workelana homepage](docs/screenshots/home.png)

| Checked roles | Community invite |
| --- | --- |
| ![Rekomendasi Workelana: checked roles with pay, payout and check date](docs/screenshots/roles.png) | ![Discord invite with a live-looking channel preview](docs/screenshots/community.png) |

| Guide page | Mobile |
| --- | --- |
| ![Guide page](docs/screenshots/guide.png) | ![Mobile homepage](docs/screenshots/mobile.png) |

## Highlights

- **Checked roles, not a job dump.** Each recommended role (Mercor, Turing, micro1) is checked on the platform's own page for country limits, pay and payout method, and carries its check date. The data lives in one typed file, `src/data/referrals.ts`, with a filter by track (no special skill, creative, technical).
- **Remote job radar built at deploy time.** `src/lib/jobs.ts` pulls the public Remotive and Jobicy APIs during the build, keeps only roles open to Worldwide, Asia or APAC, drops duplicates, caps two roles per company and accepts only `http(s)` links. If an API is down the build still passes and the page says so.
- **Discord posts from a commit.** A GitHub Action (`.github/workflows/discord-referrals.yml`) diffs `referrals.ts` on every push to `main` and posts only newly added roles to the community channel through a webhook. Without the secret it runs as a dry run.
- **Motion tied to the story.** The hero is a deck of boarding-pass tickets that get scanned, ticked and stamped in a CSS-only loop. Further down, tickets are dealt in with scroll-driven animations. Everything has a still version for `prefers-reduced-motion`.
- **Light on the client.** Static Astro + TypeScript (strictest) output. The only scripts are two self-hosted files, about 3.4 KB in total, for the role filter and small motion touches, and the page works without them. The homepage is about 6.6 KB of HTML gzipped.
- **Security headers.** A strict Content Security Policy (`default-src 'none'`, self-only scripts, styles, fonts and images), plus `frame-ancestors 'none'`, `nosniff`, Referrer-Policy, Permissions-Policy and COOP. See `netlify.toml`.
- **Build-time guard.** `scripts/check-dist.mjs` runs after every build and fails it on inline scripts or styles, inline event handlers, third-party resources, broken internal links, or missing SEO tags.
- **No third parties.** Fonts are self-hosted, there is no analytics, and the privacy policy says exactly that.
- **Design system from the logo.** The rising half-sun, the pill-shaped strokes of the W and the small teal squares become the sun motifs, capsule icons, boarding-pass job cards and list bullets. Layout and color follow *Refactoring UI* principles, with WCAG AA contrast, light and dark themes, and a separate phone scale.
- **SEO.** Canonical URLs, Open Graph tags, JSON-LD (`Organization`, `WebSite`, `FAQPage`, `Article`, `CollectionPage`) and a sitemap generated from the content collection.

## Stack

Astro 7, TypeScript, Zod (via `astro:content`), plain CSS with custom properties, GitHub Actions, Netlify.

## Project structure

```
.github/workflows/   discord-referrals.yml: posts new roles to Discord
public/              copied as-is: favicon, robots.txt, images/, js/ (filter, motion)
scripts/             check-dist.mjs (post-build checks), post-referrals.mjs (Discord poster)
src/
  assets/fonts/      self-hosted Plus Jakarta Sans
  components/        SiteHeader, SiteFooter, GuideCard, PromoCard
  content/panduan/   guides, one Markdown file each
  data/referrals.ts  checked roles shown on the homepage
  layouts/           Base (page shell) and Article (guides, privacy)
  lib/               jobs.ts (radar), date.ts (formatting)
  pages/             routes: /, /panduan/, /panduan/[slug]/, /privasi/, /sitemap.xml
  styles/            global.css (tokens, shared styles), home.css (homepage)
  config.ts          Discord link and contact
```

## Running locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # type-check, build to dist/, then run the security checks
```

## License

© 2026 Mohamad Fauzi and Tomi Mulhartono. All rights reserved. This code is public for viewing only; see [LICENSE](LICENSE).
