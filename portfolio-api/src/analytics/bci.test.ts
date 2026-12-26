import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { computeHoldings } from "../holdings";
import { parseCmfWorkbook, selectCmfSeriesNav } from "../cmfNav";
import { toPublicAnalyticsReport, toPublicPortfolioResponse } from "../publicPortfolio";
import { computeAnalytics, type AnalyticsInput, type InstrumentListing, type PriceBar } from "./compute";
import { computeLookThrough } from "./exposure";
import { buildLedger, type LedgerTransaction } from "./ledger";
import { cmfSeriesForDate, listingByTicker } from "./listings";

const fixtureDirectory = dirname(fileURLToPath(import.meta.url));

function listing(ticker: string, kind: InstrumentListing["kind"] = "stock", currency = "USD"): InstrumentListing {
  return {
    ticker,
    name: ticker,
    exchange: "TEST",
    currency,
    distributionPolicy: kind === "stock" ? "none" : "accumulating",
    isin: null,
    kind,
    identificationNote: "Synthetic listing for tests.",
    bciSleeve: kind === "mutual-fund" ? "asia" : undefined,
  };
}

function trade(partial: LedgerTransaction): LedgerTransaction {
  return { currency: "USD", ...partial };
}

function closes(ticker: string, points: readonly { date: string; close: number }[], currency = "USD"): PriceBar[] {
  return points.map((point) => ({
    ticker,
    date: point.date,
    rawClose: point.close,
    adjustedClose: point.close,
    currency,
  }));
}

function analyze(overrides: Partial<AnalyticsInput> & Pick<AnalyticsInput, "transactions" | "prices">) {
  return computeAnalytics({
    listings: overrides.listings ?? [listing("TEST"), listing("VOO", "equity-fund")],
    fxRates: [],
    riskFreeRates: [],
    splits: [],
    fundSnapshots: [],
    priceSource: "test",
    riskFreeSource: "test",
    ...overrides,
  });
}

describe("BCI ledger semantics", () => {
  it("adds reinvested cuotas without changing external flow, unlike a BUY of the same cuotas", () => {
    const reinvestment = buildLedger(
      [
        trade({
          transactionId: 1,
          ticker: "BCI-ASIA",
          tradeDate: "2026-01-02",
          price: 10,
          quantity: 10,
          transactionType: "BUY",
          totalAmount: 100,
        }),
        trade({
          transactionId: 2,
          ticker: "BCI-ASIA",
          tradeDate: "2026-01-05",
          price: 10,
          quantity: 2,
          transactionType: "REINVESTMENT",
          totalAmount: 20,
        }),
      ],
      [],
    );
    const purchase = buildLedger(
      [
        trade({
          transactionId: 1,
          ticker: "BCI-ASIA",
          tradeDate: "2026-01-02",
          price: 10,
          quantity: 10,
          transactionType: "BUY",
          totalAmount: 100,
        }),
        trade({
          transactionId: 2,
          ticker: "BCI-ASIA",
          tradeDate: "2026-01-05",
          price: 10,
          quantity: 2,
          transactionType: "BUY",
          totalAmount: 20,
        }),
      ],
      [],
    );
    const reinvestmentDay = reinvestment.states.find((state) => state.date === "2026-01-05");
    const purchaseDay = purchase.states.find((state) => state.date === "2026-01-05");
    expect(reinvestmentDay?.actualSharesByTicker.get("BCI-ASIA")).toBeCloseTo(12, 8);
    expect(reinvestmentDay?.externalFlow).toBeCloseTo(0, 8);
    expect(purchaseDay?.externalFlow).toBeCloseTo(20, 8);
  });

  it("keeps DIVIDEND as cash and does not add shares", () => {
    const ledger = buildLedger(
      [
        trade({
          transactionId: 1,
          ticker: "VOO",
          tradeDate: "2026-01-13",
          price: 100,
          quantity: 1,
          transactionType: "BUY",
          totalAmount: 100,
        }),
        trade({
          transactionId: 2,
          ticker: "VOO",
          tradeDate: "2026-01-14",
          price: 0,
          quantity: 0,
          transactionType: "DIVIDEND",
          totalAmount: 5,
        }),
      ],
      [],
    );
    const dividendDay = ledger.states.find((state) => state.date === "2026-01-14");
    expect(dividendDay?.actualSharesByTicker.get("VOO")).toBeCloseTo(1, 8);
    expect(dividendDay?.cash).toBeCloseTo(5, 8);
    expect(dividendDay?.externalFlow).toBeCloseTo(0, 8);
  });

  it("converts a CLP BUY at the trade-date FX into the USD external flow", () => {
    const ledger = buildLedger(
      [
        trade({
          transactionId: 1,
          ticker: "BCI-ASIA",
          tradeDate: "2026-01-02",
          price: 1000,
          quantity: 2,
          transactionType: "BUY",
          totalAmount: 2000,
          currency: "CLP",
        }),
      ],
      [],
      [{ currency: "CLP", date: "2026-01-02", usdPerUnit: 0.001 }],
    );
    expect(ledger.states[0]?.externalFlow).toBeCloseTo(2, 8);
    expect(ledger.externalFlowMethod).toBe("inferred_buy_shortfall");
  });

  it("records a rescate SELL plus WITHDRAWAL as an outflow and does not leave proceeds as cash", () => {
    const ledger = buildLedger(
      [
        trade({
          transactionId: 1,
          ticker: "BCI-CDA",
          tradeDate: "2026-01-02",
          price: 1000,
          quantity: 5,
          transactionType: "BUY",
          totalAmount: 5000,
          currency: "CLP",
        }),
        trade({
          transactionId: 2,
          ticker: "BCI-CDA",
          tradeDate: "2026-04-21",
          price: 1100,
          quantity: 5,
          transactionType: "SELL",
          totalAmount: 5500,
          currency: "CLP",
        }),
        trade({
          transactionId: 3,
          ticker: "BCI-CDA",
          tradeDate: "2026-04-21",
          price: 0,
          quantity: 0,
          transactionType: "WITHDRAWAL",
          totalAmount: 5500,
          currency: "CLP",
        }),
      ],
      [],
      [
        { currency: "CLP", date: "2026-01-02", usdPerUnit: 0.001 },
        { currency: "CLP", date: "2026-04-21", usdPerUnit: 0.001 },
      ],
    );
    const rescueDay = ledger.states.find((state) => state.date === "2026-04-21");
    expect(rescueDay?.actualSharesByTicker.get("BCI-CDA") ?? 0).toBeCloseTo(0, 8);
    expect(rescueDay?.cash).toBeCloseTo(0, 8);
    expect(rescueDay?.externalFlow).toBeCloseTo(-5.5, 8);
    expect(ledger.externalFlowMethod).toBe("inferred_buy_shortfall");
  });

  it("counts REINVESTMENT shares in current holdings", () => {
    const holdings = computeHoldings(
      [
        {
          transaction_id: 1,
          ticker: "BCI-ACC-CL",
          trade_date: "2026-01-01",
          price: 1000,
          quantity: 10,
          transaction_type: "BUY",
          total_amount: 10000,
          currency: "CLP",
        },
        {
          transaction_id: 2,
          ticker: "BCI-ACC-CL",
          trade_date: "2026-06-08",
          price: 1100,
          quantity: 1.5,
          transaction_type: "REINVESTMENT",
          total_amount: 1650,
          currency: "CLP",
        },
      ],
      null,
      [
        { currency: "CLP", date: "2026-01-01", usdPerUnit: 0.001 },
        { currency: "CLP", date: "2026-06-08", usdPerUnit: 0.001 },
      ],
    );
    expect(holdings.get("BCI-ACC-CL")?.shares).toBeCloseTo(11.5, 8);
  });
});

describe("combined valuation calendar", () => {
  const fx = [
    { currency: "CLP", date: "2026-01-01", usdPerUnit: 0.001 },
    { currency: "CLP", date: "2026-01-02", usdPerUnit: 0.001 },
    { currency: "CLP", date: "2026-01-13", usdPerUnit: 0.001 },
  ];

  it("starts the combined series on the BCI opening date before the first stock trade", () => {
    const report = analyze({
      transactions: [
        trade({
          transactionId: 1,
          ticker: "BCI-ASIA",
          tradeDate: "2026-01-01",
          price: 1000,
          quantity: 10,
          transactionType: "BUY",
          totalAmount: 10000,
          currency: "CLP",
        }),
        trade({
          transactionId: 2,
          ticker: "VOO",
          tradeDate: "2026-01-13",
          price: 100,
          quantity: 1,
          transactionType: "BUY",
          totalAmount: 100,
        }),
      ],
      listings: [listing("BCI-ASIA", "mutual-fund", "CLP"), listing("VOO", "equity-fund")],
      fxRates: fx,
      prices: [
        ...closes("VOO", [
          { date: "2026-01-02", close: 100 },
          { date: "2026-01-13", close: 110 },
        ]),
        ...closes(
          "BCI-ASIA",
          [
            { date: "2026-01-01", close: 1000 },
            { date: "2026-01-02", close: 1000 },
            { date: "2026-01-03", close: 1010 },
            { date: "2026-01-13", close: 1020 },
          ],
          "CLP",
        ),
      ],
    });
    expect(report.performance.status).toBe("ok");
    if (report.performance.status !== "ok") {
      return;
    }
    expect(report.performance.lookbackStart).toBe("2026-01-02");
    expect(report.performance.series.some((point) => point.date === "2026-01-03")).toBe(false);
  });

  it("does not treat weekend CMF dates as valuation dates when US tickers are held", () => {
    const report = analyze({
      transactions: [
        trade({
          transactionId: 1,
          ticker: "BCI-ASIA",
          tradeDate: "2026-01-02",
          price: 1000,
          quantity: 10,
          transactionType: "BUY",
          totalAmount: 10000,
          currency: "CLP",
        }),
        trade({
          transactionId: 2,
          ticker: "VOO",
          tradeDate: "2026-01-02",
          price: 100,
          quantity: 1,
          transactionType: "BUY",
          totalAmount: 100,
        }),
      ],
      listings: [listing("BCI-ASIA", "mutual-fund", "CLP"), listing("VOO", "equity-fund")],
      fxRates: fx,
      prices: [
        ...closes("VOO", [
          { date: "2026-01-02", close: 100 },
          { date: "2026-01-05", close: 101 },
        ]),
        ...closes(
          "BCI-ASIA",
          [
            { date: "2026-01-02", close: 1000 },
            { date: "2026-01-03", close: 1005 },
            { date: "2026-01-04", close: 1006 },
            { date: "2026-01-05", close: 1010 },
          ],
          "CLP",
        ),
      ],
    });
    expect(report.performance.status).toBe("ok");
    if (report.performance.status !== "ok") {
      return;
    }
    expect(report.performance.series.map((point) => point.date)).toEqual(["2026-01-02", "2026-01-05"]);
  });

  it("carries forward a missing same-day CMF NAV and FX print instead of skipping the US session", () => {
    const report = analyze({
      transactions: [
        trade({
          transactionId: 1,
          ticker: "BCI-ASIA",
          tradeDate: "2026-01-02",
          price: 1000,
          quantity: 10,
          transactionType: "BUY",
          totalAmount: 10000,
          currency: "CLP",
        }),
        trade({
          transactionId: 2,
          ticker: "VOO",
          tradeDate: "2026-01-02",
          price: 100,
          quantity: 1,
          transactionType: "BUY",
          totalAmount: 100,
        }),
      ],
      listings: [listing("BCI-ASIA", "mutual-fund", "CLP"), listing("VOO", "equity-fund")],
      fxRates: [{ currency: "CLP", date: "2026-01-02", usdPerUnit: 0.001 }],
      prices: [
        ...closes("VOO", [
          { date: "2026-01-02", close: 100 },
          { date: "2026-01-05", close: 100 },
        ]),
        ...closes("BCI-ASIA", [{ date: "2026-01-02", close: 1000 }], "CLP"),
      ],
    });
    expect(report.performance.status).toBe("ok");
    if (report.performance.status !== "ok") {
      return;
    }
    expect(report.performance.skippedValuationDates).toBe(0);
    expect(report.performance.series.map((point) => point.date)).toEqual(["2026-01-02", "2026-01-05"]);
    expect(report.performance.portfolioValue).toBeCloseTo(110, 8);
  });

  it("keeps a closed fund out of current holdings, risk, and exposure while leaving its holding period in TWR", () => {
    const prices: PriceBar[] = [];
    for (let day = 2; day <= 10; day += 1) {
      const date = `2026-01-${String(day).padStart(2, "0")}`;
      prices.push(...closes("VOO", [{ date, close: 100 }]));
      prices.push(...closes("BCI-EEUU", [{ date, close: 1000 + day }], "CLP"));
    }
    const report = analyze({
      transactions: [
        trade({
          transactionId: 1,
          ticker: "BCI-EEUU",
          tradeDate: "2026-01-02",
          price: 1000,
          quantity: 10,
          transactionType: "BUY",
          totalAmount: 10000,
          currency: "CLP",
        }),
        trade({
          transactionId: 2,
          ticker: "VOO",
          tradeDate: "2026-01-02",
          price: 100,
          quantity: 1,
          transactionType: "BUY",
          totalAmount: 100,
        }),
        trade({
          transactionId: 3,
          ticker: "BCI-EEUU",
          tradeDate: "2026-01-08",
          price: 1100,
          quantity: 10,
          transactionType: "SELL",
          totalAmount: 11000,
          currency: "CLP",
        }),
        trade({
          transactionId: 4,
          ticker: "BCI-EEUU",
          tradeDate: "2026-01-08",
          price: 0,
          quantity: 0,
          transactionType: "WITHDRAWAL",
          totalAmount: 11000,
          currency: "CLP",
        }),
      ],
      listings: [listing("BCI-EEUU", "mutual-fund", "CLP"), listing("VOO", "equity-fund")],
      fxRates: [
        { currency: "CLP", date: "2026-01-02", usdPerUnit: 0.001 },
        { currency: "CLP", date: "2026-01-08", usdPerUnit: 0.001 },
      ],
      prices,
    });
    expect(report.performance.status).toBe("ok");
    if (report.performance.status !== "ok") {
      return;
    }
    expect(report.performance.series.some((point) => point.date === "2026-01-05")).toBe(true);
    if (report.risk.status === "ok") {
      expect(report.risk.contributions.some((row) => row.ticker === "BCI-EEUU")).toBe(false);
    }
    if (report.exposure.status === "ok") {
      expect(report.exposure.bciSleeve.some((row) => row.id === "asia")).toBe(false);
    }
    const holdings = computeHoldings(
      [
        {
          transaction_id: 1,
          ticker: "BCI-EEUU",
          trade_date: "2026-01-02",
          price: 1000,
          quantity: 10,
          transaction_type: "BUY",
          total_amount: 10000,
          currency: "CLP",
        },
        {
          transaction_id: 2,
          ticker: "BCI-EEUU",
          trade_date: "2026-01-08",
          price: 1100,
          quantity: 10,
          transaction_type: "SELL",
          total_amount: 11000,
          currency: "CLP",
        },
      ],
      null,
      [
        { currency: "CLP", date: "2026-01-02", usdPerUnit: 0.001 },
        { currency: "CLP", date: "2026-01-08", usdPerUnit: 0.001 },
      ],
    );
    expect(holdings.has("BCI-EEUU")).toBe(false);
  });
});

describe("stock ledger compatibility", () => {
  it("keeps inferred buy shortfall when no DEPOSIT rows exist", () => {
    const ledger = buildLedger(
      [
        trade({
          transactionId: 1,
          ticker: "VOO",
          tradeDate: "2026-01-13",
          price: 100,
          quantity: 1,
          transactionType: "BUY",
          totalAmount: 100,
        }),
      ],
      [],
    );
    expect(ledger.externalFlowMethod).toBe("inferred_buy_shortfall");
    expect(ledger.states[0]?.externalFlow).toBeCloseTo(100, 8);
  });

  it("matches stock-only analytics when the BCI ledger is empty", () => {
    const report = analyze({
      transactions: [
        trade({
          transactionId: 1,
          ticker: "VOO",
          tradeDate: "2024-01-05",
          price: 100,
          quantity: 1,
          transactionType: "BUY",
          totalAmount: 100,
        }),
      ],
      prices: closes("VOO", [
        { date: "2024-01-05", close: 100 },
        { date: "2024-01-08", close: 110 },
      ]),
      listings: [listing("VOO", "equity-fund")],
    });
    expect(report.performance.status).toBe("ok");
    if (report.performance.status !== "ok") {
      return;
    }
    expect(report.performance.timeWeightedReturn).toBeCloseTo(0.1, 12);
    expect(report.ledger.externalFlowMethod).toBe("inferred_buy_shortfall");
  });
});

describe("public privacy", () => {
  it("omits amounts, cuotas, and folios from public serializers", () => {
    const report = analyze({
      transactions: [
        trade({
          transactionId: 1,
          ticker: "BCI-ASIA",
          tradeDate: "2026-01-02",
          price: 1234.56,
          quantity: 78.9,
          transactionType: "BUY",
          totalAmount: 97406.784,
          currency: "CLP",
        }),
      ],
      listings: [listing("BCI-ASIA", "mutual-fund", "CLP")],
      fxRates: [{ currency: "CLP", date: "2026-01-02", usdPerUnit: 0.001 }],
      prices: [
        ...closes("VOO", [{ date: "2026-01-02", close: 100 }]),
        ...closes("BCI-ASIA", [{ date: "2026-01-02", close: 1234.56 }], "CLP"),
      ],
    });
    const publicAnalytics = JSON.stringify(toPublicAnalyticsReport(report));
    const publicPortfolio = JSON.stringify(
      toPublicPortfolioResponse(
        {
          totalValue: 97.406784,
          totalReturnPct: 1.23,
          holdingsCount: 1,
          holdings: [
            {
              ticker: "BCI-ASIA",
              shares: 78.9,
              totalCost: 97.406784,
              currentPrice: 1.23456,
              changePercent: 0,
              currentValue: 97.406784,
              stale: false,
            },
          ],
        },
        "2026-01-02T00:00:00.000Z",
      ),
    );
    for (const payload of [publicAnalytics, publicPortfolio]) {
      expect(payload).not.toMatch(/"quantity"/);
      expect(payload).not.toMatch(/"shares"/);
      expect(payload).not.toMatch(/"folio"/);
      expect(payload).not.toMatch(/"cuenta"/);
      expect(payload).not.toMatch(/portfolioValue/);
      expect(payload).not.toMatch(/netInvested/);
      expect(payload).not.toMatch(/counterfactualValue/);
      expect(payload).not.toMatch(/97406/);
      expect(payload).not.toMatch(/78\.9/);
    }
    expect(publicPortfolio).not.toMatch(/totalCost/);
    expect(publicPortfolio).not.toMatch(/currentValue/);
  });
});

describe("CMF workbook parser", () => {
  it("reads synthetic valor cuota rows and stitches renamed series", () => {
    const bytes = new Uint8Array(readFileSync(join(fixtureDirectory, "../fixtures/synthetic-cmf.xls")));
    const rows = parseCmfWorkbook(bytes);
    expect(rows.some((row) => row.run === "8430-1" && row.series === "CLASI" && row.valorCuota === 1000.5)).toBe(true);
    const asia = listingByTicker("BCI-ASIA");
    expect(asia).toBeDefined();
    if (asia === undefined) {
      return;
    }
    const selected = selectCmfSeriesNav(rows, "8514-6", (date) => cmfSeriesForDate(asia, date));
    expect(selected).toEqual([
      { date: "2026-09-23", valorCuota: 1500 },
      { date: "2026-09-24", valorCuota: 1501 },
    ]);
  });
});

describe("BCI exposure sleeve", () => {
  it("puts mutual-fund weight in the sleeve instead of unattributed", () => {
    const result = computeLookThrough(
      [
        {
          ticker: "BCI-ASIA",
          weight: 0.4,
          isin: null,
          assetClass: "mutual-fund",
          name: "BCI Asia",
          bciSleeve: "asia",
        },
        {
          ticker: "VOO",
          weight: 0.6,
          isin: "US9229083632",
          assetClass: "equity-fund",
          name: "Vanguard S&P 500 ETF",
        },
      ],
      [],
    );
    expect(result.bciSleeve).toEqual([{ id: "asia", name: "Asia", weight: 0.4 }]);
    expect(result.unattributedWeight).toBeCloseTo(0.6, 8);
  });
});
