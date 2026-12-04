import type { RiskReason } from '../../shared/types';
import type { FinomalDatabase } from '../db';

export interface BehaviouralAssessment {
  velocity24h: number;
  isNewBeneficiary: boolean;
  amountAnomalyFlag: boolean;
  amountDeviationRatio: number;
  behaviouralPoints: number;
  patternSummary: string;
  reasons: RiskReason[];
}

export class BehaviouralAnalysisService {
  constructor(private readonly db?: FinomalDatabase) {}

  analyze(params: {
    upiId: string;
    amount: number | null;
    ownerUid?: string;
    explicitIsNewBeneficiary?: boolean;
    velocityFlagFromRegistry?: boolean;
  }): BehaviouralAssessment {
    const normalized = params.upiId.trim().toLowerCase();
    const recentTargetCount = this.db?.countRecentTransactionsForTarget(normalized, 24) ?? 0;

    let avgAmount: number | null = null;
    let isNewBeneficiary = params.explicitIsNewBeneficiary ?? true;

    if (params.ownerUid && this.db) {
      const ownerStats = this.db.getOwnerAverageAmount(params.ownerUid);
      avgAmount = ownerStats.avgAmount;
      if (ownerStats.knownBeneficiaries.has(normalized)) {
        isNewBeneficiary = false;
      }
    }

    const amount = params.amount ?? 0;
    const baseline = avgAmount && avgAmount > 0 ? avgAmount : 1500;
    const amountDeviationRatio = amount > 0 ? Number((amount / baseline).toFixed(2)) : 0;
    const amountAnomalyFlag = amount >= 15000 || (amount > 0 && amountDeviationRatio >= 4);

    let behaviouralPoints = 0;
    const reasons: RiskReason[] = [];

    if (params.velocityFlagFromRegistry || recentTargetCount >= 3) {
      const pts = recentTargetCount >= 5 ? 9 : 6;
      behaviouralPoints += pts;
      reasons.push({
        code: 'BEHAVIOURAL_VELOCITY_BURST',
        severity: 'warning',
        engineSource: 'behavioural',
        points: pts,
        titleEn: 'Elevated transaction velocity toward this beneficiary',
        titleTa: 'இந்த பெறுநருக்கு குறுகிய நேரத்தில் அதிக பரிவர்த்தனைகள்',
        detailEn: `Detected ${Math.max(recentTargetCount, 3)} recent payment checks or burst velocity indicators in the last 24 hours.`,
        detailTa: 'கடந்த 24 மணி நேரத்தில் இந்த முகவரிக்கு வழக்கத்திற்கு மாறான பரிவர்த்தனை வேகம் கண்டறியப்பட்டது.',
      });
    }

    if (isNewBeneficiary && amount >= 3000) {
      const pts = amount >= 20000 ? 7 : 5;
      behaviouralPoints += pts;
      reasons.push({
        code: 'BEHAVIOURAL_NEW_BENEFICIARY_HIGH_VALUE',
        severity: 'warning',
        engineSource: 'behavioural',
        points: pts,
        titleEn: 'First-time beneficiary with elevated transfer amount',
        titleTa: 'முதல் முறை பெறுநருக்கு அதிக தொகை பரிமாற்றம்',
        detailEn: `Sending ₹${amount.toLocaleString('en-IN')} to a beneficiary with no prior trusted payment history increases exposure.`,
        detailTa: 'முன்னர் பரிவர்த்தனை செய்யாத புதிய பெறுநருக்கு அதிக தொகை அனுப்புவது ஆபத்தை அதிகரிக்கும்.',
      });
    } else if (amountAnomalyFlag) {
      behaviouralPoints += 4;
      reasons.push({
        code: 'BEHAVIOURAL_AMOUNT_ANOMALY',
        severity: 'info',
        engineSource: 'behavioural',
        points: 4,
        titleEn: 'Transaction amount deviates from baseline pattern',
        titleTa: 'பரிவர்த்தனை தொகை வழக்கமான அளவை விட அதிகம்',
        detailEn: `Amount is ${amountDeviationRatio}x above the reference baseline (₹${Math.round(baseline).toLocaleString('en-IN')}).`,
        detailTa: 'இந்தத் தொகை வழக்கமான சராசரி பரிவர்த்தனை அளவை விட அதிகமாக உள்ளது.',
      });
    }

    const patternParts: string[] = [];
    patternParts.push(isNewBeneficiary ? 'New beneficiary' : 'Returning beneficiary');
    patternParts.push(`${recentTargetCount} checks/24h`);
    if (amountAnomalyFlag) patternParts.push(`Amount deviation ${amountDeviationRatio}x`);

    return {
      velocity24h: recentTargetCount,
      isNewBeneficiary,
      amountAnomalyFlag,
      amountDeviationRatio,
      behaviouralPoints: Math.min(20, behaviouralPoints),
      patternSummary: patternParts.join(' · '),
      reasons,
    };
  }
}
