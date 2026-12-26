import type { TranslationKey } from "@/i18n/types";

/**
 * Direct instruments on /capital.
 * There is no thesis field. Camila asked for the thesis to be removed entirely.
 * Every role below is approved (roleApproved = true).
 */
export type HoldingRole = "core" | "conviction" | "diversification" | "diversified-conviction";

export type InstrumentKind = "stock" | "equity-fund" | "bond-fund" | "mutual-fund";

export interface DirectInstrument {
  ticker: string;
  name: string;
  isin: string;
  exchange: string;
  issuer: string;
  kind: InstrumentKind;
  role: HoldingRole;
  roleApproved: true;
  /** Official index an ETF tracks. Stocks omit this. */
  tracks?: string;
  sectorKey?: TranslationKey;
  /** Public CMF RUN for Chilean mutual funds. */
  run?: string;
}

/** Portfolio weight in the Details panel is a percent. Dollar amounts stay hidden. */
export const showHoldingWeightInDetails = true;

export const ROLE_LABEL_KEY: Record<HoldingRole, TranslationKey> = {
  core: "portfolio.role.core",
  conviction: "portfolio.role.conviction",
  diversification: "portfolio.role.diversification",
  "diversified-conviction": "portfolio.role.diversifiedConviction",
};

export const KIND_LABEL_KEY: Record<InstrumentKind, TranslationKey> = {
  stock: "portfolio.ticker.kind.stock",
  "equity-fund": "portfolio.ticker.kind.equityFund",
  "bond-fund": "portfolio.ticker.kind.bondFund",
  "mutual-fund": "portfolio.ticker.kind.mutualFund",
};

export const DIRECT_INSTRUMENTS: readonly DirectInstrument[] = [
  {
    ticker: "VOO",
    name: "Vanguard S&P 500 ETF",
    isin: "US9229083632",
    exchange: "NYSE Arca",
    issuer: "Vanguard",
    kind: "equity-fund",
    role: "core",
    roleApproved: true,
    tracks: "S&P 500 Index",
  },
  {
    ticker: "VXUS",
    name: "Vanguard Total International Stock ETF",
    isin: "US9219097683",
    exchange: "NASDAQ",
    issuer: "Vanguard",
    kind: "equity-fund",
    role: "diversification",
    roleApproved: true,
    tracks: "FTSE Global All Cap ex US Index",
  },
  {
    ticker: "BND",
    name: "Vanguard Total Bond Market ETF",
    isin: "US9219378356",
    exchange: "NASDAQ",
    issuer: "Vanguard",
    kind: "bond-fund",
    role: "diversification",
    roleApproved: true,
    tracks: "Bloomberg U.S. Aggregate Float Adjusted Index",
  },
  {
    ticker: "NET",
    name: "Cloudflare, Inc.",
    isin: "US18915M1071",
    exchange: "NYSE",
    issuer: "Cloudflare, Inc.",
    kind: "stock",
    role: "conviction",
    roleApproved: true,
  },
  {
    ticker: "TSLA",
    name: "Tesla, Inc.",
    isin: "US88160R1014",
    exchange: "NASDAQ",
    issuer: "Tesla, Inc.",
    kind: "stock",
    role: "conviction",
    roleApproved: true,
  },
  {
    ticker: "SHOP",
    name: "Shopify Inc.",
    isin: "CA82509L1076",
    exchange: "Nasdaq Global Select Market",
    issuer: "Shopify Inc.",
    kind: "stock",
    role: "conviction",
    roleApproved: true,
  },
  {
    ticker: "ROBO",
    name: "ROBO Global Robotics and Automation Index ETF",
    isin: "US3015057074",
    exchange: "NYSE Arca",
    issuer: "Exchange Traded Concepts Trust",
    kind: "equity-fund",
    role: "diversified-conviction",
    roleApproved: true,
    tracks: "ROBO Global Robotics and Automation Index",
  },
  {
    ticker: "BCI-ACC-CL",
    name: "BCI Acciones Chilenas",
    isin: "",
    exchange: "CMF",
    issuer: "BCI Asset Management",
    kind: "mutual-fund",
    role: "diversification",
    roleApproved: true,
    run: "8430-1",
  },
  {
    ticker: "BCI-EMERG",
    name: "BCI Emergente Global",
    isin: "",
    exchange: "CMF",
    issuer: "BCI Asset Management",
    kind: "mutual-fund",
    role: "diversification",
    roleApproved: true,
    run: "8625-8",
  },
  {
    ticker: "BCI-CDA",
    name: "BCI Cartera Dinámica Activa",
    isin: "",
    exchange: "CMF",
    issuer: "BCI Asset Management",
    kind: "mutual-fund",
    role: "diversification",
    roleApproved: true,
    run: "8640-1",
  },
  {
    ticker: "BCI-EEUU",
    name: "BCI Estados Unidos",
    isin: "",
    exchange: "CMF",
    issuer: "BCI Asset Management",
    kind: "mutual-fund",
    role: "diversification",
    roleApproved: true,
    run: "8712-2",
  },
  {
    ticker: "BCI-TITAN",
    name: "BCI Global Titan",
    isin: "",
    exchange: "CMF",
    issuer: "BCI Asset Management",
    kind: "mutual-fund",
    role: "diversification",
    roleApproved: true,
    run: "8710-6",
  },
  {
    ticker: "BCI-ASIA",
    name: "BCI Asia",
    isin: "",
    exchange: "CMF",
    issuer: "BCI Asset Management",
    kind: "mutual-fund",
    role: "diversification",
    roleApproved: true,
    run: "8514-6",
  },
  {
    ticker: "BCI-EUROPA",
    name: "BCI Europa",
    isin: "",
    exchange: "CMF",
    issuer: "BCI Asset Management",
    kind: "mutual-fund",
    role: "diversification",
    roleApproved: true,
    run: "8513-8",
  },
  {
    ticker: "BCI-CDCHILE",
    name: "BCI Cartera Dinámica Chile",
    isin: "",
    exchange: "CMF",
    issuer: "BCI Asset Management",
    kind: "mutual-fund",
    role: "diversification",
    roleApproved: true,
    run: "9511-7",
  },
];

const FORMER_NAMES: Record<string, string> = {
  ASML: "ASML Holding N.V.",
  SOXX: "iShares Semiconductor ETF",
  ILF: "iShares Latin America 40 ETF",
};

const instrumentsByTicker = new Map(DIRECT_INSTRUMENTS.map((instrument) => [instrument.ticker, instrument]));
const instrumentsByIsin = new Map(
  DIRECT_INSTRUMENTS.filter((instrument) => instrument.isin.length > 0).map((instrument) => [instrument.isin, instrument]),
);

/** Direct-holding ISINs resolve to the listed ticker so details can still open. */
export const ISIN_TO_TICKER: Readonly<Record<string, string>> = Object.fromEntries(
  DIRECT_INSTRUMENTS.filter((instrument) => instrument.isin.length > 0).map((instrument) => [instrument.isin, instrument.ticker]),
);

const CORPORATE_SUFFIX = "(?:Inc|Corp|Ltd|LLC|PLC|Co|AG|NV|SA|SE|LP|N\\.V\\.|S\\.A\\.)";

export function instrumentByTicker(ticker: string): DirectInstrument | undefined {
  return instrumentsByTicker.get(ticker.toUpperCase());
}

export function instrumentByIsin(isin: string): DirectInstrument | undefined {
  return instrumentsByIsin.get(isin);
}

export function tickerForIsin(isin: string): string | undefined {
  return ISIN_TO_TICKER[isin];
}

/**
 * Filing-style company names for /capital Exposure.
 * Direct catalog names drop the comma and trailing period so they match
 * N-PORT look-through names such as "Apple Inc" and "NVIDIA Corp".
 */
export function normalizeCompanyDisplayName(name: string): string {
  const trimmed = name.trim().replace(/\s+/g, " ");
  if (trimmed.length === 0) {
    return "";
  }
  return trimmed
    .replace(new RegExp(`,\\s+(?=${CORPORATE_SUFFIX}\\b)`, "gi"), " ")
    .replace(new RegExp(`\\b(${CORPORATE_SUFFIX})\\.$`, "i"), "$1");
}

export function companyDisplayName(isin: string, name: string): string {
  const catalogName = instrumentByIsin(isin)?.name;
  const sourceName = catalogName !== undefined && catalogName.length > 0 ? catalogName : name;
  const normalized = normalizeCompanyDisplayName(sourceName);
  return normalized.length > 0 ? normalized : isin;
}

export function fundNameForTicker(ticker: string): string | undefined {
  return instrumentByTicker(ticker)?.name ?? FORMER_NAMES[ticker.toUpperCase()];
}

export function isMutualFundTicker(ticker: string): boolean {
  return instrumentByTicker(ticker)?.kind === "mutual-fund";
}
