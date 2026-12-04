import type {
  BankRole,
  BeneficiaryIntelRecord,
  DailyTrendPoint,
  MonitoringEventRecord,
  NetworkEdge,
  NetworkNode,
  RiskTier,
} from '../../shared/types';

export type BankTab =
  | 'dashboard'
  | 'workspace'
  | 'monitoring'
  | 'intelligence'
  | 'network'
  | 'investigations'
  | 'reports'
  | 'roles';

export interface BankMeResponse {
  uid: string;
  email: string;
  emailVerified: boolean;
  role: BankRole | null;
  authorized: boolean;
}

export interface SimulationScenario {
  id: string;
  label: string;
  description: string;
  senderAccountRef: string;
  beneficiaryUpiId: string;
  displayName: string;
  amount: number;
  note: string;
}

export interface EnterpriseAnalytics {
  totalTransactionsAnalysed: number;
  suspiciousTransactions: number;
  criticalTransactions: number;
  flaggedBeneficiaries: number;
  openInvestigations: number;
  tierDistribution: Record<RiskTier, number>;
  dailyTrends: DailyTrendPoint[];
}

export interface BankDashboardResponse {
  analytics: EnterpriseAnalytics;
  recentEvents: MonitoringEventRecord[];
  pendingReportsCount: number;
}

export interface NetworkGraphResponse {
  nodes: NetworkNode[];
  edges: NetworkEdge[];
  muleClusters: Array<{ clusterId: string; flaggedNodes: number; totalAmount: number }>;
  focused?: {
    summary: {
      connectedFlaggedCount: number;
      shortestFlaggedHops: number | null;
      potentialMuleChain: boolean;
      clusterId?: string;
    };
  };
}

export interface IntelligenceReportResponse {
  generatedAt: string;
  dailySummary: EnterpriseAnalytics & {
    averageRiskScore: number;
    totalExposureInr: number;
  };
  topSuspiciousBeneficiaries: BeneficiaryIntelRecord[];
  highRiskTransactions: MonitoringEventRecord[];
  activeInvestigationsCount: number;
}
