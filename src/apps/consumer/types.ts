import type {
  HistoryRecord,
  RiskEvaluationResult,
  RiskReason,
  RiskTier,
} from '../../shared/types';

export type ConsumerTab = 'dashboard' | 'check' | 'beneficiary' | 'history' | 'reports' | 'workspace' | 'profile';

export interface ConsumerDashboardResponse {
  stats: {
    totalAnalysed: number;
    suspiciousCount: number;
    criticalOrHighCount: number;
    cancelledSafeCount: number;
    reportsSubmitted: number;
  };
  recentAlerts: HistoryRecord[];
  history: HistoryRecord[];
}

export interface ConsumerAnalyzeResponse extends RiskEvaluationResult {
  deduplicated?: boolean;
  sharedWithBank: boolean;
  sharedEventId: string | null;
}

export interface BeneficiaryAnalysisResponse {
  upiId: string;
  recognizedHandle: boolean;
  intelRecord: {
    beneficiaryKey: string;
    upiId: string;
    label: string;
    riskTier: RiskTier;
    riskScore: number;
    reportCount: number;
    verifiedMerchant: boolean;
    clusterId?: string;
    summary: string;
  } | null;
  syntheticMatch: {
    label: string;
    verifiedMerchant: boolean;
    reportCount: number;
    riskTier: RiskTier;
    summary: string;
  } | null;
  relationshipSignals: {
    connectedFlaggedCount: number;
    shortestFlaggedHops: number | null;
    potentialMuleChain: boolean;
    clusterId?: string;
  };
  reasons: RiskReason[];
}
