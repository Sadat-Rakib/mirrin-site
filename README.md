# MIRRIN — Digital You Can Feel

Digital studio site: websites, apps, UI/UX, AI automation, branding & growth.
Originally scaffolded with [Lovable](https://lovable.dev) (TanStack Start + React + Tailwind).

## Development

```sh
npm i        # or: bun i
npm run dev  # or: bun run dev
```

- `/` — the pixel-exact home page, served verbatim from `src/lib/page/mirrin.html` (edit that file for home-page design/content changes).
- `/work` — All Work gallery; project data lives in `src/data/projects.ts`.
- `POST /api/brief` — contact-form endpoint. Configure email delivery with:
  - `wrangler secret put RESEND_API_KEY --name mirrin-agency` (required)
  - optional `RESEND_FROM` (verified sender, e.g. `MIRRIN <hello@mirrinagency.com>`) and `BRIEF_TO_EMAIL`.

## Deployment

Live worker: **mirrin-agency** → https://mirrin-agency.cotly-app.workers.dev

```sh
bun run build
npx wrangler deploy --config .output/server/wrangler.json --name mirrin-agency
```

GitHub Actions (`.github/workflows/deploy.yml`) rebuilds and deploys on every push
to `main` once the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repo
secrets are set.

**Custom domain:** register the domain (e.g. `mirrinagency.com`) directly in the
Cloudflare dashboard (Registrar) so the zone lives in the same account, then
attach it to the worker — either via the Workers dashboard (mirrin-agency →
Settings → Domains & Routes → Add custom domain, e.g. `mirrinagency.com` and
`www.mirrinagency.com`) or the Cloudflare API. The binding persists across
deploys.

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
- Three.js
