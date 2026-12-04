import type { BeneficiaryIntelRecord, RiskReason, RiskTier } from '../../shared/types';
import { isRecognizedPspHandle } from '../../shared/upiParser';
import type { FinomalDatabase } from '../db';
import {
  SYNTHETIC_DEMO_REGISTRY,
  type SyntheticRegistryEntry,
} from '../syntheticDataset';

export interface BeneficiaryAssessment {
  upiId: string;
  recognizedHandle: boolean;
  registryEntry: SyntheticRegistryEntry | null;
  dbRecord: BeneficiaryIntelRecord | null;
  lexicalHighRiskTerms: string[];
  lexicalSuspiciousTerms: string[];
  rulePoints: number;
  beneficiaryPoints: number;
  reasons: RiskReason[];
}

const HIGH_RISK_KEYWORDS = [
  'kyc',
  'lottery',
  'prize',
  'jackpot',
  'customercare',
  'helpline',
  'accountblock',
  'simblock',
  'police',
  'cbi',
  'trai',
  'shell',
];

const SUSPICIOUS_KEYWORDS = [
  'refund',
  'cashback',
  'reward',
  'claim',
  'urgent',
  'verify',
  'advance',
  'olx',
  'army',
  'bonus',
  'gift',
  'mule',
  'relay',
];

export class BeneficiaryRiskService {
  constructor(private readonly db?: FinomalDatabase) {}

  assess(params: {
    upiId: string;
    displayName: string | null;
    note: string | null;
    amount: number | null;
    registryEntry?: SyntheticRegistryEntry | null;
  }): BeneficiaryAssessment {
    const normalized = params.upiId.trim().toLowerCase();
    const recognizedHandle = isRecognizedPspHandle(normalized);
    const dbRecord = this.db?.getBeneficiaryIntel(normalized) ?? null;
    const registryEntry =
      params.registryEntry !== undefined
        ? params.registryEntry
        : (SYNTHETIC_DEMO_REGISTRY.find((e) => e.upiId.toLowerCase() === normalized) ?? null);

    const combined = `${normalized} ${params.displayName ?? ''} ${params.note ?? ''}`.toLowerCase();
    const lexicalHighRiskTerms = HIGH_RISK_KEYWORDS.filter((kw) => combined.includes(kw));
    const lexicalSuspiciousTerms = SUSPICIOUS_KEYWORDS.filter((kw) => combined.includes(kw));

    const reasons: RiskReason[] = [];
    let rulePoints = 0;
    let beneficiaryPoints = 0;

    if (!recognizedHandle) {
      rulePoints += 10;
      reasons.push({
        code: 'UNRECOGNIZED_PSP_HANDLE',
        severity: 'warning',
        engineSource: 'rule',
        points: 10,
        titleEn: 'Uncommon or unrecognized UPI app handle',
        titleTa: 'வழக்கத்திற்கு மாறான அல்லது அங்கீகரிக்கப்படாத UPI முகவரி',
        detailEn: `The handle "@${normalized.split('@')[1]}" is not in FINOMAL's list of common Indian PSP handles.`,
        detailTa: `"@${normalized.split('@')[1]}" என்ற பகுதி வழக்கமான இந்திய UPI வங்கி முகவரிகளில் இல்லை.`,
        meta: { handle: `@${normalized.split('@')[1]}` },
      });
    }

    if (params.amount !== null && params.amount >= 20000) {
      const pts = params.amount >= 50000 ? 12 : 8;
      rulePoints += pts;
      reasons.push({
        code: 'HIGH_VALUE_TRANSFER',
        severity: 'warning',
        engineSource: 'rule',
        points: pts,
        titleEn: `High payment amount (₹${params.amount.toLocaleString('en-IN')})`,
        titleTa: `அதிக தொகை பரிவர்த்தனை (₹${params.amount.toLocaleString('en-IN')})`,
        detailEn:
          'Large transfers carry higher financial impact. Confirm the recipient over a trusted phone call before authorizing.',
        detailTa:
          'அதிக தொகை அனுப்புவதற்கு முன் பெறுநரை நேரடியாக தொலைபேசியில் உறுதிப்படுத்தவும்.',
        meta: { amount: params.amount.toLocaleString('en-IN') },
      });
    }

    if (lexicalHighRiskTerms.length > 0) {
      const pts = Math.min(25, lexicalHighRiskTerms.length * 18);
      rulePoints += pts;
      reasons.push({
        code: 'LEXICAL_IMPERSONATION_PATTERN',
        severity: 'critical',
        engineSource: 'rule',
        points: pts,
        titleEn: 'High-risk scam keywords detected in payment details',
        titleTa: 'பரிவர்த்தனை விவரங்களில் அதிக ஆபத்து மோசடி சொற்கள் உள்ளன',
        detailEn: `Terms associated with common impersonation scams (${lexicalHighRiskTerms.join(', ')}) appear in the UPI ID, name, or note.`,
        detailTa: `பொதுவான ஆள்மாறாட்ட மோசடிகளில் பயன்படுத்தப்படும் சொற்கள் (${lexicalHighRiskTerms.join(', ')}) இதில் காணப்படுகின்றன.`,
        meta: { terms: lexicalHighRiskTerms.join(', ') },
      });
    }

    if (lexicalSuspiciousTerms.length > 0) {
      const pts = Math.min(14, lexicalSuspiciousTerms.length * 7);
      rulePoints += pts;
      reasons.push({
        code: 'LEXICAL_SUSPICIOUS_INDUCEMENT',
        severity: 'warning',
        engineSource: 'rule',
        points: pts,
        titleEn: 'Payment note or handle mentions refund, reward, or urgency',
        titleTa: 'பணம் திரும்பப் பெறுதல், பரிசு அல்லது அவசரம் குறித்த சொற்கள் உள்ளன',
        detailEn: `Remember: You never need to scan a QR code or send money to receive a refund, prize, or cashback (${lexicalSuspiciousTerms.join(', ')}).`,
        detailTa: `நினைவில் கொள்ளுங்கள்: பணத்தைத் திரும்பப் பெறவோ பரிசு பெறவோ நீங்கள் QR ஸ்கேன் செய்து பணம் அனுப்பத் தேவையில்லை (${lexicalSuspiciousTerms.join(', ')}).`,
        meta: { terms: lexicalSuspiciousTerms.join(', ') },
      });
    }

    const reportCount = Math.max(
      registryEntry?.syntheticReportCount ?? 0,
      dbRecord?.reportCount ?? 0
    );
    const verifiedMerchant =
      dbRecord?.verifiedMerchant ?? registryEntry?.isVerifiedDemoMerchant ?? false;

    if (registryEntry || dbRecord) {
      const tier: RiskTier =
        dbRecord?.riskTier ?? registryEntry?.riskTier ?? 'LOW';
      const isLow = tier === 'LOW' && reportCount === 0;

      if (isLow) {
        beneficiaryPoints = 0;
        reasons.unshift({
          code: 'SYNTHETIC_DEMO_NORMAL_PROFILE',
          severity: 'info',
          engineSource: 'beneficiary',
          points: 0,
          titleEn: 'Normal profile in synthetic demo registry',
          titleTa: 'சோதனை தரவுத்தளத்தில் சாதாரண வணிகர் சுயவிவரம்',
          detailEn: dbRecord?.summary ?? registryEntry?.summaryEn ?? 'Zero reported incidents.',
          detailTa: registryEntry?.summaryTa ?? 'சோதனை தரவுத்தளத்தில் புகார் இல்லை.',
          meta: { count: 0 },
        });
      } else if (tier === 'CRITICAL' || tier === 'HIGH' || reportCount >= 10) {
        beneficiaryPoints = Math.min(30, 18 + Math.min(12, reportCount));
        reasons.unshift({
          code: 'SYNTHETIC_DEMO_HIGH_RISK_REPORTS',
          severity: 'critical',
          engineSource: 'beneficiary',
          points: beneficiaryPoints,
          titleEn: `${reportCount} fraud reports linked to beneficiary`,
          titleTa: `சோதனை தரவுத்தளத்தில் ${reportCount} மோசடி புகார்கள் உள்ளன`,
          detailEn: dbRecord?.summary ?? registryEntry?.summaryEn ?? 'High-risk beneficiary intelligence match.',
          detailTa: registryEntry?.summaryTa ?? 'அதிக ஆபத்து பெறுநர் பதிவு.',
          meta: { count: reportCount },
        });
      } else {
        beneficiaryPoints = Math.min(20, 10 + reportCount * 2);
        reasons.unshift({
          code: 'SYNTHETIC_DEMO_SUSPICIOUS_REPORTS',
          severity: 'warning',
          engineSource: 'beneficiary',
          points: beneficiaryPoints,
          titleEn: `${reportCount} suspicious reports in beneficiary intelligence`,
          titleTa: `சோதனை தரவுத்தளத்தில் ${reportCount} மோசடி புகார்கள் உள்ளன`,
          detailEn: dbRecord?.summary ?? registryEntry?.summaryEn ?? 'Suspicious beneficiary intelligence match.',
          detailTa: registryEntry?.summaryTa ?? 'சந்தேகத்திற்குரிய பெறுநர் பதிவு.',
          meta: { count: reportCount },
        });
      }
    } else if (!verifiedMerchant) {
      beneficiaryPoints = 4;
    }

    return {
      upiId: normalized,
      recognizedHandle,
      registryEntry,
      dbRecord,
      lexicalHighRiskTerms,
      lexicalSuspiciousTerms,
      rulePoints: Math.min(35, rulePoints),
      beneficiaryPoints: Math.min(30, beneficiaryPoints),
      reasons,
    };
  }

  listAll(): BeneficiaryIntelRecord[] {
    return this.db?.listBeneficiaryIntel() ?? [];
  }

  lookupOne(upiId: string): BeneficiaryIntelRecord | null {
    return this.db?.getBeneficiaryIntel(upiId) ?? null;
  }

  flagOrUpdate(input: {
    upiId: string;
    label: string;
    riskTier: RiskTier;
    riskScore: number;
    verifiedMerchant: boolean;
    clusterId?: string;
    summary: string;
  }): BeneficiaryIntelRecord | null {
    if (!this.db) return null;
    return this.db.upsertBeneficiaryIntel(input);
  }
}
