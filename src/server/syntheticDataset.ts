import type { DemoQrTestCase, RiskCategory } from '../shared/types';

export interface SyntheticRegistryEntry {
  upiId: string;
  syntheticCategory: Exclude<RiskCategory, 'UNKNOWN'>;
  registeredEntityLabel: string;
  isVerifiedDemoMerchant: boolean;
  syntheticReportCount: number;
  syntheticVelocityFlag: boolean;
  lastIncidentDaysAgo: number | null;
  tags: string[];
  summaryEn: string;
  summaryTa: string;
}

export const SYNTHETIC_DEMO_REGISTRY: SyntheticRegistryEntry[] = [
  {
    upiId: 'annapoorna.tiffin@okaxis',
    syntheticCategory: 'LOW_RISK_INDICATORS',
    registeredEntityLabel: 'Annapoorna Tiffin Centre (Synthetic Demo Merchant)',
    isVerifiedDemoMerchant: true,
    syntheticReportCount: 0,
    syntheticVelocityFlag: false,
    lastIncidentDaysAgo: null,
    tags: ['demo_local_business', 'consistent_merchant_code'],
    summaryEn:
      'Matches a normal synthetic small-merchant profile with zero demo fraud reports.',
    summaryTa:
      'சோதனை தரவுத்தளத்தில் எவ்வித மோசடி புகாரும் இல்லாத சாதாரண சிறு வணிகர் சுயவிவரம்.',
  },
  {
    upiId: 'kaveri.medicals@oksbi',
    syntheticCategory: 'LOW_RISK_INDICATORS',
    registeredEntityLabel: 'Kaveri Medicals & Pharmacy (Synthetic Demo Merchant)',
    isVerifiedDemoMerchant: true,
    syntheticReportCount: 0,
    syntheticVelocityFlag: false,
    lastIncidentDaysAgo: null,
    tags: ['demo_pharmacy', 'consistent_merchant_code'],
    summaryEn:
      'Matches a normal synthetic pharmacy profile with steady historical demo patterns.',
    summaryTa:
      'சோதனை தரவுத்தளத்தில் சீரான பதிவுகளைக் கொண்ட சாதாரண மருந்தக சுயவிவரம்.',
  },
  {
    upiId: 'quick.refund.help@ybl',
    syntheticCategory: 'SUSPICIOUS',
    registeredEntityLabel: 'Customer Refund Desk (Synthetic Demo Case)',
    isVerifiedDemoMerchant: false,
    syntheticReportCount: 3,
    syntheticVelocityFlag: true,
    lastIncidentDaysAgo: 4,
    tags: ['refund_impersonation', 'unusual_burst_activity'],
    summaryEn:
      'Synthetic dataset shows 3 recent unverified refund-related reports and sudden burst requests.',
    summaryTa:
      'சோதனை தரவுத்தளத்தில் சமீபத்திய 3 பணத்தைத் திரும்பப்பெறும் புகார்கள் மற்றும் திடீர் பரிவர்த்தனை உயர்வு பதிவாகியுள்ளது.',
  },
  {
    upiId: 'olx.buyer.adv@okicici',
    syntheticCategory: 'SUSPICIOUS',
    registeredEntityLabel: 'Marketplace Buyer Advance (Synthetic Demo Case)',
    isVerifiedDemoMerchant: false,
    syntheticReportCount: 2,
    syntheticVelocityFlag: false,
    lastIncidentDaysAgo: 9,
    tags: ['marketplace_advance_pattern'],
    summaryEn:
      'Synthetic dataset flags this test handle for repeated marketplace "scan to receive money" reports.',
    summaryTa:
      'பணம் பெற QR ஸ்கேன் செய்யச் சொல்லும் சோதனைப் புகார்கள் இந்த முகவரியில் பதிவாகியுள்ளன.',
  },
  {
    upiId: 'kyc.verify.urgent99@paytm',
    syntheticCategory: 'HIGH_RISK',
    registeredEntityLabel: 'Urgent KYC Update (Synthetic High-Risk Demo)',
    isVerifiedDemoMerchant: false,
    syntheticReportCount: 28,
    syntheticVelocityFlag: true,
    lastIncidentDaysAgo: 1,
    tags: ['kyc_scam_ring', 'impersonation', 'high_report_volume'],
    summaryEn:
      'Synthetic fraud registry contains 28 simulated scam reports linked to fake KYC deactivation warnings.',
    summaryTa:
      'போலி KYC எச்சரிக்கை மோசடியுடன் தொடர்புடைய 28 சோதனைப் புகார்கள் இந்த முகவரியில் உள்ளன.',
  },
  {
    upiId: 'lottery.prize.claim@upi',
    syntheticCategory: 'HIGH_RISK',
    registeredEntityLabel: 'Prize Claim Desk (Synthetic High-Risk Demo)',
    isVerifiedDemoMerchant: false,
    syntheticReportCount: 41,
    syntheticVelocityFlag: true,
    lastIncidentDaysAgo: 1,
    tags: ['lottery_scam', 'advance_fee_fraud'],
    summaryEn:
      'Synthetic fraud registry contains 41 simulated reports for advance-fee prize & lottery scams.',
    summaryTa:
      'பரிசு மற்றும் லாட்டரி முன்பணம் கோரும் மோசடியில் 41 சோதனைப் புகார்கள் பதிவாகியுள்ளன.',
  },
];

export const SYNTHETIC_DEMO_QR_CASES: DemoQrTestCase[] = [
  {
    id: 'demo-normal-tiffin',
    labelEn: 'Normal Shop QR (Demo)',
    labelTa: 'சாதாரண கடை QR (மாதிரி)',
    expectedCategory: 'LOW_RISK_INDICATORS',
    descriptionEn: 'Annapoorna Tiffin Centre — ₹120 breakfast payment',
    descriptionTa: 'அன்னபூர்ணா டிபன் சென்டர் — ₹120 காலை உணவு',
    qrPayload:
      'upi://pay?pa=annapoorna.tiffin@okaxis&pn=Annapoorna%20Tiffin%20Centre&am=120.00&cu=INR&tn=Breakfast&mc=5814',
    upiId: 'annapoorna.tiffin@okaxis',
    displayName: 'Annapoorna Tiffin Centre',
    amount: 120,
  },
  {
    id: 'demo-suspicious-refund',
    labelEn: 'Suspicious Refund QR (Demo)',
    labelTa: 'சந்தேகத்திற்குரிய ரீஃபண்ட் QR (மாதிரி)',
    expectedCategory: 'SUSPICIOUS',
    descriptionEn: 'Customer Refund Desk — asks ₹1,999 to "verify refund"',
    descriptionTa: 'பணம் திரும்பப் பெற ₹1,999 செலுத்தக் கோரும் சந்தேக QR',
    qrPayload:
      'upi://pay?pa=quick.refund.help@ybl&pn=Customer%20Refund%20Desk&am=1999.00&cu=INR&tn=Refund%20Verification',
    upiId: 'quick.refund.help@ybl',
    displayName: 'Customer Refund Desk',
    amount: 1999,
  },
  {
    id: 'demo-high-risk-kyc',
    labelEn: 'High-Risk KYC Scam QR (Demo)',
    labelTa: 'அதிக ஆபத்து KYC மோசடி QR (மாதிரி)',
    expectedCategory: 'HIGH_RISK',
    descriptionEn: 'Urgent KYC Update — ₹4,999 account reactivation trap',
    descriptionTa: 'அவசர KYC புதுப்பிப்பு — ₹4,999 மோசடி வலையில் எச்சரிக்கை',
    qrPayload:
      'upi://pay?pa=kyc.verify.urgent99@paytm&pn=Urgent%20KYC%20Update&am=4999.00&cu=INR&tn=Urgent%20KYC%20Verification',
    upiId: 'kyc.verify.urgent99@paytm',
    displayName: 'Urgent KYC Update',
    amount: 4999,
  },
  {
    id: 'demo-unknown-recipient',
    labelEn: 'Unknown / New Recipient (Demo)',
    labelTa: 'தெரியாத / புதிய பெறுநர் (மாதிரி)',
    expectedCategory: 'UNKNOWN',
    descriptionEn: 'ramesh.hardware2026@okhdfcbank — not present in demo registry',
    descriptionTa: 'சோதனை தரவுத்தளத்தில் இல்லாத புதிய பெறுநர்',
    qrPayload:
      'upi://pay?pa=ramesh.hardware2026@okhdfcbank&pn=Ramesh%20Hardware&am=650.00&cu=INR&tn=Pipe%20fittings',
    upiId: 'ramesh.hardware2026@okhdfcbank',
    displayName: 'Ramesh Hardware',
    amount: 650,
  },
];
