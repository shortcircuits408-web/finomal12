import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import type {
  AuditLogRecord,
  BankRole,
  BankUserRecord,
  BeneficiaryIntelRecord,
  CheckSource,
  DailyTrendPoint,
  FraudReportRecord,
  FraudReportStatus,
  FraudReportType,
  HistoryRecord,
  InvestigationCaseRecord,
  InvestigationNoteRecord,
  InvestigationStatus,
  MonitoringEventRecord,
  MonitoringTriageStatus,
  RiskCategory,
  RiskEvaluationResult,
  RiskReason,
  RiskTier,
  UserDecision,
} from '../shared/types';
import { SYNTHETIC_DEMO_REGISTRY } from './syntheticDataset';

export class FinomalDatabase {
  private readonly db: DatabaseSync;
  private readonly logSalt: string;

  constructor(dbPath = process.env.FINOMAL_DB_PATH || './finomal_shield.db') {
    if (dbPath !== ':memory:') {
      fs.mkdirSync(path.dirname(path.resolve(dbPath)), { recursive: true });
    }
    this.db = new DatabaseSync(dbPath);
    this.logSalt = process.env.FINOMAL_LOG_SALT || crypto.randomBytes(16).toString('hex');
    this.initSchema();
    this.seedInitialEcosystemData();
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
        risk_score INTEGER NOT NULL DEFAULT 0,
        risk_tier TEXT NOT NULL DEFAULT 'LOW',
        owner_uid TEXT,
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

      CREATE TABLE IF NOT EXISTS beneficiary_intel (
        beneficiary_key TEXT PRIMARY KEY,
        upi_id TEXT NOT NULL UNIQUE,
        label TEXT NOT NULL,
        risk_tier TEXT NOT NULL,
        risk_score INTEGER NOT NULL,
        report_count INTEGER NOT NULL DEFAULT 0,
        verified_merchant INTEGER NOT NULL DEFAULT 0,
        cluster_id TEXT,
        tags_json TEXT NOT NULL DEFAULT '[]',
        summary TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS shared_monitoring_events (
        event_id TEXT PRIMARY KEY,
        source_uid TEXT NOT NULL,
        channel TEXT NOT NULL,
        consent_granted INTEGER NOT NULL DEFAULT 0,
        sender_account_ref TEXT NOT NULL,
        beneficiary_upi_id TEXT NOT NULL,
        amount REAL NOT NULL,
        currency TEXT NOT NULL DEFAULT 'INR',
        risk_score INTEGER NOT NULL,
        risk_tier TEXT NOT NULL,
        category TEXT NOT NULL,
        rule_score INTEGER NOT NULL DEFAULT 0,
        beneficiary_score INTEGER NOT NULL DEFAULT 0,
        behavioural_score INTEGER NOT NULL DEFAULT 0,
        network_score INTEGER NOT NULL DEFAULT 0,
        top_reason TEXT NOT NULL,
        reasons_json TEXT NOT NULL DEFAULT '[]',
        triage_status TEXT NOT NULL DEFAULT 'new',
        analyzed_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS fraud_reports (
        report_id TEXT PRIMARY KEY,
        reporter_uid TEXT NOT NULL,
        reporter_email TEXT NOT NULL,
        suspect_upi_id TEXT NOT NULL,
        fraud_type TEXT NOT NULL,
        description TEXT NOT NULL,
        amount_lost REAL,
        status TEXT NOT NULL DEFAULT 'submitted',
        assigned_to_uid TEXT,
        resolution_summary TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS investigation_cases (
        case_id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        target_upi_id TEXT NOT NULL,
        severity TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'open',
        created_by_uid TEXT NOT NULL,
        assigned_to_uid TEXT,
        assigned_to_email TEXT,
        linked_event_id TEXT,
        linked_report_id TEXT,
        findings_summary TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS investigation_notes (
        note_id TEXT PRIMARY KEY,
        case_id TEXT NOT NULL,
        author_uid TEXT NOT NULL,
        author_email TEXT NOT NULL,
        content TEXT NOT NULL,
        created_at TEXT NOT NULL,
        FOREIGN KEY (case_id) REFERENCES investigation_cases(case_id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS bank_roles (
        uid TEXT PRIMARY KEY,
        email TEXT NOT NULL UNIQUE,
        display_name TEXT NOT NULL,
        role TEXT NOT NULL,
        department TEXT NOT NULL,
        active INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS ecosystem_audit_log (
        log_id TEXT PRIMARY KEY,
        actor_uid TEXT NOT NULL,
        actor_role TEXT NOT NULL,
        action TEXT NOT NULL,
        target_type TEXT NOT NULL,
        target_id TEXT NOT NULL,
        summary TEXT NOT NULL,
        created_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_history_analyzed_at ON risk_history(analyzed_at DESC);
      CREATE INDEX IF NOT EXISTS idx_audit_created_at ON privacy_audit_log(created_at DESC);
      CREATE INDEX IF NOT EXISTS idx_monitoring_analyzed_at ON shared_monitoring_events(analyzed_at DESC);
      CREATE INDEX IF NOT EXISTS idx_reports_created_at ON fraud_reports(created_at DESC);
      CREATE INDEX IF NOT EXISTS idx_cases_updated_at ON investigation_cases(updated_at DESC);
      CREATE INDEX IF NOT EXISTS idx_eco_audit_created_at ON ecosystem_audit_log(created_at DESC);
    `);

    // Ensure backward compatibility with existing risk_history DB files
    const cols = this.db.prepare('PRAGMA table_info(risk_history)').all() as Array<{ name: string }>;
    const colNames = new Set(cols.map((c) => c.name));
    if (!colNames.has('risk_score')) {
      this.db.exec("ALTER TABLE risk_history ADD COLUMN risk_score INTEGER NOT NULL DEFAULT 0");
    }
    if (!colNames.has('risk_tier')) {
      this.db.exec("ALTER TABLE risk_history ADD COLUMN risk_tier TEXT NOT NULL DEFAULT 'LOW'");
    }
    if (!colNames.has('owner_uid')) {
      this.db.exec('ALTER TABLE risk_history ADD COLUMN owner_uid TEXT');
    }
  }

  private seedInitialEcosystemData(): void {
    const existingIntel = this.db
      .prepare('SELECT COUNT(*) as cnt FROM beneficiary_intel')
      .get() as { cnt: number };

    if (existingIntel.cnt === 0) {
      const now = new Date().toISOString();
      const insertIntel = this.db.prepare(`
        INSERT OR IGNORE INTO beneficiary_intel (
          beneficiary_key, upi_id, label, risk_tier, risk_score, report_count,
          verified_merchant, cluster_id, tags_json, summary, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);

      for (const entry of SYNTHETIC_DEMO_REGISTRY) {
        const key = entry.upiId.toLowerCase().replace(/[^a-z0-9]/g, '_');
        insertIntel.run(
          key,
          entry.upiId.toLowerCase(),
          entry.registeredEntityLabel,
          entry.riskTier,
          entry.baseRiskScore,
          entry.syntheticReportCount,
          entry.isVerifiedDemoMerchant ? 1 : 0,
          entry.clusterId ?? null,
          JSON.stringify(entry.tags),
          entry.summaryEn,
          now
        );
      }
    }

    const existingEvents = this.db
      .prepare('SELECT COUNT(*) as cnt FROM shared_monitoring_events')
      .get() as { cnt: number };

    if (existingEvents.cnt === 0) {
      const nowMs = Date.now();
      const seedEvents: Array<{
        eventId: string;
        senderAccountRef: string;
        beneficiaryUpiId: string;
        amount: number;
        riskScore: number;
        riskTier: RiskTier;
        category: RiskCategory;
        ruleScore: number;
        beneficiaryScore: number;
        behaviouralScore: number;
        networkScore: number;
        topReason: string;
        triageStatus: MonitoringTriageStatus;
        hoursAgo: number;
      }> = [
        {
          eventId: 'evt_seed_001',
          senderAccountRef: 'acct-sim-4091',
          beneficiaryUpiId: 'kyc.verify.urgent99@paytm',
          amount: 4999,
          riskScore: 89,
          riskTier: 'CRITICAL',
          category: 'HIGH_RISK',
          ruleScore: 32,
          beneficiaryScore: 28,
          behaviouralScore: 14,
          networkScore: 15,
          topReason: '28 simulated KYC scam reports + direct mule cashout cluster link.',
          triageStatus: 'escalated',
          hoursAgo: 2,
        },
        {
          eventId: 'evt_seed_002',
          senderAccountRef: 'acct-sim-4091',
          beneficiaryUpiId: 'mule.relay.01@ybl',
          amount: 34500,
          riskScore: 76,
          riskTier: 'CRITICAL',
          category: 'HIGH_RISK',
          ruleScore: 18,
          beneficiaryScore: 25,
          behaviouralScore: 18,
          networkScore: 15,
          topReason: 'Connected 1-hop to shell.cashout.88@ibl mule aggregator with high value.',
          triageStatus: 'monitoring',
          hoursAgo: 5,
        },
        {
          eventId: 'evt_seed_003',
          senderAccountRef: 'acct-sim-3104',
          beneficiaryUpiId: 'quick.refund.help@ybl',
          amount: 1999,
          riskScore: 46,
          riskTier: 'MEDIUM',
          category: 'SUSPICIOUS',
          ruleScore: 16,
          beneficiaryScore: 18,
          behaviouralScore: 7,
          networkScore: 5,
          topReason: 'Refund inducement keywords and 3 recent unverified reports.',
          triageStatus: 'new',
          hoursAgo: 12,
        },
        {
          eventId: 'evt_seed_004',
          senderAccountRef: 'acct-sim-8821',
          beneficiaryUpiId: 'lottery.prize.claim@upi',
          amount: 15000,
          riskScore: 92,
          riskTier: 'CRITICAL',
          category: 'HIGH_RISK',
          ruleScore: 35,
          beneficiaryScore: 30,
          behaviouralScore: 12,
          networkScore: 15,
          topReason: '41 simulated advance-fee lottery reports + mule relay link.',
          triageStatus: 'escalated',
          hoursAgo: 26,
        },
        {
          eventId: 'evt_seed_005',
          senderAccountRef: 'acct-sim-7720',
          beneficiaryUpiId: 'annapoorna.tiffin@okaxis',
          amount: 120,
          riskScore: 8,
          riskTier: 'LOW',
          category: 'LOW_RISK_INDICATORS',
          ruleScore: 4,
          beneficiaryScore: 0,
          behaviouralScore: 4,
          networkScore: 0,
          topReason: 'Verified demo merchant with normal spend baseline.',
          triageStatus: 'cleared',
          hoursAgo: 30,
        },
        {
          eventId: 'evt_seed_006',
          senderAccountRef: 'acct-sim-7720',
          beneficiaryUpiId: 'kaveri.medicals@oksbi',
          amount: 480,
          riskScore: 10,
          riskTier: 'LOW',
          category: 'LOW_RISK_INDICATORS',
          ruleScore: 5,
          beneficiaryScore: 0,
          behaviouralScore: 5,
          networkScore: 0,
          topReason: 'Verified demo pharmacy with consistent historical activity.',
          triageStatus: 'cleared',
          hoursAgo: 52,
        },
      ];

      const insertEvent = this.db.prepare(`
        INSERT OR IGNORE INTO shared_monitoring_events (
          event_id, source_uid, channel, consent_granted, sender_account_ref,
          beneficiary_upi_id, amount, currency, risk_score, risk_tier, category,
          rule_score, beneficiary_score, behavioural_score, network_score,
          top_reason, reasons_json, triage_status, analyzed_at
        ) VALUES (?, 'system_seed', 'bank_simulation', 1, ?, ?, ?, 'INR', ?, ?, ?, ?, ?, ?, ?, ?, '[]', ?, ?)
      `);

      for (const e of seedEvents) {
        insertEvent.run(
          e.eventId,
          e.senderAccountRef,
          e.beneficiaryUpiId,
          e.amount,
          e.riskScore,
          e.riskTier,
          e.category,
          e.ruleScore,
          e.beneficiaryScore,
          e.behaviouralScore,
          e.networkScore,
          e.topReason,
          e.triageStatus,
          new Date(nowMs - e.hoursAgo * 3600_000).toISOString()
        );
      }
    }

    const existingCases = this.db
      .prepare('SELECT COUNT(*) as cnt FROM investigation_cases')
      .get() as { cnt: number };

    if (existingCases.cnt === 0) {
      const now = new Date().toISOString();
      this.db
        .prepare(
          `INSERT OR IGNORE INTO investigation_cases (
            case_id, title, target_upi_id, severity, status, created_by_uid,
            assigned_to_email, linked_event_id, findings_summary, created_at, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
        .run(
          'case_seed_kyc_alpha',
          'KYC Impersonation Ring — Mule Relay Alpha',
          'kyc.verify.urgent99@paytm',
          'CRITICAL',
          'investigating',
          'system_seed',
          'shortcircuits408@gmail.com',
          'evt_seed_001',
          'Linked 2-hop relay from kyc.verify.urgent99@paytm through mule.relay.01@ybl into shell.cashout.88@ibl.',
          now,
          now
        );
    }

    const existingRoles = this.db
      .prepare('SELECT COUNT(*) as cnt FROM bank_roles')
      .get() as { cnt: number };

    if (existingRoles.cnt === 0) {
      const now = new Date().toISOString();
      const insertRole = this.db.prepare(`
        INSERT OR IGNORE INTO bank_roles (uid, email, display_name, role, department, active, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, 1, ?, ?)
      `);
      insertRole.run(
        'bootstrapped_admin',
        'shortcircuits408@gmail.com',
        'Chief Security Administrator',
        'admin',
        'Enterprise Fraud Governance',
        now,
        now
      );
      insertRole.run(
        'seed_investigator_01',
        'investigator.priya@finomalbank.demo',
        'Priya Nair',
        'investigator',
        'UPI Fraud Investigations',
        now,
        now
      );
      insertRole.run(
        'seed_analyst_01',
        'analyst.arjun@finomalbank.demo',
        'Arjun Menon',
        'analyst',
        'Real-Time Monitoring Desk',
        now,
        now
      );
    }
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

  saveEvaluation(result: RiskEvaluationResult, source: CheckSource, ownerUid?: string): void {
    const insertHistory = this.db.prepare(`
      INSERT OR IGNORE INTO risk_history (
        evaluation_id, request_id, upi_id, display_name, amount, currency,
        category, risk_score, risk_tier, owner_uid, source, decision,
        is_synthetic_demo, headline_en, headline_ta, analyzed_at, result_json
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?, ?, ?, ?)
    `);

    insertHistory.run(
      result.evaluationId,
      result.requestId,
      result.upiId,
      result.displayName,
      result.amount,
      result.currency,
      result.category,
      result.riskScore,
      result.riskTier,
      ownerUid ?? null,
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

  countRecentTransactionsForTarget(upiId: string, hours = 24): number {
    const cutoff = new Date(Date.now() - hours * 3600_000).toISOString();
    const row = this.db
      .prepare(
        `SELECT
          (SELECT COUNT(*) FROM risk_history WHERE upi_id = ? AND analyzed_at >= ?) +
          (SELECT COUNT(*) FROM shared_monitoring_events WHERE beneficiary_upi_id = ? AND analyzed_at >= ?) as cnt`
      )
      .get(upiId, cutoff, upiId, cutoff) as { cnt: number };
    return row?.cnt ?? 0;
  }

  getOwnerAverageAmount(ownerUid: string): { avgAmount: number | null; knownBeneficiaries: Set<string> } {
    const rows = this.db
      .prepare('SELECT upi_id, amount FROM risk_history WHERE owner_uid = ? ORDER BY analyzed_at DESC LIMIT 50')
      .all(ownerUid) as Array<{ upi_id: string; amount: number | null }>;
    const knownBeneficiaries = new Set(rows.map((r) => r.upi_id.toLowerCase()));
    const amounts = rows.map((r) => r.amount).filter((a): a is number => typeof a === 'number' && a > 0);
    const avgAmount = amounts.length > 0 ? amounts.reduce((a, b) => a + b, 0) / amounts.length : null;
    return { avgAmount, knownBeneficiaries };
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

  listHistory(limit = 30, ownerUid?: string): HistoryRecord[] {
    const safeLimit = Math.max(1, Math.min(100, Math.floor(limit)));
    const sql = ownerUid
      ? `SELECT evaluation_id, upi_id, display_name, amount, currency, category,
                risk_score, risk_tier, source, decision, is_synthetic_demo,
                headline_en, headline_ta, analyzed_at
         FROM risk_history
         WHERE owner_uid = ?
         ORDER BY analyzed_at DESC
         LIMIT ?`
      : `SELECT evaluation_id, upi_id, display_name, amount, currency, category,
                risk_score, risk_tier, source, decision, is_synthetic_demo,
                headline_en, headline_ta, analyzed_at
         FROM risk_history
         ORDER BY analyzed_at DESC
         LIMIT ?`;

    const rows = (
      ownerUid ? this.db.prepare(sql).all(ownerUid, safeLimit) : this.db.prepare(sql).all(safeLimit)
    ) as Array<{
      evaluation_id: string;
      upi_id: string;
      display_name: string | null;
      amount: number | null;
      currency: string;
      category: RiskCategory;
      risk_score: number;
      risk_tier: RiskTier;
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
      riskScore: r.risk_score,
      riskTier: r.risk_tier,
      source: r.source,
      decision: r.decision,
      isSyntheticDemo: r.is_synthetic_demo === 1,
      headlineEn: r.headline_en,
      headlineTa: r.headline_ta,
      analyzedAt: r.analyzed_at,
    }));
  }

  clearHistory(ownerUid?: string): number {
    const res = ownerUid
      ? this.db.prepare('DELETE FROM risk_history WHERE owner_uid = ?').run(ownerUid)
      : this.db.prepare('DELETE FROM risk_history').run();
    this.db
      .prepare(
        `INSERT INTO privacy_audit_log (event_type, upi_hash, category, source, decision, created_at)
         VALUES ('HISTORY_CLEARED', 'user_action', 'NONE', 'privacy_control', 'cleared', ?)`
      )
      .run(new Date().toISOString());
    return Number(res.changes);
  }

  // --- Shared Beneficiary Intelligence ---
  getBeneficiaryIntel(upiId: string): BeneficiaryIntelRecord | null {
    const normalized = upiId.trim().toLowerCase();
    const row = this.db
      .prepare('SELECT * FROM beneficiary_intel WHERE upi_id = ? LIMIT 1')
      .get(normalized) as
      | {
          beneficiary_key: string;
          upi_id: string;
          label: string;
          risk_tier: RiskTier;
          risk_score: number;
          report_count: number;
          verified_merchant: number;
          cluster_id: string | null;
          tags_json: string;
          summary: string;
          updated_at: string;
        }
      | undefined;

    if (!row) return null;
    return {
      beneficiaryKey: row.beneficiary_key,
      upiId: row.upi_id,
      label: row.label,
      riskTier: row.risk_tier,
      riskScore: row.risk_score,
      reportCount: row.report_count,
      verifiedMerchant: row.verified_merchant === 1,
      clusterId: row.cluster_id ?? undefined,
      tags: JSON.parse(row.tags_json || '[]') as string[],
      summary: row.summary,
      updatedAt: row.updated_at,
    };
  }

  listBeneficiaryIntel(): BeneficiaryIntelRecord[] {
    const rows = this.db
      .prepare('SELECT * FROM beneficiary_intel ORDER BY risk_score DESC, report_count DESC')
      .all() as Array<{
      beneficiary_key: string;
      upi_id: string;
      label: string;
      risk_tier: RiskTier;
      risk_score: number;
      report_count: number;
      verified_merchant: number;
      cluster_id: string | null;
      tags_json: string;
      summary: string;
      updated_at: string;
    }>;

    return rows.map((row) => ({
      beneficiaryKey: row.beneficiary_key,
      upiId: row.upi_id,
      label: row.label,
      riskTier: row.risk_tier,
      riskScore: row.risk_score,
      reportCount: row.report_count,
      verifiedMerchant: row.verified_merchant === 1,
      clusterId: row.cluster_id ?? undefined,
      tags: JSON.parse(row.tags_json || '[]') as string[],
      summary: row.summary,
      updatedAt: row.updated_at,
    }));
  }

  upsertBeneficiaryIntel(input: {
    upiId: string;
    label: string;
    riskTier: RiskTier;
    riskScore: number;
    reportCountDelta?: number;
    verifiedMerchant: boolean;
    clusterId?: string;
    tags?: string[];
    summary: string;
  }): BeneficiaryIntelRecord {
    const normalized = input.upiId.trim().toLowerCase();
    const key = normalized.replace(/[^a-z0-9]/g, '_');
    const existing = this.getBeneficiaryIntel(normalized);
    const now = new Date().toISOString();
    const reportCount = Math.max(0, (existing?.reportCount ?? 0) + (input.reportCountDelta ?? 0));
    const tags = input.tags ?? existing?.tags ?? [];

    this.db
      .prepare(
        `INSERT INTO beneficiary_intel (
          beneficiary_key, upi_id, label, risk_tier, risk_score, report_count,
          verified_merchant, cluster_id, tags_json, summary, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(upi_id) DO UPDATE SET
          label = excluded.label,
          risk_tier = excluded.risk_tier,
          risk_score = excluded.risk_score,
          report_count = excluded.report_count,
          verified_merchant = excluded.verified_merchant,
          cluster_id = COALESCE(excluded.cluster_id, beneficiary_intel.cluster_id),
          tags_json = excluded.tags_json,
          summary = excluded.summary,
          updated_at = excluded.updated_at`
      )
      .run(
        key,
        normalized,
        input.label,
        input.riskTier,
        Math.max(0, Math.min(100, Math.round(input.riskScore))),
        reportCount,
        input.verifiedMerchant ? 1 : 0,
        input.clusterId ?? existing?.clusterId ?? null,
        JSON.stringify(tags),
        input.summary,
        now
      );

    return this.getBeneficiaryIntel(normalized)!;
  }

  // --- Shared Monitoring Events ---
  saveMonitoringEvent(event: MonitoringEventRecord): void {
    this.db
      .prepare(
        `INSERT OR IGNORE INTO shared_monitoring_events (
          event_id, source_uid, channel, consent_granted, sender_account_ref,
          beneficiary_upi_id, amount, currency, risk_score, risk_tier, category,
          rule_score, beneficiary_score, behavioural_score, network_score,
          top_reason, reasons_json, triage_status, analyzed_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        event.eventId,
        event.sourceUid,
        event.channel,
        event.consentGranted ? 1 : 0,
        event.senderAccountRef,
        event.beneficiaryUpiId,
        event.amount,
        event.currency,
        event.riskScore,
        event.riskTier,
        event.category,
        event.ruleScore,
        event.beneficiaryScore,
        event.behaviouralScore,
        event.networkScore,
        event.topReason,
        JSON.stringify(event.reasons),
        event.triageStatus,
        event.analyzedAt
      );
  }

  listMonitoringEvents(filters?: {
    riskTier?: RiskTier | 'ALL';
    search?: string;
    limit?: number;
  }): MonitoringEventRecord[] {
    const limit = Math.max(1, Math.min(200, filters?.limit ?? 100));
    const clauses: string[] = [];
    const params: Array<string | number> = [];

    if (filters?.riskTier && filters.riskTier !== 'ALL') {
      clauses.push('risk_tier = ?');
      params.push(filters.riskTier);
    }
    if (filters?.search && filters.search.trim()) {
      const q = `%${filters.search.trim().toLowerCase()}%`;
      clauses.push(
        '(LOWER(beneficiary_upi_id) LIKE ? OR LOWER(sender_account_ref) LIKE ? OR LOWER(event_id) LIKE ? OR LOWER(top_reason) LIKE ?)'
      );
      params.push(q, q, q, q);
    }

    const where = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
    params.push(limit);

    const rows = this.db
      .prepare(`SELECT * FROM shared_monitoring_events ${where} ORDER BY analyzed_at DESC LIMIT ?`)
      .all(...params) as Array<{
      event_id: string;
      source_uid: string;
      channel: 'consumer_consented' | 'bank_simulation';
      consent_granted: number;
      sender_account_ref: string;
      beneficiary_upi_id: string;
      amount: number;
      currency: string;
      risk_score: number;
      risk_tier: RiskTier;
      category: RiskCategory;
      rule_score: number;
      beneficiary_score: number;
      behavioural_score: number;
      network_score: number;
      top_reason: string;
      reasons_json: string;
      triage_status: MonitoringTriageStatus;
      analyzed_at: string;
    }>;

    return rows.map((r) => ({
      eventId: r.event_id,
      sourceUid: r.source_uid,
      channel: r.channel,
      consentGranted: r.consent_granted === 1,
      senderAccountRef: r.sender_account_ref,
      beneficiaryUpiId: r.beneficiary_upi_id,
      amount: r.amount,
      currency: r.currency,
      riskScore: r.risk_score,
      riskTier: r.risk_tier,
      category: r.category,
      ruleScore: r.rule_score,
      beneficiaryScore: r.beneficiary_score,
      behaviouralScore: r.behavioural_score,
      networkScore: r.network_score,
      topReason: r.top_reason,
      reasons: JSON.parse(r.reasons_json || '[]') as RiskReason[],
      triageStatus: r.triage_status,
      analyzedAt: r.analyzed_at,
    }));
  }

  updateMonitoringTriage(eventId: string, triageStatus: MonitoringTriageStatus): boolean {
    const res = this.db
      .prepare('UPDATE shared_monitoring_events SET triage_status = ? WHERE event_id = ?')
      .run(triageStatus, eventId);
    return Number(res.changes) > 0;
  }

  // --- Fraud Reports ---
  createFraudReport(report: FraudReportRecord): void {
    this.db
      .prepare(
        `INSERT INTO fraud_reports (
          report_id, reporter_uid, reporter_email, suspect_upi_id, fraud_type,
          description, amount_lost, status, assigned_to_uid, resolution_summary,
          created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        report.reportId,
        report.reporterUid,
        report.reporterEmail,
        report.suspectUpiId.toLowerCase(),
        report.fraudType,
        report.description,
        report.amountLost ?? null,
        report.status,
        report.assignedToUid ?? null,
        report.resolutionSummary ?? null,
        report.createdAt,
        report.updatedAt
      );
  }

  listFraudReports(reporterUid?: string): FraudReportRecord[] {
    const sql = reporterUid
      ? 'SELECT * FROM fraud_reports WHERE reporter_uid = ? ORDER BY created_at DESC LIMIT 100'
      : 'SELECT * FROM fraud_reports ORDER BY created_at DESC LIMIT 100';
    const rows = (
      reporterUid ? this.db.prepare(sql).all(reporterUid) : this.db.prepare(sql).all()
    ) as Array<{
      report_id: string;
      reporter_uid: string;
      reporter_email: string;
      suspect_upi_id: string;
      fraud_type: FraudReportType;
      description: string;
      amount_lost: number | null;
      status: FraudReportStatus;
      assigned_to_uid: string | null;
      resolution_summary: string | null;
      created_at: string;
      updated_at: string;
    }>;

    return rows.map((r) => ({
      reportId: r.report_id,
      reporterUid: r.reporter_uid,
      reporterEmail: r.reporter_email,
      suspectUpiId: r.suspect_upi_id,
      fraudType: r.fraud_type,
      description: r.description,
      amountLost: r.amount_lost ?? undefined,
      status: r.status,
      assignedToUid: r.assigned_to_uid ?? undefined,
      resolutionSummary: r.resolution_summary ?? undefined,
      createdAt: r.created_at,
      updatedAt: r.updated_at,
    }));
  }

  updateFraudReportStatus(input: {
    reportId: string;
    status: FraudReportStatus;
    assignedToUid?: string;
    resolutionSummary?: string;
  }): FraudReportRecord | null {
    const now = new Date().toISOString();
    const res = this.db
      .prepare(
        `UPDATE fraud_reports
         SET status = ?,
             assigned_to_uid = COALESCE(?, assigned_to_uid),
             resolution_summary = COALESCE(?, resolution_summary),
             updated_at = ?
         WHERE report_id = ?`
      )
      .run(
        input.status,
        input.assignedToUid ?? null,
        input.resolutionSummary ?? null,
        now,
        input.reportId
      );

    if (Number(res.changes) === 0) return null;
    const row = this.db
      .prepare('SELECT * FROM fraud_reports WHERE report_id = ? LIMIT 1')
      .get(input.reportId) as
      | {
          report_id: string;
          reporter_uid: string;
          reporter_email: string;
          suspect_upi_id: string;
          fraud_type: FraudReportType;
          description: string;
          amount_lost: number | null;
          status: FraudReportStatus;
          assigned_to_uid: string | null;
          resolution_summary: string | null;
          created_at: string;
          updated_at: string;
        }
      | undefined;

    if (!row) return null;
    return {
      reportId: row.report_id,
      reporterUid: row.reporter_uid,
      reporterEmail: row.reporter_email,
      suspectUpiId: row.suspect_upi_id,
      fraudType: row.fraud_type,
      description: row.description,
      amountLost: row.amount_lost ?? undefined,
      status: row.status,
      assignedToUid: row.assigned_to_uid ?? undefined,
      resolutionSummary: row.resolution_summary ?? undefined,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }

  // --- Investigation Management ---
  createInvestigationCase(c: InvestigationCaseRecord): void {
    this.db
      .prepare(
        `INSERT INTO investigation_cases (
          case_id, title, target_upi_id, severity, status, created_by_uid,
          assigned_to_uid, assigned_to_email, linked_event_id, linked_report_id,
          findings_summary, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        c.caseId,
        c.title,
        c.targetUpiId.toLowerCase(),
        c.severity,
        c.status,
        c.createdByUid,
        c.assignedToUid ?? null,
        c.assignedToEmail ?? null,
        c.linkedEventId ?? null,
        c.linkedReportId ?? null,
        c.findingsSummary ?? null,
        c.createdAt,
        c.updatedAt
      );
  }

  listInvestigationCases(): InvestigationCaseRecord[] {
    const rows = this.db
      .prepare('SELECT * FROM investigation_cases ORDER BY updated_at DESC LIMIT 100')
      .all() as Array<{
      case_id: string;
      title: string;
      target_upi_id: string;
      severity: 'MEDIUM' | 'HIGH' | 'CRITICAL';
      status: InvestigationStatus;
      created_by_uid: string;
      assigned_to_uid: string | null;
      assigned_to_email: string | null;
      linked_event_id: string | null;
      linked_report_id: string | null;
      findings_summary: string | null;
      created_at: string;
      updated_at: string;
    }>;

    return rows.map((r) => ({
      caseId: r.case_id,
      title: r.title,
      targetUpiId: r.target_upi_id,
      severity: r.severity,
      status: r.status,
      createdByUid: r.created_by_uid,
      assignedToUid: r.assigned_to_uid ?? undefined,
      assignedToEmail: r.assigned_to_email ?? undefined,
      linkedEventId: r.linked_event_id ?? undefined,
      linkedReportId: r.linked_report_id ?? undefined,
      findingsSummary: r.findings_summary ?? undefined,
      createdAt: r.created_at,
      updatedAt: r.updated_at,
    }));
  }

  updateInvestigationCase(input: {
    caseId: string;
    status?: InvestigationStatus;
    severity?: 'MEDIUM' | 'HIGH' | 'CRITICAL';
    assignedToUid?: string;
    assignedToEmail?: string;
    findingsSummary?: string;
  }): InvestigationCaseRecord | null {
    const now = new Date().toISOString();
    const res = this.db
      .prepare(
        `UPDATE investigation_cases
         SET status = COALESCE(?, status),
             severity = COALESCE(?, severity),
             assigned_to_uid = COALESCE(?, assigned_to_uid),
             assigned_to_email = COALESCE(?, assigned_to_email),
             findings_summary = COALESCE(?, findings_summary),
             updated_at = ?
         WHERE case_id = ?`
      )
      .run(
        input.status ?? null,
        input.severity ?? null,
        input.assignedToUid ?? null,
        input.assignedToEmail ?? null,
        input.findingsSummary ?? null,
        now,
        input.caseId
      );

    if (Number(res.changes) === 0) return null;
    return this.listInvestigationCases().find((c) => c.caseId === input.caseId) ?? null;
  }

  addInvestigationNote(note: InvestigationNoteRecord): void {
    this.db
      .prepare(
        `INSERT INTO investigation_notes (note_id, case_id, author_uid, author_email, content, created_at)
         VALUES (?, ?, ?, ?, ?, ?)`
      )
      .run(note.noteId, note.caseId, note.authorUid, note.authorEmail, note.content, note.createdAt);
    this.db
      .prepare('UPDATE investigation_cases SET updated_at = ? WHERE case_id = ?')
      .run(note.createdAt, note.caseId);
  }

  listInvestigationNotes(caseId: string): InvestigationNoteRecord[] {
    const rows = this.db
      .prepare('SELECT * FROM investigation_notes WHERE case_id = ? ORDER BY created_at DESC LIMIT 50')
      .all(caseId) as Array<{
      note_id: string;
      case_id: string;
      author_uid: string;
      author_email: string;
      content: string;
      created_at: string;
    }>;

    return rows.map((r) => ({
      noteId: r.note_id,
      caseId: r.case_id,
      authorUid: r.author_uid,
      authorEmail: r.author_email,
      content: r.content,
      createdAt: r.created_at,
    }));
  }

  // --- Bank RBAC Directory ---
  getBankUser(uid: string): BankUserRecord | null {
    const row = this.db
      .prepare('SELECT * FROM bank_roles WHERE uid = ? LIMIT 1')
      .get(uid) as
      | {
          uid: string;
          email: string;
          display_name: string;
          role: BankRole;
          department: string;
          active: number;
          created_at: string;
          updated_at: string;
        }
      | undefined;

    if (!row) return null;
    return {
      uid: row.uid,
      email: row.email,
      displayName: row.display_name,
      role: row.role,
      department: row.department,
      active: row.active === 1,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }

  getBankUserByEmail(email: string): BankUserRecord | null {
    const row = this.db
      .prepare('SELECT * FROM bank_roles WHERE LOWER(email) = ? LIMIT 1')
      .get(email.trim().toLowerCase()) as
      | {
          uid: string;
          email: string;
          display_name: string;
          role: BankRole;
          department: string;
          active: number;
          created_at: string;
          updated_at: string;
        }
      | undefined;

    if (!row) return null;
    return {
      uid: row.uid,
      email: row.email,
      displayName: row.display_name,
      role: row.role,
      department: row.department,
      active: row.active === 1,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }

  listBankUsers(): BankUserRecord[] {
    const rows = this.db
      .prepare('SELECT * FROM bank_roles ORDER BY updated_at DESC')
      .all() as Array<{
      uid: string;
      email: string;
      display_name: string;
      role: BankRole;
      department: string;
      active: number;
      created_at: string;
      updated_at: string;
    }>;

    return rows.map((r) => ({
      uid: r.uid,
      email: r.email,
      displayName: r.display_name,
      role: r.role,
      department: r.department,
      active: r.active === 1,
      createdAt: r.created_at,
      updatedAt: r.updated_at,
    }));
  }

  upsertBankUser(user: Omit<BankUserRecord, 'createdAt' | 'updatedAt'>): BankUserRecord {
    const now = new Date().toISOString();
    const normalizedEmail = user.email.trim().toLowerCase();
    this.db
      .prepare(
        `INSERT INTO bank_roles (uid, email, display_name, role, department, active, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(email) DO UPDATE SET
           uid = CASE WHEN bank_roles.uid LIKE 'pending_%' THEN excluded.uid ELSE bank_roles.uid END,
           display_name = excluded.display_name,
           role = excluded.role,
           department = excluded.department,
           active = excluded.active,
           updated_at = excluded.updated_at`
      )
      .run(
        user.uid,
        normalizedEmail,
        user.displayName.trim(),
        user.role,
        user.department.trim(),
        user.active ? 1 : 0,
        now,
        now
      );

    return this.getBankUserByEmail(normalizedEmail)!;
  }

  // --- Ecosystem Audit Log ---
  recordEcosystemAudit(entry: Omit<AuditLogRecord, 'logId' | 'createdAt'>): AuditLogRecord {
    const log: AuditLogRecord = {
      logId: `audit_${crypto.randomUUID()}`,
      ...entry,
      createdAt: new Date().toISOString(),
    };

    this.db
      .prepare(
        `INSERT INTO ecosystem_audit_log (log_id, actor_uid, actor_role, action, target_type, target_id, summary, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        log.logId,
        log.actorUid,
        log.actorRole,
        log.action,
        log.targetType,
        log.targetId,
        log.summary,
        log.createdAt
      );
    return log;
  }

  listEcosystemAuditLogs(limit = 60): AuditLogRecord[] {
    const safeLimit = Math.max(1, Math.min(200, Math.floor(limit)));
    const rows = this.db
      .prepare('SELECT * FROM ecosystem_audit_log ORDER BY created_at DESC LIMIT ?')
      .all(safeLimit) as Array<{
      log_id: string;
      actor_uid: string;
      actor_role: 'consumer' | BankRole;
      action: string;
      target_type: string;
      target_id: string;
      summary: string;
      created_at: string;
    }>;

    return rows.map((r) => ({
      logId: r.log_id,
      actorUid: r.actor_uid,
      actorRole: r.actor_role,
      action: r.action,
      targetType: r.target_type,
      targetId: r.target_id,
      summary: r.summary,
      createdAt: r.created_at,
    }));
  }

  getEnterpriseAnalytics(): {
    totalTransactionsAnalysed: number;
    suspiciousTransactions: number;
    criticalTransactions: number;
    flaggedBeneficiaries: number;
    openInvestigations: number;
    tierDistribution: Record<RiskTier, number>;
    dailyTrends: DailyTrendPoint[];
  } {
    const events = this.listMonitoringEvents({ limit: 200 });
    const intel = this.listBeneficiaryIntel();
    const cases = this.listInvestigationCases();

    const tierDistribution: Record<RiskTier, number> = {
      LOW: 0,
      MEDIUM: 0,
      HIGH: 0,
      CRITICAL: 0,
    };
    for (const evt of events) {
      tierDistribution[evt.riskTier] = (tierDistribution[evt.riskTier] ?? 0) + 1;
    }

    const totalTransactionsAnalysed = events.length;
    const suspiciousTransactions =
      tierDistribution.MEDIUM + tierDistribution.HIGH + tierDistribution.CRITICAL;
    const criticalTransactions = tierDistribution.CRITICAL;
    const flaggedBeneficiaries = intel.filter(
      (b) => b.riskTier === 'HIGH' || b.riskTier === 'CRITICAL' || b.reportCount > 0
    ).length;
    const openInvestigations = cases.filter((c) => c.status !== 'closed').length;

    const buckets = new Map<string, DailyTrendPoint>();
    for (let i = 4; i >= 0; i--) {
      const dateStr = new Date(Date.now() - i * 86400_000).toISOString().slice(0, 10);
      buckets.set(dateStr, { date: dateStr, total: 0, suspicious: 0, critical: 0 });
    }

    for (const evt of events) {
      const d = evt.analyzedAt.slice(0, 10);
      const bucket = buckets.get(d);
      if (bucket) {
        bucket.total += 1;
        if (evt.riskTier !== 'LOW') bucket.suspicious += 1;
        if (evt.riskTier === 'CRITICAL') bucket.critical += 1;
      }
    }

    return {
      totalTransactionsAnalysed,
      suspiciousTransactions,
      criticalTransactions,
      flaggedBeneficiaries,
      openInvestigations,
      tierDistribution,
      dailyTrends: Array.from(buckets.values()),
    };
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
