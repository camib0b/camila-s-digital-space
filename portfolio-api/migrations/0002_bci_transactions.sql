-- Private BCI mutual-fund ledger. Stock-ledger reloads must never touch this table.
-- Amounts, cuota counts, and folios stay in D1 and are stripped from public JSON.

CREATE TABLE IF NOT EXISTS bci_transactions (
  transaction_id INTEGER PRIMARY KEY,
  ticker TEXT NOT NULL,
  trade_date TEXT NOT NULL,
  transaction_type TEXT NOT NULL CHECK (transaction_type IN ('BUY', 'SELL', 'REINVESTMENT', 'WITHDRAWAL')),
  quantity REAL NOT NULL,
  price REAL NOT NULL,
  total_amount REAL NOT NULL,
  currency TEXT NOT NULL CHECK (currency IN ('CLP', 'USD')),
  cuenta TEXT,
  folio TEXT,
  concepto TEXT,
  statement_id TEXT
);

CREATE INDEX IF NOT EXISTS idx_bci_transactions_trade_date ON bci_transactions(trade_date);
