-- FINOMAL Shield Initial Database Schema (PostgreSQL & SQLite compatible)
-- Privacy principle: Never store UPI PINs, OTPs, CVVs, or bank passwords.

CREATE TABLE IF NOT EXISTS risk_history (
    evaluation_id TEXT PRIMARY KEY,
    request_id TEXT NOT NULL UNIQUE,
    upi_id TEXT NOT NULL,
    display_name TEXT,
    amount REAL,
    currency TEXT NOT NULL DEFAULT 'INR',
    category TEXT NOT NULL,
    source TEXT NOT NULL,
    decision TEXT NOT NULL DEFAULT 'pending',
    is_synthetic_demo INTEGER NOT NULL DEFAULT 1,
    headline_en TEXT NOT NULL,
    headline_ta TEXT NOT NULL,
    analyzed_at TEXT NOT NULL,
    result_json TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS privacy_audit_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    event_type TEXT NOT NULL,
    upi_hash TEXT NOT NULL,
    category TEXT NOT NULL,
    source TEXT NOT NULL,
    decision TEXT NOT NULL,
    created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_risk_history_analyzed_at ON risk_history(analyzed_at);
CREATE INDEX IF NOT EXISTS idx_privacy_audit_created_at ON privacy_audit_log(created_at);
