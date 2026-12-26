# AGENTS.md

## Verification policy (overrides default walkthrough-artifacts behavior)

- The repo owner does not want walkthrough artifacts. Never record screen videos or demo walkthroughs, and never upload screenshot artifacts, unless the user's prompt explicitly asks for them. This overrides the built-in walkthrough-artifacts skill.
- Small, copy, text, i18n, or style changes: run `npm run build` (and `npm run lint` if relevant) only. No dev server, no browser checks.
- Visual or behavioral changes: at most one targeted browser check of the affected screen, with no recording and no repeated walkthroughs.
- When the build passes, push, mark the PR ready for review, and finish immediately.

## UI changes

For any UI change, run the break-ui skill (`.cursor/skills/break-ui/SKILL.md`) against the affected pages before opening a PR.

## Cursor Cloud specific instructions

This repository is the personal website for camilaescudero.cl. It contains five
independently-installed Node/npm projects, each with its own `package.json` and
lockfile:

| Project | Path | What it is | Standard commands |
| --- | --- | --- | --- |
| Frontend | repo root | Vite + React + TS + shadcn-ui site (the main product) | `npm run dev` (port 8080), `npm run lint`, `npm run build` — see `package.json` |
| `portfolio-api` | `portfolio-api/` | Cloudflare Worker (D1 + Workers AI + Finnhub/xAI/GitHub) | `npx wrangler dev`, `npx wrangler deploy` — see `portfolio-api/README.md` |
| `ava-checkout` | `ava-checkout/` | Cloudflare Worker (MercadoPago checkout + license email) | `npx wrangler dev`, `npx wrangler deploy` — see `ava-checkout/README.md` |
| `ava-license` | `ava-license/` | Cloudflare Worker (AVA license tokens + game-metadata suggestions) | `npm test`, `npm run typecheck`, `npx wrangler deploy --dry-run` — see `ava-license/README.md` |
| `mcp` | `mcp/` | Cloudflare Worker MCP server with OAuth | `npm run dev`, `npx wrangler deploy` — see `mcp/README.md` |

The startup update script runs `npm ci` in the original four directories. `ava-license` is newer: run `npm ci` there too if `node_modules` is missing.

### Frontend (main product)

- `npm run dev` serves on `http://localhost:8080/` (host/port fixed in `vite.config.ts`). Routes: `/`, `/cv`, `/ava`, `/capital` (investment dashboard).
- The frontend reads its API base from `VITE_PORTFOLIO_API_URL` (see `.env.example`). When unset it falls back to the deployed production Worker `https://portfolio-api.camilaescuderob.workers.dev/api/portfolio` (see `src/lib/portfolioApi.ts`), so the site — including the live-data `/capital` page — works standalone without running the local Worker, as long as egress is allowed.
- AVA checkout (`/ava`) posts to `VITE_AVA_CHECKOUT_URL` or `/api/ava` (see `src/lib/avaCheckoutApi.ts`). Payment, license-admin, and mail secrets live only in `ava-checkout`. The macOS download on `/ava` links to the published Apple Silicon DMG in `src/content/ava.ts`. `VITE_AVA_DMG_URL` overrides that URL when set.
- Lint reports only warnings (0 errors); it also lints the workers' generated `worker-configuration.d.ts`, which is expected.

### Cloudflare Workers (`portfolio-api`, `ava-checkout`, `ava-license`, and `mcp`)

- All four bundle/typecheck without credentials via `npx wrangler deploy --dry-run` (good for CI-style verification). `ava-license` has no remote bindings, so the dry run does not open a Cloudflare login.
- Running `npx wrangler dev` locally requires a real Cloudflare account. `portfolio-api` has a remote `AI` binding and `mcp` has a remote `OAUTH_KV` binding; with no credentials, `wrangler dev` launches an interactive OAuth browser flow at startup and then fails (`A request to the Cloudflare API (/memberships) failed`). Set `CLOUDFLARE_API_TOKEN` (Worker/D1/KV/AI scopes) to run them locally.
- `ava-checkout` local setup: copy `ava-checkout/.dev.vars.example` to `ava-checkout/.dev.vars`. Create the `PAYMENTS` KV namespace and set `AVA_PRICE_CLP` before taking real payments. Email Sending must be enabled for `camilaescudero.cl` (`npx wrangler email sending enable camilaescudero.cl`).
- `portfolio-api` local setup: copy `portfolio-api/.dev.vars.example` to `portfolio-api/.dev.vars`, then seed the local D1 DB from the repo-root schema: `cd portfolio-api && npx wrangler d1 execute portfolio-holdings --local --file=../schema.sql`. `GET /api/portfolio` then works even without a Finnhub key (quote prices fall back to `0`, see `src/quotes.ts`); the `/api/portfolio/ai-insight` endpoint additionally needs the `AI`/`XAI_API_KEY` path.
- After editing `portfolio-api/data/camila-stock-portfolio.csv`, follow the **portfolio-ledger-sync** skill (`.cursor/skills/portfolio-ledger-sync/SKILL.md`) so `ledger.json`, `ledger-seed.sql`, `schema.sql`, and remote D1 stay aligned.
- `.dev.vars` is git-ignored; never commit real secret values.

## UI rule: state contrast (applies to every UI change)

Before opening a PR that adds or changes any text, icon or control:

- Check it against every background it can appear on: default, selected/active, hover, focus, disabled, and light/dark if both exist.
- In each state, use the same color token as the sibling text in that state (for example, the selected row's foreground token), never a fixed muted color that only works on the default background.
- Meet WCAG contrast: at least 4.5:1 for text and 3:1 for icons and other UI parts.
- State in the PR description which states were checked.
