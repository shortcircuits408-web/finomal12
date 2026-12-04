import crypto from 'node:crypto';
import express, { type NextFunction, type Request, type Response } from 'express';
import type {
  BankRole,
  CheckSource,
  FraudReportStatus,
  FraudReportType,
  InvestigationStatus,
  MonitoringTriageStatus,
  RiskEvaluationRequest,
  RiskTier,
  UserDecision,
} from '../shared/types';
import { detectSensitiveCredentialInput, validateUpiId } from '../shared/upiParser';
import { createAuthMiddleware } from './authMiddleware';
import { FinomalDatabase } from './db';
import {
  FraudRiskEngine,
  SyntheticDemoIntelligenceProvider,
  type FraudIntelligenceProvider,
} from './riskEngine';
import { BeneficiaryRiskService } from './services/beneficiaryRiskService';
import { FraudNetworkAnalysisService } from './services/fraudNetworkAnalysisService';
import { InvestigationService } from './services/investigationService';
import { TransactionAnalysisService } from './services/transactionAnalysisService';
import { WorkspaceService, type WorkspaceDatasetId } from './services/workspaceService';
import {
  SYNTHETIC_DEMO_QR_CASES,
  SYNTHETIC_SIMULATION_SCENARIOS,
} from './syntheticDataset';

export interface AppOptions {
  dbPath?: string;
  provider?: FraudIntelligenceProvider;
  rateLimitWindowMs?: number;
  rateLimitMax?: number;
  bypassAuthForTest?: boolean;
}

const VALID_SOURCES = new Set<CheckSource>([
  'qr_camera',
  'qr_image',
  'qr_demo',
  'manual_upi',
  'simulation',
]);
const VALID_DECISIONS = new Set<UserDecision>(['pending', 'cancelled', 'continued_to_upi']);
const VALID_FRAUD_TYPES = new Set<FraudReportType>([
  'kyc_scam',
  'refund_trap',
  'lottery_advance',
  'marketplace_fraud',
  'impersonation',
  'other',
]);
const VALID_REPORT_STATUSES = new Set<FraudReportStatus>([
  'submitted',
  'under_review',
  'confirmed_fraud',
  'dismissed',
  'resolved',
]);
const VALID_CASE_STATUSES = new Set<InvestigationStatus>([
  'open',
  'investigating',
  'escalated',
  'closed',
]);
const VALID_BANK_ROLES = new Set<BankRole>(['admin', 'investigator', 'analyst']);
const VALID_RISK_TIERS = new Set<RiskTier>(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']);
const VALID_TRIAGE = new Set<MonitoringTriageStatus>(['new', 'monitoring', 'escalated', 'cleared']);

export function createFinomalApp(options: AppOptions = {}) {
  const app = express();
  const db = new FinomalDatabase(options.dbPath);
  const provider = options.provider ?? new SyntheticDemoIntelligenceProvider();
  const engine = new FraudRiskEngine(provider, db);
  const txService = new TransactionAnalysisService(engine, db);
  const beneficiaryService = new BeneficiaryRiskService(db);
  const networkService = new FraudNetworkAnalysisService();
  const investigationService = new InvestigationService(db);
  const workspaceService = new WorkspaceService(db);

  const { requireAuth, requireBankRole, optionalAuth } = createAuthMiddleware(db, {
    bypassAuthForTest: options.bypassAuthForTest,
  });

  const windowMs =
    options.rateLimitWindowMs ?? Number(process.env.FINOMAL_RATE_LIMIT_WINDOW_MS || 60_000);
  const maxRequests =
    options.rateLimitMax ?? Number(process.env.FINOMAL_RATE_LIMIT_MAX || 120);

  const rateBuckets = new Map<string, number[]>();

  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '32kb' }));

  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('Permissions-Policy', 'camera=(self)');
    next();
  });

  app.use('/api/', (req: Request, res: Response, next: NextFunction) => {
    const key = req.ip || 'local';
    const now = Date.now();
    const hits = (rateBuckets.get(key) ?? []).filter((ts) => now - ts < windowMs);
    if (hits.length >= maxRequests) {
      res.setHeader('Retry-After', Math.ceil(windowMs / 1000).toString());
      res.status(429).json({
        error: 'RATE_LIMITED',
        message: 'Too many requests. Please wait a moment before trying again.',
      });
      return;
    }
    hits.push(now);
    rateBuckets.set(key, hits);
    next();
  });

  function parseEvaluationInput(body: Partial<RiskEvaluationRequest> | null): {
    ok: true;
    data: RiskEvaluationRequest;
  } | { ok: false; status: number; error: string; message: string } {
    if (!body || typeof body !== 'object') {
      return { ok: false, status: 400, error: 'INVALID_PAYLOAD', message: 'Request body must be JSON.' };
    }

    const requestId =
      typeof body.requestId === 'string' && body.requestId.trim().length >= 6
        ? body.requestId.trim().slice(0, 64)
        : '';

    if (!requestId) {
      return {
        ok: false,
        status: 400,
        error: 'MISSING_REQUEST_ID',
        message: 'A valid requestId is required for safe duplicate handling.',
      };
    }

    if (typeof body.upiId !== 'string') {
      return { ok: false, status: 400, error: 'INVALID_UPI_ID', message: 'upiId must be a string.' };
    }

    const upiValidation = validateUpiId(body.upiId);
    if (!upiValidation.valid) {
      return {
        ok: false,
        status: 400,
        error: upiValidation.errorCode ?? 'INVALID_UPI_ID',
        message: upiValidation.errorMessage ?? 'Invalid UPI ID.',
      };
    }

    const displayName =
      typeof body.displayName === 'string' ? body.displayName.trim().slice(0, 100) : null;
    const note = typeof body.note === 'string' ? body.note.trim().slice(0, 140) : null;
    const merchantCode =
      typeof body.merchantCode === 'string' ? body.merchantCode.trim().slice(0, 12) : null;

    if (
      (displayName && detectSensitiveCredentialInput(displayName)) ||
      (note && detectSensitiveCredentialInput(note))
    ) {
      return {
        ok: false,
        status: 400,
        error: 'SENSITIVE_CREDENTIAL_REJECTED',
        message: 'FINOMAL Shield never collects UPI PINs, OTPs, or card numbers. Input rejected.',
      };
    }

    let amount: number | null = null;
    if (body.amount !== undefined && body.amount !== null) {
      if (
        typeof body.amount !== 'number' ||
        !Number.isFinite(body.amount) ||
        body.amount <= 0 ||
        body.amount > 1_000_000
      ) {
        return {
          ok: false,
          status: 400,
          error: 'INVALID_AMOUNT',
          message: 'Amount must be a positive number up to ₹10,00,000.',
        };
      }
      amount = Math.round(body.amount * 100) / 100;
    }

    const currency =
      typeof body.currency === 'string' && /^[A-Za-z]{3}$/.test(body.currency.trim())
        ? body.currency.trim().toUpperCase()
        : 'INR';

    const source: CheckSource =
      typeof body.source === 'string' && VALID_SOURCES.has(body.source as CheckSource)
        ? (body.source as CheckSource)
        : 'manual_upi';

    return {
      ok: true,
      data: {
        requestId,
        upiId: upiValidation.normalized,
        displayName,
        amount,
        currency,
        note,
        merchantCode,
        source,
        senderAccountRef:
          typeof body.senderAccountRef === 'string'
            ? body.senderAccountRef.trim().slice(0, 64)
            : undefined,
        consentShareWithBank: body.consentShareWithBank === true,
        isNewBeneficiary:
          typeof body.isNewBeneficiary === 'boolean' ? body.isNewBeneficiary : undefined,
      },
    };
  }

  // --- Shared Public Health & Demo Cases ---
  app.get('/api/v1/health', (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
      service: 'finomal-shared-ecosystem-api',
      provider: provider.providerName,
      isSyntheticDemo: provider.isSyntheticDemo,
      timestamp: new Date().toISOString(),
    });
  });

  app.get('/api/v1/demo-cases', (_req: Request, res: Response) => {
    res.json({
      isSyntheticDemo: true,
      cases: SYNTHETIC_DEMO_QR_CASES,
      simulations: SYNTHETIC_SIMULATION_SCENARIOS,
    });
  });

  // --- Legacy / Standalone Evaluation & History Compatibility ---
  app.post('/api/v1/risk/evaluate', async (req: Request, res: Response) => {
    try {
      const parsed = parseEvaluationInput(req.body as Partial<RiskEvaluationRequest> | null);
      if (!parsed.ok) {
        res.status(parsed.status).json({ error: parsed.error, message: parsed.message });
        return;
      }

      const { result, deduplicated } = await txService.analyzeTransaction({
        request: parsed.data,
        channel: 'consumer_private',
      });

      res.json(deduplicated ? { ...result, deduplicated: true } : result);
    } catch {
      res.status(500).json({
        error: 'EVALUATION_FAILED',
        message: 'Unable to evaluate risk right now. Please try again.',
      });
    }
  });

  app.get('/api/v1/history', (req: Request, res: Response) => {
    const limitParam = Number(req.query.limit ?? 30);
    const records = db.listHistory(Number.isFinite(limitParam) ? limitParam : 30);
    res.json({ records });
  });

  app.post('/api/v1/history/:evaluationId/decision', (req: Request, res: Response) => {
    const rawId = req.params.evaluationId;
    const evaluationId = typeof rawId === 'string' ? rawId.trim() : '';
    const decision = req.body?.decision as UserDecision | undefined;

    if (!evaluationId || !/^eval_[a-z0-9-]+$/i.test(evaluationId)) {
      res.status(400).json({ error: 'INVALID_ID', message: 'Invalid evaluation ID.' });
      return;
    }

    if (!decision || !VALID_DECISIONS.has(decision)) {
      res.status(400).json({ error: 'INVALID_DECISION', message: 'Invalid decision value.' });
      return;
    }

    const updated = db.updateDecision(evaluationId, decision);
    if (!updated) {
      res.status(404).json({ error: 'NOT_FOUND', message: 'Evaluation record not found.' });
      return;
    }

    res.json({ updated: true, evaluationId, decision });
  });

  app.delete('/api/v1/history', (_req: Request, res: Response) => {
    const deletedCount = db.clearHistory();
    res.json({ cleared: true, deletedCount });
  });

  // =========================================================================
  // APPLICATION 1: FINOMAL CONSUMER ENDPOINTS (Authenticated Consumer Only)
  // =========================================================================
  app.post('/api/v1/consumer/analyze', requireAuth, async (req: Request, res: Response) => {
    try {
      const caller = req.authUser!;
      const parsed = parseEvaluationInput(req.body as Partial<RiskEvaluationRequest> | null);
      if (!parsed.ok) {
        res.status(parsed.status).json({ error: parsed.error, message: parsed.message });
        return;
      }

      const channel = parsed.data.consentShareWithBank
        ? 'consumer_consented'
        : 'consumer_private';

      const { result, sharedMonitoringEvent, deduplicated } =
        await txService.analyzeTransaction({
          request: parsed.data,
          actorUid: caller.uid,
          channel,
        });

      res.json({
        ...result,
        deduplicated,
        sharedWithBank: Boolean(sharedMonitoringEvent),
        sharedEventId: sharedMonitoringEvent?.eventId ?? null,
      });
    } catch {
      res.status(500).json({
        error: 'CONSUMER_ANALYSIS_FAILED',
        message: 'Unable to analyze transaction right now.',
      });
    }
  });

  app.get('/api/v1/consumer/dashboard', requireAuth, (req: Request, res: Response) => {
    const caller = req.authUser!;
    const records = db.listHistory(50, caller.uid);
    const reports = db.listFraudReports(caller.uid);

    const totalAnalysed = records.length;
    const suspiciousCount = records.filter(
      (r) => r.riskTier === 'MEDIUM' || r.riskTier === 'HIGH' || r.riskTier === 'CRITICAL'
    ).length;
    const criticalOrHighCount = records.filter(
      (r) => r.riskTier === 'HIGH' || r.riskTier === 'CRITICAL'
    ).length;
    const cancelledSafeCount = records.filter((r) => r.decision === 'cancelled').length;

    const recentAlerts = records
      .filter((r) => r.riskTier && r.riskTier !== 'LOW')
      .slice(0, 5);

    res.json({
      stats: {
        totalAnalysed,
        suspiciousCount,
        criticalOrHighCount,
        cancelledSafeCount,
        reportsSubmitted: reports.length,
      },
      recentAlerts,
      history: records.slice(0, 20),
    });
  });

  app.get('/api/v1/consumer/beneficiary', requireAuth, (req: Request, res: Response) => {
    const rawUpi = typeof req.query.upiId === 'string' ? req.query.upiId : '';
    const check = validateUpiId(rawUpi);
    if (!check.valid) {
      res.status(400).json({
        error: check.errorCode ?? 'INVALID_UPI_ID',
        message: check.errorMessage ?? 'Invalid UPI ID.',
      });
      return;
    }

    const assessment = beneficiaryService.assess({
      upiId: check.normalized,
      displayName: null,
      note: null,
      amount: null,
    });
    const network = networkService.analyzeTarget({
      upiId: check.normalized,
      clusterId: assessment.dbRecord?.clusterId ?? assessment.registryEntry?.clusterId,
    });

    res.json({
      upiId: check.normalized,
      recognizedHandle: assessment.recognizedHandle,
      intelRecord: assessment.dbRecord,
      syntheticMatch: assessment.registryEntry
        ? {
            label: assessment.registryEntry.registeredEntityLabel,
            verifiedMerchant: assessment.registryEntry.isVerifiedDemoMerchant,
            reportCount: assessment.registryEntry.syntheticReportCount,
            riskTier: assessment.registryEntry.riskTier,
            summary: assessment.registryEntry.summaryEn,
          }
        : null,
      relationshipSignals: {
        connectedFlaggedCount: network.summary.connectedFlaggedCount,
        shortestFlaggedHops: network.summary.shortestFlaggedHops,
        potentialMuleChain: network.summary.potentialMuleChain,
        clusterId: network.summary.clusterId,
      },
      reasons: [...assessment.reasons, ...network.reasons],
    });
  });

  app.get('/api/v1/consumer/reports', requireAuth, (req: Request, res: Response) => {
    const caller = req.authUser!;
    const reports = db.listFraudReports(caller.uid);
    res.json({ reports });
  });

  app.post('/api/v1/consumer/reports', requireAuth, (req: Request, res: Response) => {
    const caller = req.authUser!;
    const body = req.body as {
      suspectUpiId?: unknown;
      fraudType?: unknown;
      description?: unknown;
      amountLost?: unknown;
    } | null;

    if (!body || typeof body.suspectUpiId !== 'string') {
      res.status(400).json({ error: 'INVALID_UPI_ID', message: 'Suspect UPI ID is required.' });
      return;
    }

    const upiCheck = validateUpiId(body.suspectUpiId);
    if (!upiCheck.valid) {
      res.status(400).json({
        error: upiCheck.errorCode ?? 'INVALID_UPI_ID',
        message: upiCheck.errorMessage ?? 'Invalid suspect UPI ID.',
      });
      return;
    }

    const fraudType =
      typeof body.fraudType === 'string' && VALID_FRAUD_TYPES.has(body.fraudType as FraudReportType)
        ? (body.fraudType as FraudReportType)
        : 'other';

    const description =
      typeof body.description === 'string' ? body.description.trim().slice(0, 1000) : '';
    if (description.length < 10) {
      res.status(400).json({
        error: 'INVALID_DESCRIPTION',
        message: 'Please describe the suspicious activity in at least 10 characters.',
      });
      return;
    }
    if (detectSensitiveCredentialInput(description)) {
      res.status(400).json({
        error: 'SENSITIVE_CREDENTIAL_REJECTED',
        message: 'Do not include UPI PINs, OTPs, or card numbers in fraud reports.',
      });
      return;
    }

    let amountLost: number | undefined;
    if (body.amountLost !== undefined && body.amountLost !== null && body.amountLost !== '') {
      const n = Number(body.amountLost);
      if (!Number.isFinite(n) || n < 0 || n > 10_000_000) {
        res.status(400).json({ error: 'INVALID_AMOUNT', message: 'Invalid amount lost.' });
        return;
      }
      amountLost = Math.round(n * 100) / 100;
    }

    const report = investigationService.submitFraudReport({
      reporterUid: caller.uid,
      reporterEmail: caller.email || `${caller.uid}@consumer.local`,
      suspectUpiId: upiCheck.normalized,
      fraudType,
      description,
      amountLost,
    });

    res.status(201).json({ report });
  });

  // =========================================================================
  // APPLICATION 2: FINOMAL BANK INTELLIGENCE ENDPOINTS (RBAC Protected)
  // =========================================================================
  app.get('/api/v1/bank/me', requireAuth, (req: Request, res: Response) => {
    const caller = req.authUser!;
    res.json({
      uid: caller.uid,
      email: caller.email,
      emailVerified: caller.emailVerified,
      role: caller.bankRole,
      authorized: caller.bankRole !== null,
    });
  });

  app.get(
    '/api/v1/bank/dashboard',
    requireAuth,
    requireBankRole(['admin', 'investigator', 'analyst']),
    (_req: Request, res: Response) => {
      const analytics = db.getEnterpriseAnalytics();
      const recentEvents = db.listMonitoringEvents({ limit: 10 });
      const openReports = db
        .listFraudReports()
        .filter((r) => r.status === 'submitted' || r.status === 'under_review');

      res.json({
        analytics,
        recentEvents,
        pendingReportsCount: openReports.length,
      });
    }
  );

  app.get(
    '/api/v1/bank/monitoring',
    requireAuth,
    requireBankRole(['admin', 'investigator', 'analyst']),
    (req: Request, res: Response) => {
      const tierRaw = typeof req.query.riskTier === 'string' ? req.query.riskTier.toUpperCase() : 'ALL';
      const riskTier = VALID_RISK_TIERS.has(tierRaw as RiskTier) ? (tierRaw as RiskTier) : 'ALL';
      const search = typeof req.query.search === 'string' ? req.query.search.slice(0, 100) : '';
      const events = db.listMonitoringEvents({ riskTier, search, limit: 150 });
      res.json({ events });
    }
  );

  app.patch(
    '/api/v1/bank/monitoring/:eventId',
    requireAuth,
    requireBankRole(['admin', 'investigator']),
    (req: Request, res: Response) => {
      const eventId = typeof req.params.eventId === 'string' ? req.params.eventId.trim() : '';
      const triageStatus = req.body?.triageStatus as MonitoringTriageStatus | undefined;
      if (!eventId || !triageStatus || !VALID_TRIAGE.has(triageStatus)) {
        res.status(400).json({ error: 'INVALID_INPUT', message: 'Valid eventId and triageStatus required.' });
        return;
      }
      const updated = db.updateMonitoringTriage(eventId, triageStatus);
      if (!updated) {
        res.status(404).json({ error: 'NOT_FOUND', message: 'Monitoring event not found.' });
        return;
      }
      db.recordEcosystemAudit({
        actorUid: req.authUser!.uid,
        actorRole: req.authUser!.bankRole!,
        action: 'UPDATE_MONITORING_TRIAGE',
        targetType: 'shared_monitoring_event',
        targetId: eventId,
        summary: `Updated monitoring event triage status to ${triageStatus}`,
      });
      res.json({ updated: true, eventId, triageStatus });
    }
  );

  app.post(
    '/api/v1/bank/simulate',
    requireAuth,
    requireBankRole(['admin', 'investigator', 'analyst']),
    async (req: Request, res: Response) => {
      try {
        const caller = req.authUser!;
        const body = req.body as {
          scenarioId?: string;
          senderAccountRef?: string;
          beneficiaryUpiId?: string;
          displayName?: string;
          amount?: number;
          note?: string;
        } | null;

        const scenario = SYNTHETIC_SIMULATION_SCENARIOS.find((s) => s.id === body?.scenarioId);

        const targetUpi = scenario?.beneficiaryUpiId ?? body?.beneficiaryUpiId ?? '';
        const upiCheck = validateUpiId(targetUpi);
        if (!upiCheck.valid) {
          res.status(400).json({
            error: upiCheck.errorCode ?? 'INVALID_UPI_ID',
            message: upiCheck.errorMessage ?? 'Valid beneficiary UPI ID required for simulation.',
          });
          return;
        }

        const amount = scenario?.amount ?? Number(body?.amount ?? 1500);
        if (!Number.isFinite(amount) || amount <= 0 || amount > 1_000_000) {
          res.status(400).json({ error: 'INVALID_AMOUNT', message: 'Invalid simulation amount.' });
          return;
        }

        const request: RiskEvaluationRequest = {
          requestId: `sim_${crypto.randomUUID()}`,
          upiId: upiCheck.normalized,
          displayName: scenario?.displayName ?? (typeof body?.displayName === 'string' ? body.displayName : null),
          amount: Math.round(amount * 100) / 100,
          currency: 'INR',
          note: scenario?.note ?? (typeof body?.note === 'string' ? body.note : null),
          source: 'simulation',
          senderAccountRef:
            scenario?.senderAccountRef ??
            (typeof body?.senderAccountRef === 'string' && body.senderAccountRef.trim()
              ? body.senderAccountRef.trim().slice(0, 64)
              : 'acct-sim-bank'),
          consentShareWithBank: true,
        };

        const { result, sharedMonitoringEvent } = await txService.analyzeTransaction({
          request,
          actorUid: caller.uid,
          channel: 'bank_simulation',
        });

        res.status(201).json({ result, event: sharedMonitoringEvent });
      } catch {
        res.status(500).json({ error: 'SIMULATION_FAILED', message: 'Unable to run simulation.' });
      }
    }
  );

  app.get(
    '/api/v1/bank/network',
    requireAuth,
    requireBankRole(['admin', 'investigator', 'analyst']),
    (req: Request, res: Response) => {
      const targetUpi = typeof req.query.upiId === 'string' ? req.query.upiId.trim() : '';
      const events = db.listMonitoringEvents({ limit: 80 });
      const dynamicEdges = events.map((e) => ({
        id: `dyn_${e.eventId}`,
        from: e.senderAccountRef,
        to: e.beneficiaryUpiId,
        relationship: 'payment' as const,
        amount: e.amount,
        suspicious: e.riskTier !== 'LOW',
      }));
      const dynamicNodes = events.flatMap((e) => [
        {
          id: e.senderAccountRef,
          label: e.senderAccountRef,
          type: 'sender' as const,
          riskTier: e.riskTier,
          riskScore: e.riskScore,
          flagged: e.riskTier === 'CRITICAL',
        },
        {
          id: e.beneficiaryUpiId,
          label: e.beneficiaryUpiId.split('@')[0],
          type: 'beneficiary' as const,
          riskTier: e.riskTier,
          riskScore: e.riskScore,
          flagged: e.riskTier === 'HIGH' || e.riskTier === 'CRITICAL',
        },
      ]);

      if (targetUpi) {
        const focused = networkService.analyzeTarget({ upiId: targetUpi });
        res.json({ focused, ...networkService.getFullGraph(dynamicEdges, dynamicNodes) });
        return;
      }

      res.json(networkService.getFullGraph(dynamicEdges, dynamicNodes));
    }
  );

  app.get(
    '/api/v1/bank/beneficiaries',
    requireAuth,
    requireBankRole(['admin', 'investigator', 'analyst']),
    (_req: Request, res: Response) => {
      res.json({ beneficiaries: beneficiaryService.listAll() });
    }
  );

  app.post(
    '/api/v1/bank/beneficiaries/flag',
    requireAuth,
    requireBankRole(['admin', 'investigator']),
    (req: Request, res: Response) => {
      const body = req.body as {
        upiId?: string;
        label?: string;
        riskTier?: RiskTier;
        riskScore?: number;
        verifiedMerchant?: boolean;
        clusterId?: string;
        summary?: string;
      } | null;

      if (!body?.upiId) {
        res.status(400).json({ error: 'INVALID_UPI_ID', message: 'upiId is required.' });
        return;
      }
      const check = validateUpiId(body.upiId);
      if (!check.valid) {
        res.status(400).json({ error: 'INVALID_UPI_ID', message: check.errorMessage || 'Invalid UPI ID.' });
        return;
      }

      const riskTier = body.riskTier && VALID_RISK_TIERS.has(body.riskTier) ? body.riskTier : 'HIGH';
      const riskScore =
        typeof body.riskScore === 'number' && Number.isFinite(body.riskScore)
          ? Math.max(0, Math.min(100, Math.round(body.riskScore)))
          : riskTier === 'CRITICAL'
            ? 90
            : riskTier === 'HIGH'
              ? 70
              : riskTier === 'MEDIUM'
                ? 40
                : 10;

      const updated = beneficiaryService.flagOrUpdate({
        upiId: check.normalized,
        label: (body.label || check.normalized.split('@')[0]).trim().slice(0, 120),
        riskTier,
        riskScore,
        verifiedMerchant: Boolean(body.verifiedMerchant),
        clusterId: body.clusterId?.trim().slice(0, 64),
        summary: (body.summary || 'Updated by FINOMAL Bank Intelligence.').trim().slice(0, 400),
      });

      db.recordEcosystemAudit({
        actorUid: req.authUser!.uid,
        actorRole: req.authUser!.bankRole!,
        action: 'UPDATE_BENEFICIARY_INTEL',
        targetType: 'beneficiary',
        targetId: check.normalized,
        summary: `Set ${check.normalized} to ${riskTier} (${riskScore}/100)`,
      });

      res.json({ beneficiary: updated });
    }
  );

  app.get(
    '/api/v1/bank/investigations',
    requireAuth,
    requireBankRole(['admin', 'investigator', 'analyst']),
    (_req: Request, res: Response) => {
      const cases = db.listInvestigationCases();
      res.json({ cases });
    }
  );

  app.post(
    '/api/v1/bank/investigations',
    requireAuth,
    requireBankRole(['admin', 'investigator', 'analyst']),
    (req: Request, res: Response) => {
      const body = req.body as {
        title?: string;
        targetUpiId?: string;
        severity?: 'MEDIUM' | 'HIGH' | 'CRITICAL';
        assignedToEmail?: string;
        linkedEventId?: string;
        linkedReportId?: string;
        findingsSummary?: string;
      } | null;

      if (!body?.title || body.title.trim().length < 4 || !body.targetUpiId) {
        res.status(400).json({
          error: 'INVALID_CASE',
          message: 'Case title (min 4 chars) and targetUpiId are required.',
        });
        return;
      }

      const upiCheck = validateUpiId(body.targetUpiId);
      if (!upiCheck.valid) {
        res.status(400).json({ error: 'INVALID_UPI_ID', message: upiCheck.errorMessage || 'Invalid UPI ID.' });
        return;
      }

      const severity =
        body.severity === 'CRITICAL' || body.severity === 'HIGH' || body.severity === 'MEDIUM'
          ? body.severity
          : 'HIGH';

      const created = investigationService.createCase({
        title: body.title.slice(0, 160),
        targetUpiId: upiCheck.normalized,
        severity,
        createdByUid: req.authUser!.uid,
        actorRole: req.authUser!.bankRole!,
        assignedToEmail: body.assignedToEmail?.trim().slice(0, 160),
        linkedEventId: body.linkedEventId?.trim().slice(0, 128),
        linkedReportId: body.linkedReportId?.trim().slice(0, 128),
        findingsSummary: body.findingsSummary?.trim().slice(0, 1000),
      });

      res.status(201).json({ caseRecord: created });
    }
  );

  app.patch(
    '/api/v1/bank/investigations/:caseId',
    requireAuth,
    requireBankRole(['admin', 'investigator']),
    (req: Request, res: Response) => {
      const caseId = typeof req.params.caseId === 'string' ? req.params.caseId.trim() : '';
      const body = req.body as {
        status?: InvestigationStatus;
        severity?: 'MEDIUM' | 'HIGH' | 'CRITICAL';
        assignedToEmail?: string;
        findingsSummary?: string;
      } | null;

      if (!caseId) {
        res.status(400).json({ error: 'INVALID_CASE_ID', message: 'Invalid caseId.' });
        return;
      }

      if (body?.status && !VALID_CASE_STATUSES.has(body.status)) {
        res.status(400).json({ error: 'INVALID_STATUS', message: 'Invalid investigation status.' });
        return;
      }

      const existing = db.listInvestigationCases().find((c) => c.caseId === caseId);
      if (!existing) {
        res.status(404).json({ error: 'NOT_FOUND', message: 'Investigation case not found.' });
        return;
      }

      if (existing.status === 'closed' && req.authUser!.bankRole !== 'admin') {
        res.status(403).json({
          error: 'CASE_CLOSED',
          message: 'Closed cases can only be reopened or modified by an Administrator.',
        });
        return;
      }

      const updated = investigationService.updateCase({
        caseId,
        actorUid: req.authUser!.uid,
        actorRole: req.authUser!.bankRole!,
        status: body?.status,
        severity: body?.severity,
        assignedToEmail: body?.assignedToEmail?.trim().slice(0, 160),
        findingsSummary: body?.findingsSummary?.trim().slice(0, 1000),
      });

      res.json({ caseRecord: updated });
    }
  );

  app.get(
    '/api/v1/bank/investigations/:caseId/notes',
    requireAuth,
    requireBankRole(['admin', 'investigator', 'analyst']),
    (req: Request, res: Response) => {
      const caseId = typeof req.params.caseId === 'string' ? req.params.caseId.trim() : '';
      res.json({ notes: db.listInvestigationNotes(caseId) });
    }
  );

  app.post(
    '/api/v1/bank/investigations/:caseId/notes',
    requireAuth,
    requireBankRole(['admin', 'investigator']),
    (req: Request, res: Response) => {
      const caseId = typeof req.params.caseId === 'string' ? req.params.caseId.trim() : '';
      const content = typeof req.body?.content === 'string' ? req.body.content.trim().slice(0, 1000) : '';
      if (!caseId || content.length < 2) {
        res.status(400).json({ error: 'INVALID_NOTE', message: 'Finding note content is required.' });
        return;
      }

      const existing = db.listInvestigationCases().find((c) => c.caseId === caseId);
      if (!existing) {
        res.status(404).json({ error: 'NOT_FOUND', message: 'Case not found.' });
        return;
      }
      if (existing.status === 'closed') {
        res.status(403).json({ error: 'CASE_CLOSED', message: 'Cannot add notes to a closed case.' });
        return;
      }

      const note = investigationService.addFindingNote({
        caseId,
        authorUid: req.authUser!.uid,
        authorEmail: req.authUser!.email || 'investigator@finomal',
        actorRole: req.authUser!.bankRole!,
        content,
      });

      res.status(201).json({ note });
    }
  );

  app.get(
    '/api/v1/bank/reports-queue',
    requireAuth,
    requireBankRole(['admin', 'investigator', 'analyst']),
    (_req: Request, res: Response) => {
      res.json({ reports: db.listFraudReports() });
    }
  );

  app.patch(
    '/api/v1/bank/reports-queue/:reportId',
    requireAuth,
    requireBankRole(['admin', 'investigator']),
    (req: Request, res: Response) => {
      const reportId = typeof req.params.reportId === 'string' ? req.params.reportId.trim() : '';
      const status = req.body?.status as FraudReportStatus | undefined;
      const resolutionSummary =
        typeof req.body?.resolutionSummary === 'string'
          ? req.body.resolutionSummary.trim().slice(0, 500)
          : undefined;

      if (!reportId || !status || !VALID_REPORT_STATUSES.has(status)) {
        res.status(400).json({ error: 'INVALID_STATUS', message: 'Valid reportId and status required.' });
        return;
      }

      const updated = investigationService.triageFraudReport({
        reportId,
        actorUid: req.authUser!.uid,
        actorRole: req.authUser!.bankRole!,
        status,
        resolutionSummary,
      });

      if (!updated) {
        res.status(404).json({ error: 'NOT_FOUND', message: 'Fraud report not found.' });
        return;
      }
      res.json({ report: updated });
    }
  );

  app.get(
    '/api/v1/bank/intelligence-reports',
    requireAuth,
    requireBankRole(['admin', 'investigator', 'analyst']),
    (_req: Request, res: Response) => {
      const analytics = db.getEnterpriseAnalytics();
      const events = db.listMonitoringEvents({ limit: 100 });
      const beneficiaries = db.listBeneficiaryIntel();
      const cases = db.listInvestigationCases();

      res.json({
        generatedAt: new Date().toISOString(),
        dailySummary: {
          ...analytics,
          averageRiskScore:
            events.length > 0
              ? Math.round(events.reduce((s, e) => s + e.riskScore, 0) / events.length)
              : 0,
          totalExposureInr: events
            .filter((e) => e.riskTier === 'HIGH' || e.riskTier === 'CRITICAL')
            .reduce((s, e) => s + e.amount, 0),
        },
        topSuspiciousBeneficiaries: beneficiaries.filter((b) => b.riskScore >= 30),
        highRiskTransactions: events.filter(
          (e) => e.riskTier === 'HIGH' || e.riskTier === 'CRITICAL'
        ),
        activeInvestigationsCount: cases.filter((c) => c.status !== 'closed').length,
      });
    }
  );

  app.get(
    '/api/v1/bank/roles',
    requireAuth,
    requireBankRole(['admin', 'investigator', 'analyst']),
    (_req: Request, res: Response) => {
      res.json({ users: db.listBankUsers() });
    }
  );

  app.post(
    '/api/v1/bank/roles',
    requireAuth,
    requireBankRole(['admin']),
    (req: Request, res: Response) => {
      const body = req.body as {
        uid?: string;
        email?: string;
        displayName?: string;
        role?: BankRole;
        department?: string;
        active?: boolean;
      } | null;

      if (
        !body?.email ||
        !body.email.includes('@') ||
        !body.displayName ||
        !body.role ||
        !VALID_BANK_ROLES.has(body.role)
      ) {
        res.status(400).json({
          error: 'INVALID_ROLE_PAYLOAD',
          message: 'Valid email, displayName, and role (admin/investigator/analyst) required.',
        });
        return;
      }

      const assignedUid =
        typeof body.uid === 'string' && body.uid.trim().length > 0
          ? body.uid.trim().slice(0, 128)
          : `pending_${body.email.trim().toLowerCase().replace(/[^a-z0-9]/g, '_')}`;

      const record = db.upsertBankUser({
        uid: assignedUid,
        email: body.email.trim().toLowerCase().slice(0, 160),
        displayName: body.displayName.trim().slice(0, 100),
        role: body.role,
        department: (body.department || 'Financial Security Operations').trim().slice(0, 100),
        active: body.active !== false,
      });

      db.recordEcosystemAudit({
        actorUid: req.authUser!.uid,
        actorRole: 'admin',
        action: 'ASSIGN_BANK_ROLE',
        targetType: 'bank_user',
        targetId: record.uid,
        summary: `Assigned role ${record.role} (${record.active ? 'active' : 'inactive'}) to ${record.email}`,
      });

      res.json({ user: record });
    }
  );

  app.get(
    '/api/v1/bank/audit-logs',
    requireAuth,
    requireBankRole(['admin', 'investigator']),
    (_req: Request, res: Response) => {
      res.json({ logs: db.listEcosystemAuditLogs(100) });
    }
  );

  // =========================================================================
  // FINOMAL AI WORKSPACE ENDPOINTS (Role & Scope Isolated)
  // =========================================================================
  app.get('/api/v1/workspace/datasets', optionalAuth, (req: Request, res: Response) => {
    const scopeParam =
      req.query.scope === 'bank' || req.query.scope === 'consumer' ? req.query.scope : 'auto';
    const datasets = workspaceService.listDatasets(req.authUser, scopeParam);
    res.json({ datasets });
  });

  app.post('/api/v1/workspace/ask', optionalAuth, async (req: Request, res: Response) => {
    const body = req.body as {
      datasetId?: unknown;
      question?: unknown;
      language?: unknown;
    } | null;

    const validDatasetIds = new Set<WorkspaceDatasetId>([
      'monitoring_stream',
      'beneficiary_registry',
      'fraud_reports_queue',
      'investigation_cases',
      'my_safety_checks',
      'my_fraud_reports',
      'demo_transactions',
    ]);

    if (!body || typeof body.datasetId !== 'string' || !validDatasetIds.has(body.datasetId as WorkspaceDatasetId)) {
      res.status(400).json({ error: 'INVALID_DATASET', message: 'Choose a valid dataset.' });
      return;
    }

    const question = typeof body.question === 'string' ? body.question.trim().slice(0, 500) : '';
    if (question.length < 3) {
      res.status(400).json({
        error: 'INVALID_QUESTION',
        message: 'Please enter a question (at least 3 characters).',
      });
      return;
    }
    if (detectSensitiveCredentialInput(question)) {
      res.status(400).json({
        error: 'SENSITIVE_CREDENTIAL_REJECTED',
        message: 'Never enter UPI PINs, OTPs, or card numbers into FINOMAL Workspace.',
      });
      return;
    }

    const language =
      typeof body.language === 'string' && body.language.trim().length >= 2
        ? (body.language.trim() as import('../shared/types').Language)
        : 'en';

    const outcome = await workspaceService.askDataset({
      datasetId: body.datasetId as WorkspaceDatasetId,
      question,
      language,
      caller: req.authUser,
    });

    if (!outcome.ok) {
      res.status(outcome.status).json({ error: outcome.error, message: outcome.message });
      return;
    }

    res.json(outcome.data);
  });

  app.use('/api/', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'NOT_FOUND', message: 'API endpoint not found.' });
  });

  return { app, db };
}
