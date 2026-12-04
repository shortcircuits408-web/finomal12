import express, { type NextFunction, type Request, type Response } from 'express';
import type { CheckSource, RiskEvaluationRequest, UserDecision } from '../shared/types';
import { detectSensitiveCredentialInput, validateUpiId } from '../shared/upiParser';
import { FinomalDatabase } from './db';
import {
  FraudRiskEngine,
  SyntheticDemoIntelligenceProvider,
  type FraudIntelligenceProvider,
} from './riskEngine';
import { SYNTHETIC_DEMO_QR_CASES } from './syntheticDataset';

export interface AppOptions {
  dbPath?: string;
  provider?: FraudIntelligenceProvider;
  rateLimitWindowMs?: number;
  rateLimitMax?: number;
}

const VALID_SOURCES = new Set<CheckSource>(['qr_camera', 'qr_image', 'qr_demo', 'manual_upi']);
const VALID_DECISIONS = new Set<UserDecision>(['pending', 'cancelled', 'continued_to_upi']);

export function createFinomalApp(options: AppOptions = {}) {
  const app = express();
  const db = new FinomalDatabase(options.dbPath);
  const provider = options.provider ?? new SyntheticDemoIntelligenceProvider();
  const engine = new FraudRiskEngine(provider);

  const windowMs =
    options.rateLimitWindowMs ?? Number(process.env.FINOMAL_RATE_LIMIT_WINDOW_MS || 60_000);
  const maxRequests =
    options.rateLimitMax ?? Number(process.env.FINOMAL_RATE_LIMIT_MAX || 60);

  const rateBuckets = new Map<string, number[]>();

  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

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
        message: 'Too many risk-check requests. Please wait a moment before trying again.',
      });
      return;
    }
    hits.push(now);
    rateBuckets.set(key, hits);
    next();
  });

  app.get('/api/v1/health', (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
      service: 'finomal-shield-api',
      provider: provider.providerName,
      isSyntheticDemo: provider.isSyntheticDemo,
      timestamp: new Date().toISOString(),
    });
  });

  app.get('/api/v1/demo-cases', (_req: Request, res: Response) => {
    res.json({
      isSyntheticDemo: true,
      cases: SYNTHETIC_DEMO_QR_CASES,
    });
  });

  app.post('/api/v1/risk/evaluate', async (req: Request, res: Response) => {
    try {
      const body = req.body as Partial<RiskEvaluationRequest> | null;
      if (!body || typeof body !== 'object') {
        res.status(400).json({ error: 'INVALID_PAYLOAD', message: 'Request body must be JSON.' });
        return;
      }

      const requestId =
        typeof body.requestId === 'string' && body.requestId.trim().length >= 6
          ? body.requestId.trim().slice(0, 64)
          : '';

      if (!requestId) {
        res.status(400).json({
          error: 'MISSING_REQUEST_ID',
          message: 'A valid requestId is required for safe duplicate handling.',
        });
        return;
      }

      const existing = db.findByRequestId(requestId);
      if (existing) {
        res.json({ ...existing, deduplicated: true });
        return;
      }

      if (typeof body.upiId !== 'string') {
        res.status(400).json({ error: 'INVALID_UPI_ID', message: 'upiId must be a string.' });
        return;
      }

      const upiValidation = validateUpiId(body.upiId);
      if (!upiValidation.valid) {
        res.status(400).json({
          error: upiValidation.errorCode ?? 'INVALID_UPI_ID',
          message: upiValidation.errorMessage ?? 'Invalid UPI ID.',
        });
        return;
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
        res.status(400).json({
          error: 'SENSITIVE_CREDENTIAL_REJECTED',
          message: 'FINOMAL Shield never collects UPI PINs, OTPs, or card numbers. Input rejected.',
        });
        return;
      }

      let amount: number | null = null;
      if (body.amount !== undefined && body.amount !== null) {
        if (
          typeof body.amount !== 'number' ||
          !Number.isFinite(body.amount) ||
          body.amount <= 0 ||
          body.amount > 1_000_000
        ) {
          res.status(400).json({
            error: 'INVALID_AMOUNT',
            message: 'Amount must be a positive number up to ₹10,00,000.',
          });
          return;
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

      const result = await engine.evaluate({
        requestId,
        upiId: upiValidation.normalized,
        displayName,
        amount,
        currency,
        note,
        merchantCode,
        source,
      });

      db.saveEvaluation(result, source);
      res.json(result);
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

  app.use('/api/', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'NOT_FOUND', message: 'API endpoint not found.' });
  });

  return { app, db };
}
