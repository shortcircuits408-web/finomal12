export type Language =
  | 'en'
  | 'hi'
  | 'ta'
  | 'te'
  | 'kn'
  | 'ml'
  | 'bn'
  | 'mr'
  | 'gu'
  | 'pa'
  | 'or'
  | 'as'
  | 'ur'
  | 'kok'
  | 'mni'
  | 'ne'
  | 'ks'
  | 'sd'
  | 'mai'
  | 'doi'
  | 'brx'
  | 'sat'
  | 'sa'
  | 'bho'
  | 'raj'
  | 'hne'
  | 'bgc'
  | 'tcy'
  | 'mag'
  | 'awa'
  | 'mwr'
  | 'lus'
  | 'kha'
  | 'grt'
  | 'trp'
  | 'lbj'
  | 'gon'
  | 'bhb'
  | 'kru'
  | 'sip'
  | 'unr'
  | 'hoc'
  | 'kfa'
  | 'nag';

export type ThemeMode = 'light' | 'dark';

export type PortalMode = 'portal' | 'consumer' | 'bank' | 'workspace';

export type RiskCategory =
  | 'LOW_RISK_INDICATORS'
  | 'SUSPICIOUS'
  | 'HIGH_RISK'
  | 'UNKNOWN';

export type RiskTier = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type BankRole = 'admin' | 'investigator' | 'analyst';

export type CheckSource = 'qr_camera' | 'qr_image' | 'qr_demo' | 'manual_upi' | 'simulation';

export type UserDecision = 'pending' | 'cancelled' | 'continued_to_upi';

export type FraudReportType =
  | 'kyc_scam'
  | 'refund_trap'
  | 'lottery_advance'
  | 'marketplace_fraud'
  | 'impersonation'
  | 'other';

export type FraudReportStatus =
  | 'submitted'
  | 'under_review'
  | 'confirmed_fraud'
  | 'dismissed'
  | 'resolved';

export type InvestigationStatus = 'open' | 'investigating' | 'escalated' | 'closed';

export type MonitoringTriageStatus = 'new' | 'monitoring' | 'escalated' | 'cleared';

export interface ParsedUpiPayload {
  rawUri: string;
  upiId: string;
  displayName: string | null;
  amount: number | null;
  currency: string;
  note: string | null;
  merchantCode: string | null;
  transactionRef: string | null;
  isValid: boolean;
  warnings: string[];
}

export interface RiskReason {
  code: string;
  severity: 'info' | 'warning' | 'critical';
  titleEn: string;
  titleTa: string;
  detailEn: string;
  detailTa: string;
  engineSource?: 'rule' | 'beneficiary' | 'behavioural' | 'network';
  points?: number;
  meta?: Record<string, string | number | boolean>;
}

export interface IndicatorCheckItem {
  id: string;
  nameEn: string;
  nameTa: string;
  status: 'checked' | 'unavailable';
  summaryEn: string;
  summaryTa: string;
  meta?: Record<string, string | number | boolean>;
}

export interface ScoreBreakdown {
  ruleScore: number;
  beneficiaryScore: number;
  behaviouralScore: number;
  networkScore: number;
  totalScore: number;
  mlFeatureVector: {
    amountNormalized: number;
    velocity24h: number;
    isNewBeneficiary: boolean;
    unrecognizedHandle: boolean;
    lexicalHitCount: number;
    beneficiaryReportCount: number;
    graphHopDistance: number | null;
    modelArchitecture: string;
  };
}

export interface NetworkNode {
  id: string;
  label: string;
  type: 'sender' | 'beneficiary' | 'mule' | 'merchant';
  riskTier: RiskTier;
  riskScore: number;
  flagged: boolean;
  clusterId?: string;
}

export interface NetworkEdge {
  id: string;
  from: string;
  to: string;
  relationship: 'payment' | 'mule_relay' | 'shared_device' | 'cluster_link';
  amount?: number;
  suspicious: boolean;
}

export interface FraudNetworkSummary {
  connectedFlaggedCount: number;
  shortestFlaggedHops: number | null;
  potentialMuleChain: boolean;
  clusterId: string | null;
  connectedAccounts: string[];
  nodes: NetworkNode[];
  edges: NetworkEdge[];
}

export interface RiskEvaluationRequest {
  requestId: string;
  upiId: string;
  displayName?: string | null;
  amount?: number | null;
  currency?: string;
  note?: string | null;
  merchantCode?: string | null;
  source: CheckSource;
  senderAccountRef?: string;
  consentShareWithBank?: boolean;
  ownerUid?: string;
  isNewBeneficiary?: boolean;
}

export interface RiskEvaluationResult {
  evaluationId: string;
  requestId: string;
  upiId: string;
  displayName: string | null;
  amount: number | null;
  currency: string;
  category: RiskCategory;
  riskScore: number;
  riskTier: RiskTier;
  scoreBreakdown: ScoreBreakdown;
  recommendationsEn: string[];
  networkSummary: FraudNetworkSummary;
  behaviouralSummary: {
    velocity24h: number;
    isNewBeneficiary: boolean;
    amountAnomalyFlag: boolean;
    patternSummary: string;
  };
  isSyntheticDemo: boolean;
  providerName: string;
  analyzedAt: string;
  headlineEn: string;
  headlineTa: string;
  guidanceEn: string;
  guidanceTa: string;
  safetyReminderEn: string;
  safetyReminderTa: string;
  reasons: RiskReason[];
  indicatorsChecked: IndicatorCheckItem[];
  indicatorsUnavailable: IndicatorCheckItem[];
  recommendedAction: 'cancel_recommended' | 'verify_first' | 'proceed_with_caution';
  mlFeaturesSummary: {
    modelVersion: string;
    calibrationNoticeEn: string;
    calibrationNoticeTa: string;
    signalTier: 'low' | 'moderate' | 'elevated' | 'insufficient_data';
  };
}

export interface HistoryRecord {
  evaluationId: string;
  upiId: string;
  displayName: string | null;
  amount: number | null;
  currency: string;
  category: RiskCategory;
  riskScore?: number;
  riskTier?: RiskTier;
  source: CheckSource;
  decision: UserDecision;
  isSyntheticDemo: boolean;
  headlineEn: string;
  headlineTa: string;
  analyzedAt: string;
}

export interface DemoQrTestCase {
  id: string;
  labelEn: string;
  labelTa: string;
  expectedCategory: RiskCategory;
  descriptionEn: string;
  descriptionTa: string;
  qrPayload: string;
  upiId: string;
  displayName: string;
  amount: number | null;
}

export interface BeneficiaryIntelRecord {
  beneficiaryKey: string;
  upiId: string;
  label: string;
  riskTier: RiskTier;
  riskScore: number;
  reportCount: number;
  verifiedMerchant: boolean;
  clusterId?: string;
  tags: string[];
  summary: string;
  updatedAt: string;
}

export interface MonitoringEventRecord {
  eventId: string;
  sourceUid: string;
  channel: 'consumer_consented' | 'bank_simulation';
  consentGranted: boolean;
  senderAccountRef: string;
  beneficiaryUpiId: string;
  amount: number;
  currency: string;
  riskScore: number;
  riskTier: RiskTier;
  category: RiskCategory;
  ruleScore: number;
  beneficiaryScore: number;
  behaviouralScore: number;
  networkScore: number;
  topReason: string;
  reasons: RiskReason[];
  triageStatus: MonitoringTriageStatus;
  analyzedAt: string;
}

export interface FraudReportRecord {
  reportId: string;
  reporterUid: string;
  reporterEmail: string;
  suspectUpiId: string;
  fraudType: FraudReportType;
  description: string;
  amountLost?: number;
  status: FraudReportStatus;
  assignedToUid?: string;
  resolutionSummary?: string;
  createdAt: string;
  updatedAt: string;
}

export interface InvestigationCaseRecord {
  caseId: string;
  title: string;
  targetUpiId: string;
  severity: 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: InvestigationStatus;
  createdByUid: string;
  assignedToUid?: string;
  assignedToEmail?: string;
  linkedEventId?: string;
  linkedReportId?: string;
  findingsSummary?: string;
  createdAt: string;
  updatedAt: string;
}

export interface InvestigationNoteRecord {
  noteId: string;
  caseId: string;
  authorUid: string;
  authorEmail: string;
  content: string;
  createdAt: string;
}

export interface BankUserRecord {
  uid: string;
  email: string;
  displayName: string;
  role: BankRole;
  department: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuditLogRecord {
  logId: string;
  actorUid: string;
  actorRole: 'consumer' | BankRole;
  action: string;
  targetType: string;
  targetId: string;
  summary: string;
  createdAt: string;
}

export interface DailyTrendPoint {
  date: string;
  total: number;
  suspicious: number;
  critical: number;
}
