import type { RiskCategory } from '../shared/types';

export interface TranslationStrings {
  brandName: string;
  navHome: string;
  navHistory: string;
  navSafety: string;
  navSafetyShort: string;
  navSettings: string;
  scanQrCta: string;
  changeLanguageBtn: string;
  languagePickerTitle: string;
  languageSearchPlaceholder: string;
  popularLanguagesLabel: string;
  allLanguagesLabel: string;
  noLanguagesFound: string;
  heroTitle: string;
  heroSubtitle: string;
  privacyLine: string;
  demoNoticeBanner: string;
  howItWorksTitle: string;
  step1Short: string;
  step2Short: string;
  step3Short: string;
  manualCheckTitle: string;
  manualUpiLabel: string;
  manualUpiPlaceholder: string;
  pasteUpiBtn: string;
  pasteErrorMsg: string;
  manualAmountLabel: string;
  manualAmountPlaceholder: string;
  checkUpiBtn: string;
  quickDemoLabel: string;
  recentHistoryTitle: string;
  viewAllHistory: string;
  clearHistoryBtn: string;
  emptyHistoryTitle: string;
  emptyHistoryDesc: string;
  safetyHighlightsTitle: string;
  scannerTitle: string;
  scannerTabCamera: string;
  scannerTabUpload: string;
  scannerTabDemo: string;
  cameraUnavailableMsg: string;
  startCameraBtn: string;
  stopCameraBtn: string;
  uploadQrPrompt: string;
  uploadQrHint: string;
  pasteRawQrLabel: string;
  parseRawQrBtn: string;
  useDemoQrBtn: string;
  downloadQrBtn: string;
  reviewTitle: string;
  reviewSubtitle: string;
  fieldUpiId: string;
  fieldDisplayName: string;
  fieldAmount: string;
  fieldNote: string;
  fieldMerchantCode: string;
  notProvided: string;
  analyzeRiskBtn: string;
  backBtn: string;
  analyzingTitle: string;
  analyzingDesc: string;
  errorTitle: string;
  retryBtn: string;
  offlineBanner: string;
  syntheticTag: string;
  reasonsHeading: string;
  checkedHeading: string;
  unavailableHeading: string;
  modelBaselineLabel: string;
  decisionHeading: string;
  whatToDoLabel: string;
  listenBtn: string;
  stopListeningBtn: string;
  cancelPaymentBtn: string;
  continueToUpiBtn: string;
  cancelledSuccessMsg: string;
  handoffModalTitle: string;
  handoffModalBody: string;
  handoffChecklist1: string;
  handoffChecklist2: string;
  handoffChecklist3: string;
  confirmOpenUpiBtn: string;
  generatedIntentLabel: string;
  handoffPreparedMsg: string;
  copyIntentBtn: string;
  copiedLabel: string;
  closeBtn: string;
  settingsTitle: string;
  languageLabel: string;
  languageSubtitle: string;
  textSizeLabel: string;
  textSizeStandard: string;
  textSizeLarge: string;
  themeLabel: string;
  themeLight: string;
  themeDark: string;
  privacyControlsTitle: string;
  privacyPolicySummary: string;
  storedChecksLabel: string;
  filterAllLabel: string;
  validationInvalidUpi: string;
  validationInvalidAmount: string;
  validationNoQrInImage: string;
  validationInvalidQr: string;
  decisionLabels: Record<'pending' | 'cancelled' | 'continued_to_upi', string>;
  categoryShortLabels: Record<RiskCategory, string>;
  safetyGuides: Array<{
    id: string;
    title: string;
    summary: string;
    rule: string;
  }>;
  architectureTitle: string;
  architectureDesc: string;
  roadmapSteps: Array<{
    title: string;
    detail: string;
  }>;
}

export interface RiskLocalePack {
  categories: Record<
    RiskCategory,
    {
      headline: string;
      guidance: string;
      safetyReminder: string;
      whatToDo: string;
    }
  >;
  reasons: {
    LEXICAL_IMPERSONATION_PATTERN: { title: string; detail: string };
    LEXICAL_SUSPICIOUS_INDUCEMENT: { title: string; detail: string };
    UNRECOGNIZED_PSP_HANDLE: { title: string; detail: string };
    HIGH_VALUE_TRANSFER: { title: string; detail: string };
    SYNTHETIC_DEMO_NORMAL_PROFILE: { title: string; detail: string };
    SYNTHETIC_DEMO_SUSPICIOUS_REPORTS: { title: string; detail: string };
    SYNTHETIC_DEMO_HIGH_RISK_REPORTS: { title: string; detail: string };
    RECIPIENT_NOT_IN_DATASET: { title: string; detail: string };
  };
  indicators: {
    upi_syntax: { name: string; ok: string; uncommon: string };
    lexical_scam_rules: { name: string; flagged: string; clean: string };
    demo_registry: { name: string; unavailable: string; matched: string; notListed: string };
    live_npci_name: { name: string; summary: string };
    live_i4c_telemetry: { name: string; summary: string };
  };
  calibrationNotice: string;
  demoCases: {
    'demo-normal-tiffin': { label: string; description: string };
    'demo-suspicious-refund': { label: string; description: string };
    'demo-high-risk-kyc': { label: string; description: string };
    'demo-unknown-recipient': { label: string; description: string };
  };
}

export interface FullLocalePack {
  ui: TranslationStrings;
  risk: RiskLocalePack;
}
