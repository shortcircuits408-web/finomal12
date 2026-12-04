import crypto from 'node:crypto';
import type {
  IndicatorCheckItem,
  RiskEvaluationRequest,
  RiskEvaluationResult,
  RiskReason,
} from '../shared/types';
import {
  detectSensitiveCredentialInput,
  validateUpiId,
} from '../shared/upiParser';
import type { FinomalDatabase } from './db';
import { AlertNotificationService } from './services/alertNotificationService';
import { BehaviouralAnalysisService } from './services/behaviouralAnalysisService';
import { BeneficiaryRiskService } from './services/beneficiaryRiskService';
import { FraudNetworkAnalysisService } from './services/fraudNetworkAnalysisService';
import {
  SYNTHETIC_DEMO_REGISTRY,
  type SyntheticRegistryEntry,
} from './syntheticDataset';

export interface FraudIntelligenceProvider {
  readonly providerName: string;
  readonly isSyntheticDemo: boolean;
  lookupRecipient(upiId: string): Promise<SyntheticRegistryEntry | null>;
}

export class SyntheticDemoIntelligenceProvider implements FraudIntelligenceProvider {
  readonly providerName = 'FINOMAL Synthetic Demo Intelligence Provider';
  readonly isSyntheticDemo = true;

  async lookupRecipient(upiId: string): Promise<SyntheticRegistryEntry | null> {
    const normalized = upiId.trim().toLowerCase();
    return (
      SYNTHETIC_DEMO_REGISTRY.find((entry) => entry.upiId.toLowerCase() === normalized) ?? null
    );
  }
}

export class FraudRiskEngine {
  private readonly beneficiaryService: BeneficiaryRiskService;
  private readonly behaviouralService: BehaviouralAnalysisService;
  private readonly networkService: FraudNetworkAnalysisService;
  private readonly alertService: AlertNotificationService;

  constructor(
    private readonly provider: FraudIntelligenceProvider,
    private readonly db?: FinomalDatabase
  ) {
    this.beneficiaryService = new BeneficiaryRiskService(db);
    this.behaviouralService = new BehaviouralAnalysisService(db);
    this.networkService = new FraudNetworkAnalysisService();
    this.alertService = new AlertNotificationService();
  }

  async evaluate(req: RiskEvaluationRequest): Promise<RiskEvaluationResult> {
    const validation = validateUpiId(req.upiId);
    if (!validation.valid) {
      throw new Error(validation.errorMessage || 'Invalid UPI ID');
    }

    if (
      (req.displayName && detectSensitiveCredentialInput(req.displayName)) ||
      (req.note && detectSensitiveCredentialInput(req.note))
    ) {
      throw new Error(
        'Sensitive credentials (UPI PIN, OTP, card number) are blocked by FINOMAL Shield.'
      );
    }

    const upiId = validation.normalized;
    const displayName = req.displayName?.trim() || null;
    const note = req.note?.trim() || null;
    const amount =
      typeof req.amount === 'number' && Number.isFinite(req.amount) ? req.amount : null;
    const currency = (req.currency || 'INR').toUpperCase();

    let registryEntry: SyntheticRegistryEntry | null = null;
    let providerAvailable = true;

    try {
      registryEntry = await this.provider.lookupRecipient(upiId);
    } catch {
      providerAvailable = false;
    }

    // 1 & 2: Rule-based + Beneficiary Intelligence
    const beneficiaryAssessment = this.beneficiaryService.assess({
      upiId,
      displayName,
      note,
      amount,
      registryEntry,
    });

    // 3: Behavioural & ML Feature Assessment
    const behaviouralAssessment = this.behaviouralService.analyze({
      upiId,
      amount,
      ownerUid: req.ownerUid,
      explicitIsNewBeneficiary: req.isNewBeneficiary,
      velocityFlagFromRegistry: registryEntry?.syntheticVelocityFlag,
    });

    // 4: Graph-Based Fraud Network Analysis
    const networkAssessment = this.networkService.analyzeTarget({
      upiId,
      senderAccountRef: req.senderAccountRef,
      clusterId:
        beneficiaryAssessment.dbRecord?.clusterId ??
        registryEntry?.clusterId,
    });

    // Cap cluster-only non-critical links slightly to preserve deterministic tier separation
    const effectiveNetworkScore =
      beneficiaryAssessment.dbRecord?.riskTier === 'MEDIUM' ||
      registryEntry?.riskTier === 'MEDIUM'
        ? Math.min(8, networkAssessment.networkPoints)
        : networkAssessment.networkPoints;

    const totalScore = Math.max(
      0,
      Math.min(
        100,
        beneficiaryAssessment.rulePoints +
          beneficiaryAssessment.beneficiaryPoints +
          behaviouralAssessment.behaviouralPoints +
          effectiveNetworkScore
      )
    );

    const hasRegistryOrDbMatch = Boolean(
      registryEntry || beneficiaryAssessment.dbRecord
    );

    const alertGuidance = this.alertService.classifyScore(totalScore, {
      hasRegistryOrRuleMatch: hasRegistryOrDbMatch,
      hasUnavailableProvider: !providerAvailable,
      amount,
    });

    const reasons: RiskReason[] = [
      ...beneficiaryAssessment.reasons,
      ...behaviouralAssessment.reasons,
      ...networkAssessment.reasons,
    ];

    if (alertGuidance.category === 'UNKNOWN' && reasons.length === 0) {
      reasons.unshift({
        code: 'RECIPIENT_NOT_IN_DATASET',
        severity: 'info',
        engineSource: 'beneficiary',
        points: 0,
        titleEn: 'Recipient not found in available demo dataset',
        titleTa: 'தற்போதைய சோதனை தரவுத்தளத்தில் பெறுநர் விவரம் இல்லை',
        detailEn:
          'No authorized fraud-intelligence record exists for this UPI ID. Absence of a warning does not mean the recipient is verified.',
        detailTa:
          'இந்த UPI முகவரிக்கான சோதனை பதிவுகள் இல்லை. எச்சரிக்கை இல்லை என்பது பாதுகாப்பானது என்பதற்கான உத்தரவாதம் அல்ல.',
      });
    }

    const totalLexicalHits =
      beneficiaryAssessment.lexicalHighRiskTerms.length +
      beneficiaryAssessment.lexicalSuspiciousTerms.length;

    const reportCount = Math.max(
      registryEntry?.syntheticReportCount ?? 0,
      beneficiaryAssessment.dbRecord?.reportCount ?? 0
    );

    const indicatorsChecked: IndicatorCheckItem[] = [
      {
        id: 'upi_syntax',
        nameEn: 'UPI ID Syntax & PSP Handle Check',
        nameTa: 'UPI முகவரி அமைப்பு & வங்கி கையாளுநர் சோதனை',
        status: 'checked',
        summaryEn: beneficiaryAssessment.recognizedHandle
          ? 'Valid UPI format with recognized PSP handle.'
          : 'Valid syntax, but uncommon PSP handle.',
        summaryTa: beneficiaryAssessment.recognizedHandle
          ? 'சரியான UPI அமைப்பு மற்றும் அங்கீகரிக்கப்பட்ட வங்கி முகவரி.'
          : 'வழக்கத்திற்கு மாறான வங்கி முகவரி.',
        meta: { recognizedHandle: beneficiaryAssessment.recognizedHandle },
      },
      {
        id: 'lexical_scam_rules',
        nameEn: 'Rule-Based Scam & Impersonation Classifier',
        nameTa: 'விதிமுறை சார்ந்த மோசடி சொல் சோதனை',
        status: 'checked',
        summaryEn:
          totalLexicalHits > 0
            ? 'Flagged scam inducement or impersonation terms.'
            : 'No known scam inducement keywords detected.',
        summaryTa:
          totalLexicalHits > 0
            ? 'மோசடி அல்லது ஆள்மாறாட்ட சொற்கள் கண்டறியப்பட்டன.'
            : 'தெரிந்த மோசடி சொற்கள் எதுவும் கண்டறியப்படவில்லை.',
        meta: { flagged: totalLexicalHits > 0 },
      },
      {
        id: 'demo_registry',
        nameEn: 'Shared Beneficiary Fraud-Report Registry',
        nameTa: 'சோதனை மோசடி புகார் தரவுத்தளம்',
        status: providerAvailable ? 'checked' : 'unavailable',
        summaryEn: !providerAvailable
          ? 'Demo registry temporarily unavailable.'
          : hasRegistryOrDbMatch
            ? `Matched shared beneficiary record (${reportCount} simulated reports).`
            : 'Not listed in shared beneficiary registry.',
        summaryTa: !providerAvailable
          ? 'சோதனை தரவுத்தளம் தற்காலிகமாக கிடைக்கவில்லை.'
          : hasRegistryOrDbMatch
            ? `சோதனை பதிவில் கண்டறியப்பட்டது (${reportCount} சோதனைப் புகார்கள்).`
            : 'சோதனை தரவுத்தளத்தில் பதிவு இல்லை.',
        meta: { matched: hasRegistryOrDbMatch, count: reportCount },
      },
      {
        id: 'behavioural_network_engine',
        nameEn: 'Behavioural & Graph Network Anomaly Engine',
        nameTa: 'நடத்தை மற்றும் வலையமைப்பு பகுப்பாய்வு',
        status: 'checked',
        summaryEn: `${behaviouralAssessment.patternSummary} · ${networkAssessment.summary.connectedFlaggedCount} linked flagged node(s).`,
        summaryTa: 'பரிவர்த்தனை வேகம் மற்றும் வலையமைப்பு தொடர்புகள் சரிபார்க்கப்பட்டன.',
      },
    ];

    const indicatorsUnavailable: IndicatorCheckItem[] = [
      {
        id: 'live_npci_name',
        nameEn: 'Live Bank-Verified Account Holder Name',
        nameTa: 'நேரடி வங்கி கணக்குதாரர் பெயர் சரிபார்ப்பு',
        status: 'unavailable',
        summaryEn:
          'Requires authorized PSP/NPCI partner integration. Always verify the banking name inside your UPI app.',
        summaryTa:
          'இதற்கு அங்கீகரிக்கப்பட்ட வங்கி/UPI கூட்டாண்மை தேவை. பணம் செலுத்தும் செயலியில் பெயரை உறுதிப்படுத்தவும்.',
      },
      {
        id: 'live_i4c_telemetry',
        nameEn: 'Real-Time National Cybercrime / Bank Velocity Feed',
        nameTa: 'நேரடி சைபர் குற்றத் தடுப்பு & வங்கி பரிவர்த்தனை தரவு',
        status: 'unavailable',
        summaryEn:
          'Standalone prototype uses synthetic & shared session data rather than live NPCI/I4C banking feeds.',
        summaryTa:
          'இந்த சோதனைப் பதிப்பு மாதிரி தரவுகளை மட்டுமே பயன்படுத்துகிறது; நேரடி வங்கி தரவுடன் இணைக்கப்படவில்லை.',
      },
    ];

    const signalTier =
      totalScore >= 65
        ? 'elevated'
        : totalScore >= 25
          ? 'moderate'
          : hasRegistryOrDbMatch
            ? 'low'
            : 'insufficient_data';

    return {
      evaluationId: `eval_${crypto.randomUUID()}`,
      requestId: req.requestId,
      upiId,
      displayName,
      amount,
      currency,
      category: alertGuidance.category,
      riskScore: totalScore,
      riskTier: alertGuidance.riskTier,
      scoreBreakdown: {
        ruleScore: beneficiaryAssessment.rulePoints,
        beneficiaryScore: beneficiaryAssessment.beneficiaryPoints,
        behaviouralScore: behaviouralAssessment.behaviouralPoints,
        networkScore: effectiveNetworkScore,
        totalScore,
        mlFeatureVector: {
          amountNormalized: amount ? Number(Math.min(1, amount / 100000).toFixed(4)) : 0,
          velocity24h: behaviouralAssessment.velocity24h,
          isNewBeneficiary: behaviouralAssessment.isNewBeneficiary,
          unrecognizedHandle: !beneficiaryAssessment.recognizedHandle,
          lexicalHitCount: totalLexicalHits,
          beneficiaryReportCount: reportCount,
          graphHopDistance: networkAssessment.summary.shortestFlaggedHops,
          modelArchitecture: 'finomal-weighted-explainable-v2 (ml-ready)',
        },
      },
      recommendationsEn: alertGuidance.recommendationsEn,
      networkSummary: networkAssessment.summary,
      behaviouralSummary: {
        velocity24h: behaviouralAssessment.velocity24h,
        isNewBeneficiary: behaviouralAssessment.isNewBeneficiary,
        amountAnomalyFlag: behaviouralAssessment.amountAnomalyFlag,
        patternSummary: behaviouralAssessment.patternSummary,
      },
      isSyntheticDemo: this.provider.isSyntheticDemo,
      providerName: this.provider.providerName,
      analyzedAt: new Date().toISOString(),
      headlineEn: alertGuidance.headlineEn,
      headlineTa: alertGuidance.headlineTa,
      guidanceEn: alertGuidance.guidanceEn,
      guidanceTa: alertGuidance.guidanceTa,
      safetyReminderEn: alertGuidance.safetyReminderEn,
      safetyReminderTa: alertGuidance.safetyReminderTa,
      reasons,
      indicatorsChecked,
      indicatorsUnavailable,
      recommendedAction: alertGuidance.recommendedAction,
      mlFeaturesSummary: {
        modelVersion: 'finomal-central-ai-v2 (deterministic-explainable)',
        calibrationNoticeEn:
          'Deterministic 0–100 score combining rule-based, beneficiary intelligence, behavioural, and graph network signals (synthetic demo data).',
        calibrationNoticeTa:
          'இந்த 0–100 மதிப்பெண் விதிமுறை, பெறுநர் பதிவு, நடத்தை மற்றும் வலையமைப்பு சோதனைகளை அடிப்படையாகக் கொண்டது.',
        signalTier,
      },
    };
  }
}
