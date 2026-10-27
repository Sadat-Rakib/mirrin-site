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
  - `wrangler secret put RESEND_API_KEY` (required)
  - optional `RESEND_FROM` (verified sender, e.g. `MIRRIN <hello@yourdomain.com>`) and `BRIEF_TO_EMAIL`.

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
- Three.js
