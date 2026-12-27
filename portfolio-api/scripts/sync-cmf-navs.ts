/**
 * Fetch public CMF mutual-fund NAVs and write D1 upserts for daily_closes.
 *
 * Cloudflare Worker egress IPs receive HTTP 403 from cmfchile.cl, so this
 * script is meant to run on GitHub-hosted runners (or any non-Worker IP).
 *
 *   npm run sync:cmf -- --dry-run
 *   npm run sync:cmf -- --days 21 --out /tmp/cmf-closes.sql
 *   npm run sync:cmf -- --start-date 2026-12-01 --end-date 2026-12-21
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { addCalendarDays, calendarDaysBetween } from "../src/analytics/dates.ts";
import { bciListings, cmfSeriesForDate } from "../src/analytics/listings.ts";
import { cmfExcelUrl, parseCmfWorkbook, selectCmfSeriesNav } from "../src/cmfNav.ts";

export const DEFAULT_SYNC_DAYS = 21;
export const DEFAULT_SQL_OUTPUT_PATH = "/tmp/cmf-closes.sql";
export const DAILY_CLOSES_BATCH_SIZE = 50;
export const CMF_CLOSE_CURRENCY = "CLP";
export const CMF_CLOSE_SOURCE = "CMF";
export const REQUEST_GAP_MILLISECONDS = 750;
export const REQUEST_TIMEOUT_MILLISECONDS = 30_000;
export const MAX_FETCH_ATTEMPTS = 3;

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const POSITIVE_INTEGER_PATTERN = /^[1-9][0-9]*$/;
const USER_AGENT = "portfolio-api/1.0 (camilaescudero.cl)";

export interface CliOptions {
  days: number | null;
  startDate: string | null;
  endDate: string | null;
  outputPath: string;
  dryRun: boolean;
}

export interface DateWindow {
  startDate: string;
  endDate: string;
}

export interface DailyCloseRow {
  ticker: string;
  priceDate: string;
  rawClose: number;
  adjustedClose: number;
  currency: string;
  source: string;
}

export interface FundNavSummary {
  ticker: string;
  rowCount: number;
  firstDate: string | null;
  lastDate: string | null;
}

export function santiagoCalendarDate(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Santiago",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function isIsoDate(value: string): boolean {
  if (!ISO_DATE_PATTERN.test(value)) {
    return false;
  }
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export function parsePositiveInteger(value: string, flagName: string): number {
  if (!POSITIVE_INTEGER_PATTERN.test(value)) {
    throw new Error(`${flagName} must be a positive integer, received ${JSON.stringify(value)}.`);
  }
  return Number(value);
}

export function parseCliArgs(argv: readonly string[]): CliOptions {
  const options: CliOptions = {
    days: null,
    startDate: null,
    endDate: null,
    outputPath: DEFAULT_SQL_OUTPUT_PATH,
    dryRun: false,
  };

  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index];
    if (argument === undefined) {
      continue;
    }
    if (argument === "--dry-run") {
      options.dryRun = true;
      continue;
    }
    if (argument === "--days" || argument === "--start-date" || argument === "--end-date" || argument === "--out") {
      const value = argv[index + 1];
      if (value === undefined || value.startsWith("--")) {
        throw new Error(`${argument} requires a value.`);
      }
      index += 1;
      if (argument === "--days") {
        options.days = parsePositiveInteger(value, "--days");
      } else if (argument === "--start-date") {
        options.startDate = value;
      } else if (argument === "--end-date") {
        options.endDate = value;
      } else {
        options.outputPath = value;
      }
      continue;
    }
    throw new Error(`Unknown argument ${argument}.`);
  }

  return options;
}

export function resolveDateWindow(options: CliOptions, today: string = santiagoCalendarDate()): DateWindow {
  if (!isIsoDate(today)) {
    throw new Error(`Today must be an ISO date, received ${JSON.stringify(today)}.`);
  }

  const hasStartDate = options.startDate !== null;
  const hasEndDate = options.endDate !== null;
  if (hasStartDate !== hasEndDate) {
    throw new Error("Provide both --start-date and --end-date, or neither.");
  }

  if (options.startDate !== null && options.endDate !== null) {
    if (options.days !== null) {
      throw new Error("Use either --days or --start-date/--end-date, not both.");
    }
    if (!isIsoDate(options.startDate)) {
      throw new Error(`--start-date must be YYYY-MM-DD, received ${JSON.stringify(options.startDate)}.`);
    }
    if (!isIsoDate(options.endDate)) {
      throw new Error(`--end-date must be YYYY-MM-DD, received ${JSON.stringify(options.endDate)}.`);
    }
    if (options.startDate > options.endDate) {
      throw new Error(`--start-date ${options.startDate} is after --end-date ${options.endDate}.`);
    }
    return { startDate: options.startDate, endDate: options.endDate };
  }

  const days = options.days ?? DEFAULT_SYNC_DAYS;
  if (!Number.isInteger(days) || days < 1) {
    throw new Error(`--days must be a positive integer, received ${String(days)}.`);
  }
  return {
    startDate: addCalendarDays(today, -(days - 1)),
    endDate: today,
  };
}

export function windowContainsWeekday(startDate: string, endDate: string): boolean {
  const dayCount = calendarDaysBetween(startDate, endDate) + 1;
  for (let offset = 0; offset < dayCount; offset += 1) {
    const weekday = new Date(`${addCalendarDays(startDate, offset)}T00:00:00Z`).getUTCDay();
    if (weekday !== 0 && weekday !== 6) {
      return true;
    }
  }
  return false;
}

export function escapeSqlString(value: string): string {
  return `'${value.replaceAll("'", "''")}'`;
}

export function formatSqlNumber(value: number): string {
  if (!Number.isFinite(value)) {
    throw new Error(`SQL number must be finite, received ${String(value)}.`);
  }
  const asText = String(value);
  if (!/[eE]/.test(asText)) {
    return asText;
  }
  return value.toLocaleString("en-US", { useGrouping: false, maximumFractionDigits: 16 });
}

export function formatDailyCloseValues(row: DailyCloseRow): string {
  return `(${escapeSqlString(row.ticker)}, ${escapeSqlString(row.priceDate)}, ${formatSqlNumber(row.rawClose)}, ${formatSqlNumber(row.adjustedClose)}, ${escapeSqlString(row.currency)}, ${escapeSqlString(row.source)})`;
}

export function buildDailyClosesSql(
  rows: readonly DailyCloseRow[],
  batchSize: number = DAILY_CLOSES_BATCH_SIZE,
): string {
  if (!Number.isInteger(batchSize) || batchSize < 1) {
    throw new Error(`SQL batch size must be a positive integer, received ${String(batchSize)}.`);
  }
  if (rows.length === 0) {
    return "-- No CMF daily closes for this window.\n";
  }

  const statements: string[] = [];
  for (let offset = 0; offset < rows.length; offset += batchSize) {
    const batch = rows.slice(offset, offset + batchSize);
    const values = batch.map((row) => `  ${formatDailyCloseValues(row)}`).join(",\n");
    statements.push(
      [
        "INSERT INTO daily_closes (ticker, price_date, raw_close, adjusted_close, currency, source)",
        "VALUES",
        `${values}`,
        "ON CONFLICT(ticker, price_date) DO UPDATE SET",
        "  raw_close = excluded.raw_close,",
        "  adjusted_close = excluded.adjusted_close,",
        "  currency = excluded.currency,",
        "  source = excluded.source;",
      ].join("\n"),
    );
  }
  return `${statements.join("\n\n")}\n`;
}

export function summarizeFundRows(ticker: string, rows: readonly { date: string }[]): FundNavSummary {
  const dates = rows.map((row) => row.date).sort();
  return {
    ticker,
    rowCount: rows.length,
    firstDate: dates[0] ?? null,
    lastDate: dates[dates.length - 1] ?? null,
  };
}

export function assertFundNavCoverage(
  ticker: string,
  rowCount: number,
  window: DateWindow,
): void {
  if (rowCount > 0) {
    return;
  }
  if (!windowContainsWeekday(window.startDate, window.endDate)) {
    return;
  }
  throw new Error(
    `${ticker}: CMF returned 0 NAV rows for ${window.startDate} through ${window.endDate}.`,
  );
}

export function isTransientHttpStatus(status: number): boolean {
  return status === 429 || status >= 500;
}

function sleep(milliseconds: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
}

export async function fetchCmfWorkbook(
  fundId: string,
  startDate: string,
  endDate: string,
  fetchImpl: typeof fetch = fetch,
): Promise<Uint8Array> {
  const url = cmfExcelUrl(fundId, startDate, endDate);
  let lastError = "unknown error";

  for (let attempt = 1; attempt <= MAX_FETCH_ATTEMPTS; attempt += 1) {
    try {
      const response = await fetchImpl(url, {
        headers: {
          "User-Agent": USER_AGENT,
          Accept: "application/vnd.ms-excel,*/*",
        },
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MILLISECONDS),
      });
      if (response.ok) {
        return new Uint8Array(await response.arrayBuffer());
      }
      lastError = `HTTP ${response.status}`;
      if (!isTransientHttpStatus(response.status) || attempt === MAX_FETCH_ATTEMPTS) {
        throw new Error(`CMF history for fund ${fundId} returned ${lastError}.`);
      }
    } catch (error) {
      if (error instanceof Error && error.message.startsWith("CMF history for fund ")) {
        throw error;
      }
      lastError = error instanceof Error ? error.message : "network error";
      if (attempt === MAX_FETCH_ATTEMPTS) {
        throw new Error(`CMF request failed for fund ${fundId}: ${lastError}`);
      }
    }
    await sleep(1000 * 2 ** (attempt - 1));
  }

  throw new Error(`CMF request failed for fund ${fundId}: ${lastError}`);
}

function dailyCloseFromNav(ticker: string, date: string, valorCuota: number): DailyCloseRow {
  return {
    ticker,
    priceDate: date,
    rawClose: valorCuota,
    adjustedClose: valorCuota,
    currency: CMF_CLOSE_CURRENCY,
    source: CMF_CLOSE_SOURCE,
  };
}

export async function syncCmfNavs(options: CliOptions, today: string = santiagoCalendarDate()): Promise<{
  window: DateWindow;
  summaries: FundNavSummary[];
  rows: DailyCloseRow[];
  sql: string;
}> {
  const window = resolveDateWindow(options, today);
  const listings = bciListings();
  const rows: DailyCloseRow[] = [];
  const summaries: FundNavSummary[] = [];

  for (let index = 0; index < listings.length; index += 1) {
    const listing = listings[index];
    if (listing === undefined) {
      continue;
    }
    if (listing.cmfFundId === undefined || listing.cmfRun === undefined) {
      throw new Error(`${listing.ticker}: missing CMF fund id or RUN.`);
    }
    if (index > 0) {
      await sleep(REQUEST_GAP_MILLISECONDS);
    }

    const workbook = await fetchCmfWorkbook(listing.cmfFundId, window.startDate, window.endDate);
    let parsed;
    try {
      parsed = parseCmfWorkbook(workbook);
    } catch (error) {
      const message = error instanceof Error ? error.message : "parse error";
      throw new Error(`${listing.ticker}: CMF workbook could not be parsed (${message}).`);
    }

    const selected = selectCmfSeriesNav(parsed, listing.cmfRun, (date) => cmfSeriesForDate(listing, date)).filter(
      (row) => row.date >= window.startDate && row.date <= window.endDate,
    );
    assertFundNavCoverage(listing.ticker, selected.length, window);
    summaries.push(summarizeFundRows(listing.ticker, selected));
    for (const row of selected) {
      rows.push(dailyCloseFromNav(listing.ticker, row.date, row.valorCuota));
    }
  }

  rows.sort((left, right) => left.ticker.localeCompare(right.ticker) || left.priceDate.localeCompare(right.priceDate));
  return {
    window,
    summaries,
    rows,
    sql: buildDailyClosesSql(rows),
  };
}

function printSummaries(window: DateWindow, summaries: readonly FundNavSummary[], outputPath: string, dryRun: boolean): void {
  console.log(`CMF NAV window: ${window.startDate} through ${window.endDate}`);
  for (const summary of summaries) {
    const range =
      summary.firstDate === null || summary.lastDate === null
        ? "no dates"
        : `${summary.firstDate} through ${summary.lastDate}`;
    console.log(`${summary.ticker}: ${summary.rowCount} rows (${range})`);
  }
  console.log(`Wrote ${outputPath}`);
  if (dryRun) {
    console.log("Dry run: SQL was written and wrangler was not invoked.");
  }
}

export async function main(argv: readonly string[] = process.argv.slice(2)): Promise<void> {
  const options = parseCliArgs(argv);
  const result = await syncCmfNavs(options);
  await mkdir(path.dirname(path.resolve(options.outputPath)), { recursive: true });
  await writeFile(options.outputPath, result.sql, "utf8");
  printSummaries(result.window, result.summaries, options.outputPath, options.dryRun);
}

function isExecutedDirectly(): boolean {
  const entry = process.argv[1];
  if (entry === undefined) {
    return false;
  }
  return path.resolve(entry) === fileURLToPath(import.meta.url);
}

if (isExecutedDirectly()) {
  main().catch((error: unknown) => {
    const message = error instanceof Error ? error.message : String(error);
    console.error(message);
    process.exitCode = 1;
  });
}
