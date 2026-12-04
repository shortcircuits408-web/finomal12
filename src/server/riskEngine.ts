import crypto from 'node:crypto';
import type {
  IndicatorCheckItem,
  RiskCategory,
  RiskEvaluationRequest,
  RiskEvaluationResult,
  RiskReason,
} from '../shared/types';
import {
  detectSensitiveCredentialInput,
  isRecognizedPspHandle,
  validateUpiId,
} from '../shared/upiParser';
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

interface LexicalRuleResult {
  matchedHighRiskTerms: string[];
  matchedSuspiciousTerms: string[];
  reasons: RiskReason[];
}

const HIGH_RISK_KEYWORDS = [
  'kyc', 'lottery', 'prize', 'jackpot', 'customercare',
  'helpline', 'accountblock', 'simblock', 'police', 'cbi', 'trai',
];

const SUSPICIOUS_KEYWORDS = [
  'refund', 'cashback', 'reward', 'claim', 'urgent',
  'verify', 'advance', 'olx', 'army', 'bonus', 'gift',
];

function evaluateLexicalRules(
  upiId: string,
  displayName: string | null,
  note: string | null
): LexicalRuleResult {
  const combined = `${upiId} ${displayName ?? ''} ${note ?? ''}`.toLowerCase();
  const matchedHighRiskTerms = HIGH_RISK_KEYWORDS.filter((kw) => combined.includes(kw));
  const matchedSuspiciousTerms = SUSPICIOUS_KEYWORDS.filter((kw) => combined.includes(kw));

  const reasons: RiskReason[] = [];

  if (matchedHighRiskTerms.length > 0) {
    reasons.push({
      code: 'LEXICAL_IMPERSONATION_PATTERN',
      severity: 'critical',
      titleEn: 'High-risk scam keywords detected in payment details',
      titleTa: 'பரிவர்த்தனை விவரங்களில் அதிக ஆபத்து மோசடி சொற்கள் உள்ளன',
      detailEn: `Terms associated with common impersonation scams (${matchedHighRiskTerms.join(', ')}) appear in the UPI ID, name, or note.`,
      detailTa: `பொதுவான ஆள்மாறாட்ட மோசடிகளில் பயன்படுத்தப்படும் சொற்கள் (${matchedHighRiskTerms.join(', ')}) இதில் காணப்படுகின்றன.`,
    });
  }

  if (matchedSuspiciousTerms.length > 0) {
    reasons.push({
      code: 'LEXICAL_SUSPICIOUS_INDUCEMENT',
      severity: 'warning',
      titleEn: 'Payment note or handle mentions refund, reward, or urgency',
      titleTa: 'பணம் திரும்பப் பெறுதல், பரிசு அல்லது அவசரம் குறித்த சொற்கள் உள்ளன',
      detailEn: `Remember: You never need to scan a QR code or send money to receive a refund, prize, or cashback (${matchedSuspiciousTerms.join(', ')}).`,
      detailTa: `நினைவில் கொள்ளுங்கள்: பணத்தைத் திரும்பப் பெறவோ பரிசு பெறவோ நீங்கள் QR ஸ்கேன் செய்து பணம் அனுப்பத் தேவையில்லை (${matchedSuspiciousTerms.join(', ')}).`,
    });
  }

  return { matchedHighRiskTerms, matchedSuspiciousTerms, reasons };
}

function classifyHeuristicSignals(params: {
  registryEntry: SyntheticRegistryEntry | null;
  lexical: LexicalRuleResult;
  recognizedHandle: boolean;
  amount: number | null;
}): { signalTier: 'low' | 'moderate' | 'elevated' | 'insufficient_data'; score: number } {
  let score = 0;

  if (params.registryEntry) {
    if (params.registryEntry.syntheticCategory === 'HIGH_RISK') score += 75;
    if (params.registryEntry.syntheticCategory === 'SUSPICIOUS') score += 32;
    if (params.registryEntry.syntheticVelocityFlag) score += 10;
    if (params.registryEntry.isVerifiedDemoMerchant) score -= 20;
  }

  score += params.lexical.matchedHighRiskTerms.length * 35;
  score += Math.min(params.lexical.matchedSuspiciousTerms.length * 10, 20);
  if (!params.recognizedHandle) score += 12;
  if (params.amount !== null && params.amount >= 20000 && !params.registryEntry?.isVerifiedDemoMerchant) {
    score += 12;
  }

  if (
    !params.registryEntry &&
    params.lexical.matchedHighRiskTerms.length === 0 &&
    params.lexical.matchedSuspiciousTerms.length === 0 &&
    params.recognizedHandle &&
    (params.amount === null || params.amount < 20000)
  ) {
    return { signalTier: 'insufficient_data', score: 0 };
  }

  if (score >= 65) return { signalTier: 'elevated', score };
  if (score >= 25) return { signalTier: 'moderate', score };
  return { signalTier: 'low', score };
}

export class FraudRiskEngine {
  constructor(private readonly provider: FraudIntelligenceProvider) {}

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
    const amount = typeof req.amount === 'number' && Number.isFinite(req.amount) ? req.amount : null;
    const currency = (req.currency || 'INR').toUpperCase();

    const reasons: RiskReason[] = [];
    const recognizedHandle = isRecognizedPspHandle(upiId);

    if (!recognizedHandle) {
      reasons.push({
        code: 'UNRECOGNIZED_PSP_HANDLE',
        severity: 'warning',
        titleEn: 'Uncommon or unrecognized UPI app handle',
        titleTa: 'வழக்கத்திற்கு மாறான அல்லது அங்கீகரிக்கப்படாத UPI முகவரி',
        detailEn: `The handle "@${upiId.split('@')[1]}" is not in FINOMAL's list of common Indian PSP handles.`,
        detailTa: `"@${upiId.split('@')[1]}" என்ற பகுதி வழக்கமான இந்திய UPI வங்கி முகவரிகளில் இல்லை.`,
      });
    }

    if (amount !== null && amount >= 20000) {
      reasons.push({
        code: 'HIGH_VALUE_TRANSFER',
        severity: 'warning',
        titleEn: `High payment amount (₹${amount.toLocaleString('en-IN')})`,
        titleTa: `அதிக தொகை பரிவர்த்தனை (₹${amount.toLocaleString('en-IN')})`,
        detailEn:
          'Large transfers carry higher financial impact. Confirm the recipient over a trusted phone call before authorizing.',
        detailTa:
          'அதிக தொகை அனுப்புவதற்கு முன் பெறுநரை நேரடியாக தொலைபேசியில் உறுதிப்படுத்தவும்.',
      });
    }

    const lexical = evaluateLexicalRules(upiId, displayName, note);
    reasons.push(...lexical.reasons);

    let registryEntry: SyntheticRegistryEntry | null = null;
    let providerAvailable = true;

    try {
      registryEntry = await this.provider.lookupRecipient(upiId);
    } catch {
      providerAvailable = false;
    }

    if (registryEntry) {
      reasons.unshift({
        code:
          registryEntry.syntheticCategory === 'LOW_RISK_INDICATORS'
            ? 'SYNTHETIC_DEMO_NORMAL_PROFILE'
            : registryEntry.syntheticCategory === 'SUSPICIOUS'
              ? 'SYNTHETIC_DEMO_SUSPICIOUS_REPORTS'
              : 'SYNTHETIC_DEMO_HIGH_RISK_REPORTS',
        severity:
          registryEntry.syntheticCategory === 'LOW_RISK_INDICATORS'
            ? 'info'
            : registryEntry.syntheticCategory === 'SUSPICIOUS'
              ? 'warning'
              : 'critical',
        titleEn:
          registryEntry.syntheticCategory === 'LOW_RISK_INDICATORS'
            ? 'Normal profile in synthetic demo registry'
            : `${registryEntry.syntheticReportCount} simulated fraud reports in demo registry`,
        titleTa:
          registryEntry.syntheticCategory === 'LOW_RISK_INDICATORS'
            ? 'சோதனை தரவுத்தளத்தில் சாதாரண வணிகர் சுயவிவரம்'
            : `சோதனை தரவுத்தளத்தில் ${registryEntry.syntheticReportCount} மோசடி புகார்கள் உள்ளன`,
        detailEn: registryEntry.summaryEn,
        detailTa: registryEntry.summaryTa,
      });
    }

    const mlResult = classifyHeuristicSignals({
      registryEntry,
      lexical,
      recognizedHandle,
      amount,
    });

    let category: RiskCategory;
    if (!providerAvailable) {
      category =
        lexical.matchedHighRiskTerms.length > 0
          ? 'HIGH_RISK'
          : lexical.matchedSuspiciousTerms.length > 0
            ? 'SUSPICIOUS'
            : 'UNKNOWN';
    } else if (
      registryEntry?.syntheticCategory === 'HIGH_RISK' ||
      lexical.matchedHighRiskTerms.length > 0 ||
      mlResult.signalTier === 'elevated'
    ) {
      category = 'HIGH_RISK';
    } else if (
      registryEntry?.syntheticCategory === 'SUSPICIOUS' ||
      lexical.matchedSuspiciousTerms.length > 0 ||
      !recognizedHandle ||
      mlResult.signalTier === 'moderate'
    ) {
      category = 'SUSPICIOUS';
    } else if (registryEntry?.syntheticCategory === 'LOW_RISK_INDICATORS') {
      category = 'LOW_RISK_INDICATORS';
    } else {
      category = 'UNKNOWN';
      reasons.unshift({
        code: 'RECIPIENT_NOT_IN_DATASET',
        severity: 'info',
        titleEn: 'Recipient not found in available demo dataset',
        titleTa: 'தற்போதைய சோதனை தரவுத்தளத்தில் பெறுநர் விவரம் இல்லை',
        detailEn:
          'No authorized fraud-intelligence record exists for this UPI ID. Absence of a warning does not mean the recipient is verified.',
        detailTa:
          'இந்த UPI முகவரிக்கான சோதனை பதிவுகள் இல்லை. எச்சரிக்கை இல்லை என்பது பாதுகாப்பானது என்பதற்கான உத்தரவாதம் அல்ல.',
      });
    }

    const indicatorsChecked: IndicatorCheckItem[] = [
      {
        id: 'upi_syntax',
        nameEn: 'UPI ID Syntax & PSP Handle Check',
        nameTa: 'UPI முகவரி அமைப்பு & வங்கி கையாளுநர் சோதனை',
        status: 'checked',
        summaryEn: recognizedHandle
          ? 'Valid UPI format with recognized PSP handle.'
          : 'Valid syntax, but uncommon PSP handle.',
        summaryTa: recognizedHandle
          ? 'சரியான UPI அமைப்பு மற்றும் அங்கீகரிக்கப்பட்ட வங்கி முகவரி.'
          : 'வழக்கத்திற்கு மாறான வங்கி முகவரி.',
      },
      {
        id: 'lexical_scam_rules',
        nameEn: 'Rule-Based Scam & Impersonation Classifier',
        nameTa: 'விதிமுறை சார்ந்த மோசடி சொல் சோதனை',
        status: 'checked',
        summaryEn:
          lexical.matchedHighRiskTerms.length + lexical.matchedSuspiciousTerms.length > 0
            ? 'Flagged scam inducement or impersonation terms.'
            : 'No known scam inducement keywords detected.',
        summaryTa:
          lexical.matchedHighRiskTerms.length + lexical.matchedSuspiciousTerms.length > 0
            ? 'மோசடி அல்லது ஆள்மாறாட்ட சொற்கள் கண்டறியப்பட்டன.'
            : 'தெரிந்த மோசடி சொற்கள் எதுவும் கண்டறியப்படவில்லை.',
      },
      {
        id: 'demo_registry',
        nameEn: 'Synthetic Demo Fraud-Report Registry',
        nameTa: 'சோதனை மோசடி புகார் தரவுத்தளம்',
        status: providerAvailable ? 'checked' : 'unavailable',
        summaryEn: !providerAvailable
          ? 'Demo registry temporarily unavailable.'
          : registryEntry
            ? `Matched synthetic demo record (${registryEntry.syntheticReportCount} simulated reports).`
            : 'Not listed in synthetic demo registry.',
        summaryTa: !providerAvailable
          ? 'சோதனை தரவுத்தளம் தற்காலிகமாக கிடைக்கவில்லை.'
          : registryEntry
            ? `சோதனை பதிவில் கண்டறியப்பட்டது (${registryEntry.syntheticReportCount} சோதனைப் புகார்கள்).`
            : 'சோதனை தரவுத்தளத்தில் பதிவு இல்லை.',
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
          'Standalone demo uses synthetic data only. Not connected to live banking or cybercrime databases.',
        summaryTa:
          'இந்த சோதனைப் பதிப்பு மாதிரி தரவுகளை மட்டுமே பயன்படுத்துகிறது; நேரடி வங்கி தரவுடன் இணைக்கப்படவில்லை.',
      },
    ];

    const copy = getCategoryCopy(category, amount);

    return {
      evaluationId: `eval_${crypto.randomUUID()}`,
      requestId: req.requestId,
      upiId,
      displayName,
      amount,
      currency,
      category,
      isSyntheticDemo: this.provider.isSyntheticDemo,
      providerName: this.provider.providerName,
      analyzedAt: new Date().toISOString(),
      headlineEn: copy.headlineEn,
      headlineTa: copy.headlineTa,
      guidanceEn: copy.guidanceEn,
      guidanceTa: copy.guidanceTa,
      safetyReminderEn: copy.safetyReminderEn,
      safetyReminderTa: copy.safetyReminderTa,
      reasons,
      indicatorsChecked,
      indicatorsUnavailable,
      recommendedAction: copy.recommendedAction,
      mlFeaturesSummary: {
        modelVersion: 'finomal-heuristic-baseline-v1 (synthetic-demo)',
        calibrationNoticeEn:
          'Signals reflect synthetic demo rules and are not calibrated against live banking fraud rates.',
        calibrationNoticeTa:
          'இந்த முடிவுகள் சோதனை விதிமுறைகளை அடிப்படையாகக் கொண்டவை; நேரடி வங்கி அளவீடுகள் அல்ல.',
        signalTier: mlResult.signalTier,
      },
    };
  }
}

function getCategoryCopy(category: RiskCategory, amount: number | null) {
  const amtText = amount ? ` of ₹${amount.toLocaleString('en-IN')}` : '';
  switch (category) {
    case 'LOW_RISK_INDICATORS':
      return {
        headlineEn: 'Low Risk Indicators (Synthetic Demo)',
        headlineTa: 'குறைந்த ஆபத்து அறிகுறிகள் (சோதனை தரவு)',
        guidanceEn:
          'No warning indicators were found in the available synthetic dataset. Still verify the shop or receiver name inside your UPI app before entering your PIN.',
        guidanceTa:
          'தற்போதைய சோதனை தரவுத்தளத்தில் எச்சரிக்கை அறிகுறிகள் இல்லை. இருப்பினும் உங்கள் UPI பின் எண்ணை உள்ளிடும் முன் பெயரை சரிபார்க்கவும்.',
        safetyReminderEn:
          'Important: Low risk indicators do NOT guarantee that an account is completely safe.',
        safetyReminderTa:
          'முக்கியம்: குறைந்த ஆபத்து அறிகுறிகள் என்பது கணக்கு 100% பாதுகாப்பானது என்பதற்கான உத்தரவாதம் அல்ல.',
        recommendedAction: 'proceed_with_caution' as const,
      };
    case 'SUSPICIOUS':
      return {
        headlineEn: 'Suspicious Indicators Detected',
        headlineTa: 'சந்தேகத்திற்குரிய அறிகுறிகள் கண்டறியப்பட்டன',
        guidanceEn: `Warning signs were found before this payment${amtText}. Pause and verify the receiver independently via a known phone number before sending money.`,
        guidanceTa:
          'இந்தப் பரிவர்த்தனையில் எச்சரிக்கை அறிகுறிகள் உள்ளன. பணம் அனுப்புவதற்கு முன் பெறுநரை நேரடியாக உறுதிப்படுத்தவும்.',
        safetyReminderEn:
          'Never pay money to receive a refund, lottery prize, or buyer payment.',
        safetyReminderTa:
          'பணம் திரும்பப் பெறவோ பரிசு பெறவோ எப்போதும் பணம் செலுத்தாதீர்கள்.',
        recommendedAction: 'verify_first' as const,
      };
    case 'HIGH_RISK':
      return {
        headlineEn: 'High Risk Warning — Do Not Pay Blindly',
        headlineTa: 'அதிக ஆபத்து எச்சரிக்கை — பணம் அனுப்ப வேண்டாம்',
        guidanceEn:
          'Strong fraud-risk indicators were detected in the available data. We strongly recommend cancelling this payment and verifying through official channels.',
        guidanceTa:
          'இந்தப் பெறுநரிடம் அதிக மோசடி ஆபத்து அறிகுறிகள் உள்ளன. இந்தப் பரிவர்த்தனையை ரத்து செய்யுமாறு பரிந்துரைக்கிறோம்.',
        safetyReminderEn:
          'No bank, government office, or customer support team asks you to scan a QR or send money for KYC.',
        safetyReminderTa:
          'எந்த வங்கியோ அரசோ வாடிக்கையாளர் சேவையோ KYC-க்காக பணம் அனுப்பச் சொல்லாது.',
        recommendedAction: 'cancel_recommended' as const,
      };
    case 'UNKNOWN':
    default:
      return {
        headlineEn: 'Unknown / Unable to Verify',
        headlineTa: 'தெரியாதவர் / சரிபார்க்க முடியவில்லை',
        guidanceEn:
          'No verified record was found in the available dataset. FINOMAL Shield does not mark unverified recipients as safe. Confirm who you are paying first.',
        guidanceTa:
          'இந்த பெறுநர் குறித்த பதிவுகள் தரவுத்தளத்தில் இல்லை. சரிபார்க்கப்படாதவர்களை பாதுகாப்பானவர் எனக் கருத வேண்டாம்.',
        safetyReminderEn:
          'Unknown recipients require extra caution—double-check the banking name inside your UPI app.',
        safetyReminderTa:
          'புதிய பெறுநர்களுக்கு கூடுதல் கவனம் தேவை—உங்கள் UPI செயலியில் வங்கிப் பெயரைச் சரிபார்க்கவும்.',
        recommendedAction: 'verify_first' as const,
      };
  }
}
