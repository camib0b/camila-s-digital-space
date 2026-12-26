import type { InstrumentListing } from "./compute";

/**
 * US-listed instruments in the ledger, plus VOO as the benchmark.
 * ROBO stays the NYSE Arca ETF (ISIN US3015057074). Camila described the
 * L&G UCITS line, but the fills do not match it. See the ROBO identificationNote.
 * The price symbol remains the US ticker. Do not point Finnhub or Yahoo at LSE:ROBO.
 */
export const INSTRUMENT_LISTINGS: readonly InstrumentListing[] = [
  {
    ticker: "VOO",
    name: "Vanguard S&P 500 ETF",
    exchange: "NYSE Arca",
    currency: "USD",
    distributionPolicy: "distributing",
    isin: "US9229083632",
    kind: "equity-fund",
    identificationNote: "US-listed Vanguard S&P 500 ETF. Yahoo and Finnhub symbol VOO.",
  },
  {
    ticker: "VXUS",
    name: "Vanguard Total International Stock ETF",
    exchange: "NASDAQ",
    currency: "USD",
    distributionPolicy: "distributing",
    isin: "US9219097683",
    kind: "equity-fund",
    identificationNote: "US-listed Vanguard Total International Stock ETF. Yahoo and Finnhub symbol VXUS.",
  },
  {
    ticker: "BND",
    name: "Vanguard Total Bond Market ETF",
    exchange: "NASDAQ",
    currency: "USD",
    distributionPolicy: "distributing",
    isin: "US9219378356",
    kind: "bond-fund",
    identificationNote: "US-listed Vanguard Total Bond Market ETF. Treated as a bond sleeve, not looked through to issuers.",
  },
  {
    ticker: "NET",
    name: "Cloudflare, Inc.",
    exchange: "NYSE",
    currency: "USD",
    distributionPolicy: "none",
    isin: "US18915M1071",
    kind: "stock",
    identificationNote: "NYSE common stock. ISIN US18915M1071.",
  },
  {
    ticker: "TSLA",
    name: "Tesla, Inc.",
    exchange: "NASDAQ",
    currency: "USD",
    distributionPolicy: "none",
    isin: "US88160R1014",
    kind: "stock",
    identificationNote: "NASDAQ common stock. ISIN US88160R1014.",
  },
  {
    ticker: "SHOP",
    name: "Shopify Inc.",
    exchange: "Nasdaq Global Select Market",
    currency: "USD",
    distributionPolicy: "none",
    isin: "CA82509L1076",
    kind: "stock",
    identificationNote:
      "Nasdaq Global Select Market listing of Shopify Class A shares since 31 Mar 2025 (SEC filings through 2026). The Nasdaq and TSX lines share ISIN CA82509L1076, which is how VXUS holdings are matched.",
  },
  {
    ticker: "ROBO",
    name: "ROBO Global Robotics and Automation Index ETF",
    exchange: "NYSE Arca",
    currency: "USD",
    distributionPolicy: "distributing",
    isin: "US3015057074",
    kind: "equity-fund",
    identificationNote:
      "NYSE Arca ROBO Global Robotics and Automation Index ETF (ISIN US3015057074, distributing, issuer Exchange Traded Concepts Trust). Ledger buys on 2026-09-25 at 80.57, 80.73, and 80.90 sit inside that day's US range (low 80.43, close 81.06). A fill near 81.92 on 2026-10-07 sits inside that day's US range (81.28–82.24). The L&G UCITS USD line (LSE: ROBO, ISIN IE00BMW3QX54) traded near 30–36 USD from May through 7 Oct 2026, so it is not this position. Finnhub and Yahoo keep symbol ROBO, which is this US listing.",
  },
  {
    ticker: "ILF",
    name: "iShares Latin America 40 ETF",
    exchange: "NYSE Arca",
    currency: "USD",
    distributionPolicy: "distributing",
    isin: "US4642873909",
    kind: "equity-fund",
    identificationNote: "Former holding. US-listed iShares Latin America 40 ETF, needed to value history before it was sold.",
  },
  {
    ticker: "ASML",
    name: "ASML Holding N.V. ADR",
    exchange: "NASDAQ",
    currency: "USD",
    distributionPolicy: "distributing",
    isin: "USN070592100",
    kind: "stock",
    identificationNote: "NASDAQ ADR. Ledger prices near 1,600–1,900 USD match this listing, not the Amsterdam line in euros.",
  },
  {
    ticker: "SOXX",
    name: "iShares Semiconductor ETF",
    exchange: "NASDAQ",
    currency: "USD",
    distributionPolicy: "distributing",
    isin: "US4642875235",
    kind: "equity-fund",
    identificationNote: "Former holding. US-listed iShares Semiconductor ETF, needed to value history before it was sold.",
  },
  {
    ticker: "BCI-ACC-CL",
    name: "BCI Acciones Chilenas",
    exchange: "CMF",
    currency: "CLP",
    distributionPolicy: "distributing",
    isin: null,
    kind: "mutual-fund",
    cmfRun: "8430-1",
    cmfFundId: "8430",
    cmfSeriesDefault: "CLASI",
    bciSleeve: "acciones-chilenas",
    identificationNote:
      "BCI Asset Management Acciones Chilenas. CMF RUN 8430-1. Serie CLASI. Dividends are paid as reinvested cuotas.",
  },
  {
    ticker: "BCI-EMERG",
    name: "BCI Emergente Global",
    exchange: "CMF",
    currency: "CLP",
    distributionPolicy: "accumulating",
    isin: null,
    kind: "mutual-fund",
    cmfRun: "8625-8",
    cmfFundId: "8625",
    cmfSeriesDefault: "CLASI",
    cmfSeriesRename: { date: "2026-09-24", series: "INVERSIONI" },
    bciSleeve: "emergente-global",
    identificationNote:
      "BCI Asset Management Emergente Global. CMF RUN 8625-8. Serie CLASI through 2026-09-23, then INVERSIONI from 2026-09-24.",
  },
  {
    ticker: "BCI-CDA",
    name: "BCI Cartera Dinámica Activa",
    exchange: "CMF",
    currency: "CLP",
    distributionPolicy: "accumulating",
    isin: null,
    kind: "mutual-fund",
    cmfRun: "8640-1",
    cmfFundId: "8640",
    cmfSeriesDefault: "CLASI",
    bciSleeve: "cartera-dinamica-activa",
    identificationNote:
      "BCI Asset Management Cartera Dinámica Activa. CMF RUN 8640-1. Serie CLASI. Cuenta 0 and cuenta 600 share this ticker.",
  },
  {
    ticker: "BCI-EEUU",
    name: "BCI Estados Unidos",
    exchange: "CMF",
    currency: "CLP",
    distributionPolicy: "accumulating",
    isin: null,
    kind: "mutual-fund",
    cmfRun: "8712-2",
    cmfFundId: "8712",
    cmfSeriesDefault: "CLASI",
    cmfSeriesRename: { date: "2026-07-08", series: "INVERSIONI" },
    bciSleeve: "estados-unidos",
    identificationNote:
      "BCI Asset Management Estados Unidos. CMF RUN 8712-2. Serie CLASI through 2026-07-07, then INVERSIONI from 2026-07-08. Same RUN; the two labels are one series.",
  },
  {
    ticker: "BCI-TITAN",
    name: "BCI Global Titan",
    exchange: "CMF",
    currency: "CLP",
    distributionPolicy: "accumulating",
    isin: null,
    kind: "mutual-fund",
    cmfRun: "8710-6",
    cmfFundId: "8710",
    cmfSeriesDefault: "CLASI",
    cmfSeriesRename: { date: "2026-09-24", series: "INVERSIONI" },
    bciSleeve: "global-titan",
    identificationNote:
      "BCI Asset Management Global Titan. CMF RUN 8710-6. Serie CLASI through 2026-09-23, then INVERSIONI from 2026-09-24.",
  },
  {
    ticker: "BCI-ASIA",
    name: "BCI Asia",
    exchange: "CMF",
    currency: "CLP",
    distributionPolicy: "accumulating",
    isin: null,
    kind: "mutual-fund",
    cmfRun: "8514-6",
    cmfFundId: "8514",
    cmfSeriesDefault: "CLASI",
    cmfSeriesRename: { date: "2026-09-24", series: "INVERSIONI" },
    bciSleeve: "asia",
    identificationNote:
      "BCI Asset Management Asia. CMF RUN 8514-6. Serie CLASI through 2026-09-23, then INVERSIONI from 2026-09-24.",
  },
  {
    ticker: "BCI-EUROPA",
    name: "BCI Europa",
    exchange: "CMF",
    currency: "CLP",
    distributionPolicy: "accumulating",
    isin: null,
    kind: "mutual-fund",
    cmfRun: "8513-8",
    cmfFundId: "8513",
    cmfSeriesDefault: "CLASI",
    cmfSeriesRename: { date: "2026-09-24", series: "INVERSIONI" },
    bciSleeve: "europa",
    identificationNote:
      "BCI Asset Management Europa. CMF RUN 8513-8. Serie CLASI through 2026-09-23, then INVERSIONI from 2026-09-24.",
  },
  {
    ticker: "BCI-CDCHILE",
    name: "BCI Cartera Dinámica Chile",
    exchange: "CMF",
    currency: "CLP",
    distributionPolicy: "accumulating",
    isin: null,
    kind: "mutual-fund",
    cmfRun: "9511-7",
    cmfFundId: "9511",
    cmfSeriesDefault: "CLASI",
    bciSleeve: "cartera-dinamica-chile",
    identificationNote: "BCI Asset Management Cartera Dinámica Chile. CMF RUN 9511-7. Serie CLASI.",
  },
];

export const BCI_ADMIN_RUT = "96530900";
export const BCI_HISTORY_START = "2025-01-01";
export const BCI_TRANSACTION_ID_OFFSET = 1_000_000;

export function listingByTicker(ticker: string): InstrumentListing | undefined {
  return INSTRUMENT_LISTINGS.find((listing) => listing.ticker === ticker);
}

export function isBciTicker(ticker: string): boolean {
  return listingByTicker(ticker)?.kind === "mutual-fund";
}

export function bciListings(): InstrumentListing[] {
  return INSTRUMENT_LISTINGS.filter((listing) => listing.kind === "mutual-fund");
}

export function cmfSeriesForDate(listing: InstrumentListing, date: string): string {
  if (listing.cmfSeriesRename !== undefined && date >= listing.cmfSeriesRename.date) {
    return listing.cmfSeriesRename.series;
  }
  return listing.cmfSeriesDefault ?? "CLASI";
}

export function yahooSymbolForTicker(ticker: string): string | null {
  const listing = listingByTicker(ticker);
  if (listing === undefined || listing.kind === "mutual-fund") {
    return null;
  }
  return listing.ticker;
}
