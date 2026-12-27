# portfolio-api

Cloudflare Worker that serves this site’s private data (investment portfolio and GitHub contributions). The frontend calls it from the browser; secrets stay on the Worker.

## Endpoints

| Method | Path | Notes |
| --- | --- | --- |
| `GET` | `/api/portfolio` | Live holdings + Finnhub quotes |
| `GET` | `/api/portfolio/history` | Historical portfolio value |
| `GET` | `/api/analytics` | Time-weighted return, VOO counterfactual, risk contribution, Sharpe, and look-through exposure. Reads stored prices; it does not fetch vendors. |
| `POST` | `/api/portfolio/ai-insight` | On-demand AI insight |
| `GET` | `/api/github/contributions` | Up to three years of GitHub contributions (multiple yearly GraphQL ranges stitched). Cached ~6 hours. |

## Secrets

Set production secrets from this directory (they are not in `wrangler.jsonc`):

```bash
npx wrangler secret put FINNHUB_API_KEY
npx wrangler secret put XAI_API_KEY
npx wrangler secret put GITHUB_TOKEN
```

`GITHUB_TOKEN` is required for `/api/github/contributions`. Use a fine-grained PAT with user profile read access, or a classic PAT with `read:user`. Never send this token to the client.

`/api/analytics` does not add a new secret. Live quotes still use `FINNHUB_API_KEY`. The weekday cron at 22:30 UTC (after the US cash close) stores daily closes in D1. It tries Finnhub candles first and uses the Yahoo Finance chart API when that history does not cover the window. The 3-month T-bill yield is the public FRED `DGS3MO` series. Fund holdings are committed JSON snapshots from issuer N-PORT filings (`data/holdings/`), refreshed with `node scripts/refresh-fund-holdings.mjs`, not scraped on the request path.

Apply the market-data and BCI migrations before the first sync:

```bash
npx wrangler d1 migrations apply portfolio-holdings --remote
```

BCI mutual-fund rows live in `bci_transactions`, not in `transactions`. Reloading `data/ledger-seed.sql` must not delete them. Do not commit BCI cuota counts, CLP amounts, or folios. After deploy, the weekday sync writes CMF valor cuota into `daily_closes` (`source = 'CMF'`) and Yahoo `CLP=X` into `fx_rates` as USD per CLP, backfilling from 2025-01-01.

`cmfchile.cl` returns HTTP 403 to Cloudflare Worker egress IPs, so the Worker cannot refresh those CMF NAVs itself. The GitHub Actions workflow [`.github/workflows/cmf-nav-sync.yml`](../.github/workflows/cmf-nav-sync.yml) runs on weekdays at 14:00 UTC, fetches the public CMF `.xls` workbooks from a GitHub-hosted runner, and upserts `daily_closes` with Wrangler. Add these GitHub repository secrets before the first scheduled run:

| Secret | Purpose |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | Cloudflare API token with **D1 Edit** permission on this account |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare account ID that owns the `portfolio-holdings` D1 database |

The same sync can be run locally (SQL only) with:

```bash
npm run sync:cmf -- --dry-run
npm run sync:cmf -- --days 21 --out /tmp/cmf-closes.sql
```

`--start-date YYYY-MM-DD --end-date YYYY-MM-DD` selects an explicit window. `--dry-run` still writes the SQL file and prints per-fund row counts; it does not call Wrangler.

Local analytics also needs the ledger. `data/ledger-seed.sql` matches the production `transactions` table at the time it was exported:

```bash
npx wrangler d1 execute portfolio-holdings --local --file=data/ledger-seed.sql
npx wrangler d1 migrations apply portfolio-holdings --local
```

`GITHUB_USERNAME` is a plaintext Worker var in [`wrangler.jsonc`](wrangler.jsonc) (`vars.GITHUB_USERNAME`), defaulting to `camib0b`. Override it there, in the dashboard, or locally in `.dev.vars` if you need a different login. It is not a secret.

For local development, copy [`.dev.vars.example`](.dev.vars.example) to `.dev.vars` and fill in values. Do not commit `.dev.vars`.

## Development

```bash
npm install
npx wrangler dev
```

## Deploy

After changing Worker code (including GitHub contributions), deploy from this directory:

```bash
npm run deploy
```

That runs `wrangler deploy` for the `portfolio-api` Worker. GitHub Actions in this repo do not auto-deploy the Worker; merge the PR and run deploy (or your usual release process) so `/api/github/contributions` picks up API changes.
