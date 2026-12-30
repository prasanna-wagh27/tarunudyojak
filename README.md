# Tarun Udyojak · तरुण उद्योजक

Bilingual (Marathi and English) business ideas for young people in Maharashtra. Made for **tarunudyojak.in**.

- `/mr` and `/en`: home page. Hero, good ideas, and ways into the pages below.
- `/mr/ideas`: every idea, with a filter by type.
- `/mr/budget`: a slider picks the ideas that fit your money. `?amount=100000` preselects an amount.
- `/mr/schemes`: government schemes and the ideas each one suits.
- `/mr/prepare`: what to do before investing, and a tickable list of papers for the bank.
- `/mr/ideas/<slug>`: full details, videos, photos, costs, earnings calculator, licences, schemes and downloads.

## Run it

```sh
pnpm install
pnpm dev               # http://localhost:3000/mr
pnpm lint && pnpm typecheck && pnpm test && pnpm licenses:check
pnpm run deploy        # build, then publish to Cloudflare
```

## Layout

```
apps/site/content/        ideas and schemes: all the copy lives here
apps/site/src/app/        pages
apps/site/src/components/ cards, slider, calculator, media, illustrations
apps/site/public/ideas/   photos and downloads, one folder per idea
packages/shared/          Zod schema, money helpers, bento layout (with tests)
```

## Add or change an idea

1. Copy a file in `apps/site/content/ideas/`. Every text is `t("English", "मराठी")`; the build fails if one is missing.
2. List it in `apps/site/content/index.ts`.
3. Draw it in `apps/site/src/components/art.tsx` under the same slug.
   A full brand can also carry `plan` cards and a `kit` (menu, counter layout, loyalty card, first month). See `momo-brand.ts`.
4. Run `pnpm build`, then `pnpm --filter @tarunudyojak/site assets` to make its PDF, cost sheet and share image. Run this again whenever costs or copy change. It needs Playwright with Chromium on your machine.

**Photos:** put files in `apps/site/public/ideas/<slug>/` and list them. The gallery appears by itself.

```ts
photos: [
  { src: "/ideas/masala-unit/shop.jpg", width: 1600, height: 1200, caption: t("Our shop", "आमचं दुकान") },
],
```

**Videos:** add the 11-character YouTube id to `videos`. **Other files:** add them to `attachments`.

## Hosting

Cloudflare Workers static assets (`apps/site/wrangler.jsonc`). CI deploys `main` once the repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` are set.

From a Claude Code cloud session, use `CLOUDFLARE_ACCOUNT_ID=... pnpm --filter @tarunudyojak/site deploy:api` after a build. The reason is in `apps/site/scripts/deploy-api.mjs`.

## Tech Stack Standard

Tier: Prototype / MVP. Type: SEO web, so Next.js App Router. There is no API, database or login, because the content is files in this repository.

| Difference                                          | Why                                                        | Licence and exit path                                                                                                      |
| --------------------------------------------------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Cloudflare Workers static assets instead of Pages   | Same network and price; where Cloudflare now puts new work | The build is a folder of plain HTML, so any host can serve it                                                              |
| Hind and Anek Devanagari fonts (OFL-1.1)            | Chosen by the client                                       | OFL allows use, bundling and modification. `public/fonts` holds re-spaced copies (and a cut-down Anek) with their licences |
| `sharp` binaries (LGPL), `caniuse-lite` (CC-BY-4.0) | Installed by Next.js at build time                         | Not part of the published site                                                                                             |
| No Sentry or PostHog yet                            | They need accounts in the client's name                    | Add when the accounts exist                                                                                                |

These need sign-off from the project lead: approver ______ date ______
