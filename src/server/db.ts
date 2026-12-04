import crypto from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import type {
  CheckSource,
  HistoryRecord,
  RiskCategory,
  RiskEvaluationResult,
  UserDecision,
} from '../shared/types';

export class FinomalDatabase {
  private readonly db: DatabaseSync;
  private readonly logSalt: string;

  constructor(dbPath = process.env.FINOMAL_DB_PATH || './finomal_shield.db') {
    this.db = new DatabaseSync(dbPath);
    this.logSalt = process.env.FINOMAL_LOG_SALT || crypto.randomBytes(16).toString('hex');
    this.initSchema();
  }

  private initSchema(): void {
    this.db.exec(`
      PRAGMA journal_mode = WAL;
      PRAGMA foreign_keys = ON;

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

      CREATE INDEX IF NOT EXISTS idx_history_analyzed_at ON risk_history(analyzed_at DESC);
      CREATE INDEX IF NOT EXISTS idx_audit_created_at ON privacy_audit_log(created_at DESC);
    `);
  }

  private hashIdentifier(upiId: string): string {
    return crypto
      .createHash('sha256')
      .update(`${this.logSalt}:${upiId.trim().toLowerCase()}`)
      .digest('hex')
      .slice(0, 24);
  }

  findByRequestId(requestId: string): RiskEvaluationResult | null {
    const stmt = this.db.prepare(
      'SELECT result_json FROM risk_history WHERE request_id = ? LIMIT 1'
    );
    const row = stmt.get(requestId) as { result_json?: string } | undefined;
    if (!row?.result_json) return null;
    try {
      return JSON.parse(row.result_json) as RiskEvaluationResult;
    } catch {
      return null;
    }
  }

  saveEvaluation(result: RiskEvaluationResult, source: CheckSource): void {
    const insertHistory = this.db.prepare(`
      INSERT OR IGNORE INTO risk_history (
        evaluation_id, request_id, upi_id, display_name, amount, currency,
        category, source, decision, is_synthetic_demo, headline_en, headline_ta,
        analyzed_at, result_json
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?, ?, ?, ?)
    `);

    insertHistory.run(
      result.evaluationId,
      result.requestId,
      result.upiId,
      result.displayName,
      result.amount,
      result.currency,
      result.category,
      source,
      result.isSyntheticDemo ? 1 : 0,
      result.headlineEn,
      result.headlineTa,
      result.analyzedAt,
      JSON.stringify(result)
    );

    const insertAudit = this.db.prepare(`
      INSERT INTO privacy_audit_log (event_type, upi_hash, category, source, decision, created_at)
      VALUES ('RISK_EVALUATED', ?, ?, ?, 'pending', ?)
    `);
    insertAudit.run(
      this.hashIdentifier(result.upiId),
      result.category,
      source,
      result.analyzedAt
    );

    this.pruneExpiredRecords(30);
  }

  updateDecision(evaluationId: string, decision: UserDecision): boolean {
    const row = this.db
      .prepare('SELECT upi_id, category, source FROM risk_history WHERE evaluation_id = ? LIMIT 1')
      .get(evaluationId) as { upi_id: string; category: string; source: string } | undefined;

    if (!row) return false;

    const changes = this.db
      .prepare('UPDATE risk_history SET decision = ? WHERE evaluation_id = ?')
      .run(decision, evaluationId);

    this.db
      .prepare(
        `INSERT INTO privacy_audit_log (event_type, upi_hash, category, source, decision, created_at)
         VALUES ('USER_DECISION', ?, ?, ?, ?, ?)`
      )
      .run(
        this.hashIdentifier(row.upi_id),
        row.category,
        row.source,
        decision,
        new Date().toISOString()
      );

    return Number(changes.changes) > 0;
  }

  listHistory(limit = 30): HistoryRecord[] {
    const safeLimit = Math.max(1, Math.min(100, Math.floor(limit)));
    const rows = this.db
      .prepare(
        `SELECT evaluation_id, upi_id, display_name, amount, currency, category,
                source, decision, is_synthetic_demo, headline_en, headline_ta, analyzed_at
         FROM risk_history
         ORDER BY analyzed_at DESC
         LIMIT ?`
      )
      .all(safeLimit) as Array<{
      evaluation_id: string;
      upi_id: string;
      display_name: string | null;
      amount: number | null;
      currency: string;
      category: RiskCategory;
      source: CheckSource;
      decision: UserDecision;
      is_synthetic_demo: number;
      headline_en: string;
      headline_ta: string;
      analyzed_at: string;
    }>;

    return rows.map((r) => ({
      evaluationId: r.evaluation_id,
      upiId: r.upi_id,
      displayName: r.display_name,
      amount: r.amount,
      currency: r.currency,
      category: r.category,
      source: r.source,
      decision: r.decision,
      isSyntheticDemo: r.is_synthetic_demo === 1,
      headlineEn: r.headline_en,
      headlineTa: r.headline_ta,
      analyzedAt: r.analyzed_at,
    }));
  }

  clearHistory(): number {
    const res = this.db.prepare('DELETE FROM risk_history').run();
    this.db
      .prepare(
        `INSERT INTO privacy_audit_log (event_type, upi_hash, category, source, decision, created_at)
         VALUES ('HISTORY_CLEARED', 'user_action', 'NONE', 'privacy_control', 'cleared', ?)`
      )
      .run(new Date().toISOString());
    return Number(res.changes);
  }

  pruneExpiredRecords(retentionDays = 30): void {
    const cutoff = new Date(Date.now() - retentionDays * 86400_000).toISOString();
    this.db.prepare('DELETE FROM risk_history WHERE analyzed_at < ?').run(cutoff);
    this.db.prepare('DELETE FROM privacy_audit_log WHERE created_at < ?').run(cutoff);
  }

  close(): void {
    this.db.close();
  }
}
