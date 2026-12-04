import type { RiskCategory, RiskTier } from '../../shared/types';

export interface AlertGuidance {
  riskTier: RiskTier;
  category: RiskCategory;
  recommendedAction: 'cancel_recommended' | 'verify_first' | 'proceed_with_caution';
  headlineEn: string;
  headlineTa: string;
  guidanceEn: string;
  guidanceTa: string;
  safetyReminderEn: string;
  safetyReminderTa: string;
  recommendationsEn: string[];
}

export class AlertNotificationService {
  classifyScore(score: number, params: {
    hasRegistryOrRuleMatch: boolean;
    hasUnavailableProvider: boolean;
    amount: number | null;
  }): AlertGuidance {
    const clamped = Math.max(0, Math.min(100, Math.round(score)));
    const amtText = params.amount ? ` of ₹${params.amount.toLocaleString('en-IN')}` : '';

    let riskTier: RiskTier;
    if (clamped >= 75) riskTier = 'CRITICAL';
    else if (clamped >= 50) riskTier = 'HIGH';
    else if (clamped >= 25) riskTier = 'MEDIUM';
    else riskTier = 'LOW';

    let category: RiskCategory;
    if (riskTier === 'CRITICAL' || riskTier === 'HIGH') {
      category = 'HIGH_RISK';
    } else if (riskTier === 'MEDIUM') {
      category = 'SUSPICIOUS';
    } else if (params.hasRegistryOrRuleMatch && !params.hasUnavailableProvider) {
      category = 'LOW_RISK_INDICATORS';
    } else {
      category = 'UNKNOWN';
    }

    if (riskTier === 'CRITICAL') {
      return {
        riskTier,
        category,
        recommendedAction: 'cancel_recommended',
        headlineEn: 'Critical Fraud Risk — Stop Payment Immediately',
        headlineTa: 'மிக அதிக ஆபத்து எச்சரிக்கை — உடனே நிறுத்தவும்',
        guidanceEn:
          'Critical fraud indicators and/or mule-network links were detected. Do NOT scan, authorize, or enter your UPI PIN.',
        guidanceTa:
          'மிக அதிக மோசடி ஆபத்து மற்றும் சந்தேக வலையமைப்பு தொடர்பு கண்டறியப்பட்டது. பணம் அனுப்ப வேண்டாம்.',
        safetyReminderEn:
          'No bank, government agency, or support team ever asks you to pay to verify KYC or claim a refund.',
        safetyReminderTa:
          'எந்த வங்கியோ அரசோ KYC-க்காக பணம் அனுப்பச் சொல்லாது.',
        recommendationsEn: [
          'Cancel this transaction immediately and do not enter your UPI PIN.',
          'Report this UPI ID using FINOMAL Consumer Fraud Reporting.',
          'Block the caller or message sender and verify only via official bank helpline numbers.',
        ],
      };
    }

    if (riskTier === 'HIGH') {
      return {
        riskTier,
        category,
        recommendedAction: 'cancel_recommended',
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
        recommendationsEn: [
          'Pause and cancel the payment until independent identity confirmation is complete.',
          'Never pay money to receive a refund, prize, or marketplace buyer advance.',
          'Submit a fraud report if someone pressured you with urgency.',
        ],
      };
    }

    if (riskTier === 'MEDIUM') {
      return {
        riskTier,
        category,
        recommendedAction: 'verify_first',
        headlineEn: 'Medium Risk — Suspicious Indicators Detected',
        headlineTa: 'சந்தேகத்திற்குரிய அறிகுறிகள் கண்டறியப்பட்டன',
        guidanceEn: `Warning signs were found before this payment${amtText}. Pause and verify the receiver independently via a known phone number before sending money.`,
        guidanceTa:
          'இந்தப் பரிவர்த்தனையில் எச்சரிக்கை அறிகுறிகள் உள்ளன. பணம் அனுப்புவதற்கு முன் பெறுநரை நேரடியாக உறுதிப்படுத்தவும்.',
        safetyReminderEn:
          'Never pay money to receive a refund, lottery prize, or buyer payment.',
        safetyReminderTa:
          'பணம் திரும்பப் பெறவோ பரிசு பெறவோ எப்போதும் பணம் செலுத்தாதீர்கள்.',
        recommendationsEn: [
          'Call the merchant or recipient on an independently verified number.',
          'Check the bank-registered account holder name inside your UPI app.',
          'Avoid authorizing high-value first-time transfers under urgency.',
        ],
      };
    }

    if (category === 'LOW_RISK_INDICATORS') {
      return {
        riskTier,
        category,
        recommendedAction: 'proceed_with_caution',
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
        recommendationsEn: [
          'Confirm the banking name displayed in your UPI app matches the merchant.',
          'Double-check the payment amount before entering your UPI PIN.',
        ],
      };
    }

    return {
      riskTier,
      category: 'UNKNOWN',
      recommendedAction: 'verify_first',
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
      recommendationsEn: [
        'Verify the recipient directly before authorizing payment.',
        'Confirm the account holder name inside your UPI app.',
      ],
    };
  }
}
