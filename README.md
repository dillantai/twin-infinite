# Twin Infinite

Next.js site on Vercel, with a standalone Sanity Studio hosted by Sanity.

## Apps

- `web/` — the public site. Set this as the Vercel root directory.
- `studio/` — Sanity Studio for project `tmei06da`, dataset `production`.

`/studio` redirects to http://localhost:3333 while `next dev` is running, and to the hosted Studio in production.

Node `22.23.5` or newer (`nvm use`).

## Run locally

```bash
npm run dev
```

That starts the site at http://localhost:3000 and the Studio at http://localhost:3333. http://localhost:3000/studio opens the local Studio. `npm run dev:web` and `npm run dev:studio` start one of them.

Copy `web/.env.example` to `web/.env.local` and set `SANITY_API_READ_TOKEN`. That file is gitignored.

## Vercel

Import this GitHub repo and set:

- Root directory: `web`
- `NEXT_PUBLIC_SANITY_PROJECT_ID`
- `NEXT_PUBLIC_SANITY_DATASET`
- `NEXT_PUBLIC_SANITY_STUDIO_URL`
- `SANITY_API_READ_TOKEN`

After the first deploy, add the production origin to Sanity CORS with credentials.

Deploy Studio updates from `studio/` with `npm run deploy`.
