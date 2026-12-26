export interface HoldingFxRate {
  currency: string;
  date: string;
  usdPerUnit: number;
}

function usdPerUnitOnOrBefore(
  fxRates: readonly HoldingFxRate[],
  currency: string,
  date: string,
): number | null {
  if (currency === "USD") {
    return 1;
  }
  let matched: number | null = null;
  let matchedDate = "";
  for (const rate of fxRates) {
    if (rate.currency !== currency || rate.date > date || !(rate.usdPerUnit > 0)) {
      continue;
    }
    if (matched === null || rate.date > matchedDate) {
      matched = rate.usdPerUnit;
      matchedDate = rate.date;
    }
  }
  return matched;
}

function isBciTicker(ticker: string): boolean {
  return ticker.startsWith("BCI-");
}

export interface Transaction {
  transaction_id: number;
  ticker: string;
  trade_date: string;
  price: number | string;
  quantity: number | string;
  transaction_type: string;
  total_amount?: number | string;
  currency?: string;
}

export interface HoldingPosition {
  shares: number;
  totalCost: number;
}

const TRADE_TRANSACTION_TYPES = new Set(["BUY", "SELL", "REINVESTMENT"]);
const SHARE_DUST = 1e-8;

/** Latest fill for each ticker: newest `trade_date`, then highest `transaction_id`. */
export function latestTradePriceByTicker(transactions: Transaction[]): Map<string, number> {
  const latestTradeByTicker = new Map<
    string,
    { tradeDate: string; transactionId: number; price: number }
  >();

  for (const transaction of transactions) {
    if (!TRADE_TRANSACTION_TYPES.has(transaction.transaction_type)) {
      continue;
    }

    const price = parseFloat(String(transaction.price));
    if (!Number.isFinite(price) || price <= 0) {
      continue;
    }

    const currentLatest = latestTradeByTicker.get(transaction.ticker);
    const isLaterTrade =
      currentLatest === undefined ||
      transaction.trade_date > currentLatest.tradeDate ||
      (transaction.trade_date === currentLatest.tradeDate &&
        transaction.transaction_id > currentLatest.transactionId);

    if (isLaterTrade) {
      latestTradeByTicker.set(transaction.ticker, {
        tradeDate: transaction.trade_date,
        transactionId: transaction.transaction_id,
        price,
      });
    }
  }

  const lastTradePriceByTicker = new Map<string, number>();
  for (const [ticker, latestTrade] of latestTradeByTicker) {
    lastTradePriceByTicker.set(ticker, latestTrade.price);
  }
  return lastTradePriceByTicker;
}

export async function fetchTransactions(env: Env): Promise<Transaction[]> {
  const { results } = await env.DB.prepare(`
    SELECT transaction_id, ticker, trade_date, price, quantity, transaction_type, total_amount
    FROM transactions
    ORDER BY trade_date ASC, transaction_id ASC
  `).all<Transaction>();
  return (results ?? []).map((transaction) => ({ ...transaction, currency: "USD" }));
}

export async function fetchBciTransactions(env: Env): Promise<Transaction[]> {
  try {
    const { results } = await env.DB.prepare(`
      SELECT transaction_id, ticker, trade_date, price, quantity, transaction_type, total_amount, currency
      FROM bci_transactions
      ORDER BY trade_date ASC, transaction_id ASC
    `).all<Transaction>();
    return results ?? [];
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (/no such table/i.test(message)) {
      return [];
    }
    throw error;
  }
}

export async function fetchCombinedTransactions(env: Env): Promise<Transaction[]> {
  const [stockTransactions, bciTransactions] = await Promise.all([
    fetchTransactions(env),
    fetchBciTransactions(env),
  ]);
  return [...stockTransactions, ...bciTransactions].sort((left, right) => {
    if (left.trade_date === right.trade_date) {
      return left.transaction_id - right.transaction_id;
    }
    return left.trade_date.localeCompare(right.trade_date);
  });
}

function costInUsd(
  transaction: Transaction,
  quantity: number,
  price: number,
  fxRates: readonly HoldingFxRate[],
): number {
  const currency = transaction.currency ?? (isBciTicker(transaction.ticker) ? "CLP" : "USD");
  const nativeAmount = transaction.total_amount !== undefined
    ? parseFloat(String(transaction.total_amount))
    : price * quantity;
  if (currency === "USD") {
    return nativeAmount;
  }
  const usdPerUnit = usdPerUnitOnOrBefore(fxRates, currency, transaction.trade_date);
  if (usdPerUnit === null) {
    return nativeAmount;
  }
  return nativeAmount * usdPerUnit;
}

export function computeHoldings(
  transactions: Transaction[],
  asOfDate: string | null = null,
  fxRates: readonly HoldingFxRate[] = [],
): Map<string, HoldingPosition> {
  const holdings = new Map<string, HoldingPosition>();

  for (const transaction of transactions) {
    if (asOfDate && transaction.trade_date > asOfDate) {
      continue;
    }

    const quantity = parseFloat(String(transaction.quantity));
    const price = parseFloat(String(transaction.price));
    const position = holdings.get(transaction.ticker) || { shares: 0, totalCost: 0 };

    if (transaction.transaction_type === "BUY" || transaction.transaction_type === "REINVESTMENT") {
      position.shares += quantity;
      position.totalCost += costInUsd(transaction, quantity, price, fxRates);
    } else if (transaction.transaction_type === "SELL" && position.shares > 0) {
      const averageCost = position.totalCost / position.shares;
      position.shares -= quantity;
      position.totalCost -= averageCost * quantity;
    }

    if (position.shares > SHARE_DUST) {
      holdings.set(transaction.ticker, position);
    } else {
      holdings.delete(transaction.ticker);
    }
  }

  return holdings;
}
