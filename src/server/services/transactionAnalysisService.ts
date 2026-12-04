import crypto from 'node:crypto';
import type {
  MonitoringEventRecord,
  RiskEvaluationRequest,
  RiskEvaluationResult,
} from '../../shared/types';
import type { FinomalDatabase } from '../db';
import type { FraudRiskEngine } from '../riskEngine';

export class TransactionAnalysisService {
  constructor(
    private readonly engine: FraudRiskEngine,
    private readonly db: FinomalDatabase
  ) {}

  async analyzeTransaction(input: {
    request: RiskEvaluationRequest;
    actorUid?: string;
    channel: 'consumer_consented' | 'bank_simulation' | 'consumer_private';
  }): Promise<{
    result: RiskEvaluationResult;
    sharedMonitoringEvent: MonitoringEventRecord | null;
    deduplicated: boolean;
  }> {
    const existing = this.db.findByRequestId(input.request.requestId);
    if (existing) {
      return { result: existing, sharedMonitoringEvent: null, deduplicated: true };
    }

    const result = await this.engine.evaluate({
      ...input.request,
      ownerUid: input.actorUid ?? input.request.ownerUid,
    });

    this.db.saveEvaluation(result, input.request.source, input.actorUid);

    let sharedMonitoringEvent: MonitoringEventRecord | null = null;
    const shouldShareToBank =
      input.channel === 'bank_simulation' ||
      (input.channel === 'consumer_consented' && input.request.consentShareWithBank === true);

    if (shouldShareToBank) {
      const topReason =
        result.reasons[0]?.titleEn ??
        result.headlineEn;

      sharedMonitoringEvent = {
        eventId: `evt_${crypto.randomUUID().slice(0, 12)}`,
        sourceUid: input.actorUid || 'system_sim',
        channel: input.channel === 'bank_simulation' ? 'bank_simulation' : 'consumer_consented',
        consentGranted: true,
        senderAccountRef:
          input.request.senderAccountRef ||
          (input.actorUid ? `usr-${input.actorUid.slice(0, 6)}` : 'acct-consumer'),
        beneficiaryUpiId: result.upiId,
        amount: result.amount ?? 1,
        currency: result.currency,
        riskScore: result.riskScore,
        riskTier: result.riskTier,
        category: result.category,
        ruleScore: result.scoreBreakdown.ruleScore,
        beneficiaryScore: result.scoreBreakdown.beneficiaryScore,
        behaviouralScore: result.scoreBreakdown.behaviouralScore,
        networkScore: result.scoreBreakdown.networkScore,
        topReason,
        reasons: result.reasons,
        triageStatus: result.riskTier === 'CRITICAL' ? 'escalated' : 'new',
        analyzedAt: result.analyzedAt,
      };

      this.db.saveMonitoringEvent(sharedMonitoringEvent);

      if (input.actorUid) {
        this.db.recordEcosystemAudit({
          actorUid: input.actorUid,
          actorRole: input.channel === 'bank_simulation' ? 'analyst' : 'consumer',
          action:
            input.channel === 'bank_simulation'
              ? 'SIMULATE_TRANSACTION'
              : 'CONSENT_SHARE_TRANSACTION',
          targetType: 'shared_monitoring_event',
          targetId: sharedMonitoringEvent.eventId,
          summary: `Analyzed ${result.upiId} (score ${result.riskScore}/100, ${result.riskTier})`,
        });
      }
    }

    return { result, sharedMonitoringEvent, deduplicated: false };
  }
}
