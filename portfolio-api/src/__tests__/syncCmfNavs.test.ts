import { describe, expect, it } from "vitest";
import {
  DAILY_CLOSES_BATCH_SIZE,
  DEFAULT_SQL_OUTPUT_PATH,
  DEFAULT_SYNC_DAYS,
  assertFundNavCoverage,
  buildDailyClosesSql,
  escapeSqlString,
  formatSqlNumber,
  parseCliArgs,
  resolveDateWindow,
  windowContainsWeekday,
  type DailyCloseRow,
} from "../../scripts/sync-cmf-navs.ts";

function closeRow(overrides: Partial<DailyCloseRow> = {}): DailyCloseRow {
  return {
    ticker: "BCI-ASIA",
    priceDate: "2026-09-24",
    rawClose: 1501.25,
    adjustedClose: 1501.25,
    currency: "CLP",
    source: "CMF",
    ...overrides,
  };
}

describe("parseCliArgs", () => {
  it("uses the default output path and a 21-day window when no flags are passed", () => {
    const options = parseCliArgs([]);
    expect(options).toEqual({
      days: null,
      startDate: null,
      endDate: null,
      outputPath: DEFAULT_SQL_OUTPUT_PATH,
      dryRun: false,
    });
    expect(resolveDateWindow(options, "2026-12-27")).toEqual({
      startDate: "2026-12-07",
      endDate: "2026-12-27",
    });
    expect(DEFAULT_SYNC_DAYS).toBe(21);
  });

  it("reads --days, --out, and --dry-run", () => {
    expect(parseCliArgs(["--days", "7", "--out", "/tmp/custom.sql", "--dry-run"])).toEqual({
      days: 7,
      startDate: null,
      endDate: null,
      outputPath: "/tmp/custom.sql",
      dryRun: true,
    });
  });

  it("rejects a non-integer --days value", () => {
    expect(() => parseCliArgs(["--days", "0"])).toThrow(/positive integer/);
    expect(() => parseCliArgs(["--days", "2.5"])).toThrow(/positive integer/);
    expect(() => parseCliArgs(["--days", "abc"])).toThrow(/positive integer/);
  });

  it("requires both ends of an explicit date window", () => {
    expect(() => resolveDateWindow(parseCliArgs(["--start-date", "2026-12-01"]), "2026-12-27")).toThrow(
      /both --start-date and --end-date/,
    );
  });
});

describe("resolveDateWindow", () => {
  it("builds a rolling inclusive window ending on the given today", () => {
    expect(resolveDateWindow(parseCliArgs(["--days", "1"]), "2026-12-27")).toEqual({
      startDate: "2026-12-27",
      endDate: "2026-12-27",
    });
    expect(resolveDateWindow(parseCliArgs(["--days", "21"]), "2026-03-01")).toEqual({
      startDate: "2026-02-09",
      endDate: "2026-03-01",
    });
  });

  it("accepts an explicit start and end date", () => {
    expect(
      resolveDateWindow(parseCliArgs(["--start-date", "2026-09-23", "--end-date", "2026-09-24"]), "2026-12-27"),
    ).toEqual({
      startDate: "2026-09-23",
      endDate: "2026-09-24",
    });
  });

  it("rejects inverted or invalid ISO dates", () => {
    expect(() =>
      resolveDateWindow(parseCliArgs(["--start-date", "2026-09-24", "--end-date", "2026-09-23"]), "2026-12-27"),
    ).toThrow(/after --end-date/);
    expect(() =>
      resolveDateWindow(parseCliArgs(["--start-date", "2026-13-01", "--end-date", "2026-13-02"]), "2026-12-27"),
    ).toThrow(/YYYY-MM-DD/);
  });

  it("rejects combining --days with an explicit window", () => {
    expect(() =>
      resolveDateWindow(
        parseCliArgs(["--days", "7", "--start-date", "2026-12-01", "--end-date", "2026-12-07"]),
        "2026-12-27",
      ),
    ).toThrow(/not both/);
  });
});

describe("weekend-only empty windows", () => {
  it("treats Saturday-Sunday as a weekend-only window", () => {
    expect(windowContainsWeekday("2026-12-26", "2026-12-27")).toBe(false);
    expect(windowContainsWeekday("2026-12-25", "2026-12-27")).toBe(true);
  });

  it("allows 0 rows only when the requested window has no weekdays", () => {
    expect(() =>
      assertFundNavCoverage("BCI-ASIA", 0, { startDate: "2026-12-26", endDate: "2026-12-27" }),
    ).not.toThrow();
    expect(() =>
      assertFundNavCoverage("BCI-ASIA", 0, { startDate: "2026-12-21", endDate: "2026-12-27" }),
    ).toThrow(/0 NAV rows/);
  });
});

describe("SQL escaping and batching", () => {
  it("doubles single quotes in SQL string literals", () => {
    expect(escapeSqlString("CMF")).toBe("'CMF'");
    expect(escapeSqlString("O'Higgins")).toBe("'O''Higgins'");
  });

  it("formats finite NAV numbers and rejects non-finite values", () => {
    expect(formatSqlNumber(1501.25)).toBe("1501.25");
    expect(formatSqlNumber(1000)).toBe("1000");
    expect(() => formatSqlNumber(Number.NaN)).toThrow(/finite/);
    expect(() => formatSqlNumber(Number.POSITIVE_INFINITY)).toThrow(/finite/);
  });

  it("writes batched upserts of 50 rows with the daily_closes conflict clause", () => {
    const rows = Array.from({ length: DAILY_CLOSES_BATCH_SIZE + 1 }, (_, index) =>
      closeRow({
        priceDate: `2026-01-${String((index % 28) + 1).padStart(2, "0")}`,
        rawClose: 1000 + index,
        adjustedClose: 1000 + index,
      }),
    );
    const sql = buildDailyClosesSql(rows);
    const statements = sql.trim().split(";\n\n");
    expect(statements).toHaveLength(2);
    expect(statements[0]?.startsWith("INSERT INTO daily_closes (ticker, price_date, raw_close, adjusted_close, currency, source)")).toBe(
      true,
    );
    expect(statements[0]?.match(/\('BCI-ASIA'/g)).toHaveLength(DAILY_CLOSES_BATCH_SIZE);
    expect(statements[1]?.match(/\('BCI-ASIA'/g)).toHaveLength(1);
    expect(sql).toContain("ON CONFLICT(ticker, price_date) DO UPDATE SET");
    expect(sql).toContain("raw_close = excluded.raw_close");
    expect(sql).toContain("adjusted_close = excluded.adjusted_close");
    expect(sql).toContain("currency = excluded.currency");
    expect(sql).toContain("source = excluded.source");
  });

  it("escapes quotes inside generated INSERT values", () => {
    const sql = buildDailyClosesSql([
      closeRow({
        ticker: "BCI-O'HIGGINS",
        source: "CMF's workbook",
      }),
    ]);
    expect(sql).toContain("'BCI-O''HIGGINS'");
    expect(sql).toContain("'CMF''s workbook'");
    expect(sql).not.toContain("BCI-O'HIGGINS'");
  });
});
