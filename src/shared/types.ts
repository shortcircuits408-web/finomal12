export type Language = 'en' | 'ta';

export type ThemeMode = 'light' | 'dark';

export type RiskCategory =
  | 'LOW_RISK_INDICATORS'
  | 'SUSPICIOUS'
  | 'HIGH_RISK'
  | 'UNKNOWN';

export type CheckSource = 'qr_camera' | 'qr_image' | 'qr_demo' | 'manual_upi';

export type UserDecision = 'pending' | 'cancelled' | 'continued_to_upi';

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
}

export interface IndicatorCheckItem {
  id: string;
  nameEn: string;
  nameTa: string;
  status: 'checked' | 'unavailable';
  summaryEn: string;
  summaryTa: string;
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
}

export interface RiskEvaluationResult {
  evaluationId: string;
  requestId: string;
  upiId: string;
  displayName: string | null;
  amount: number | null;
  currency: string;
  category: RiskCategory;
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
