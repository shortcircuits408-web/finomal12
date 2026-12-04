import type { RiskEvaluationRequest } from '../shared/types';
import { FinomalDatabase } from './db';
import { FraudRiskEngine, SyntheticDemoIntelligenceProvider } from './riskEngine';
import { TransactionAnalysisService } from './services/transactionAnalysisService';
import { InvestigationService } from './services/investigationService';
import { FraudNetworkAnalysisService } from './services/fraudNetworkAnalysisService';
import { BeneficiaryRiskService } from './services/beneficiaryRiskService';

/**
 * Cloud Functions-ready service entrypoints sharing the exact same core domain services
 * as the Express API server. Can be deployed directly as Firebase Cloud Functions v2 HTTPS handlers.
 */
export function createSharedBackendRuntime(dbPath?: string) {
  const db = new FinomalDatabase(dbPath);
  const provider = new SyntheticDemoIntelligenceProvider();
  const engine = new FraudRiskEngine(provider, db);
  const transactionService = new TransactionAnalysisService(engine, db);
  const beneficiaryService = new BeneficiaryRiskService(db);
  const networkService = new FraudNetworkAnalysisService();
  const investigationService = new InvestigationService(db);

  return {
    db,
    provider,
    engine,
    transactionService,
    beneficiaryService,
    networkService,
    investigationService,
    async analyzeTransactionFn(
      request: RiskEvaluationRequest,
      actorUid: string,
      channel: 'consumer_consented' | 'bank_simulation' | 'consumer_private'
    ) {
      return transactionService.analyzeTransaction({ request, actorUid, channel });
    },
    beneficiaryLookupFn(upiId: string) {
      return beneficiaryService.assess({
        upiId,
        displayName: null,
        note: null,
        amount: null,
      });
    },
    fraudNetworkFn(upiId?: string) {
      return upiId ? networkService.analyzeTarget({ upiId }) : networkService.getFullGraph();
    },
  };
}
