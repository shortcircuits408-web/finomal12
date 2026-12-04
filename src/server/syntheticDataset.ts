import type {
  DemoQrTestCase,
  NetworkEdge,
  NetworkNode,
  RiskCategory,
  RiskTier,
} from '../shared/types';

export interface SyntheticRegistryEntry {
  upiId: string;
  syntheticCategory: Exclude<RiskCategory, 'UNKNOWN'>;
  riskTier: RiskTier;
  baseRiskScore: number;
  registeredEntityLabel: string;
  isVerifiedDemoMerchant: boolean;
  syntheticReportCount: number;
  syntheticVelocityFlag: boolean;
  lastIncidentDaysAgo: number | null;
  clusterId?: string;
  tags: string[];
  summaryEn: string;
  summaryTa: string;
}

export const SYNTHETIC_DEMO_REGISTRY: SyntheticRegistryEntry[] = [
  {
    upiId: 'annapoorna.tiffin@okaxis',
    syntheticCategory: 'LOW_RISK_INDICATORS',
    riskTier: 'LOW',
    baseRiskScore: 8,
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
    riskTier: 'LOW',
    baseRiskScore: 10,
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
    upiId: 'metro.groceries@okicici',
    syntheticCategory: 'LOW_RISK_INDICATORS',
    riskTier: 'LOW',
    baseRiskScore: 12,
    registeredEntityLabel: 'Metro Fresh Groceries (Synthetic Demo Merchant)',
    isVerifiedDemoMerchant: true,
    syntheticReportCount: 0,
    syntheticVelocityFlag: false,
    lastIncidentDaysAgo: null,
    tags: ['demo_retail', 'verified_kyc_merchant'],
    summaryEn:
      'Matches a verified synthetic retail merchant with stable daily transaction volume.',
    summaryTa:
      'சோதனை தரவுத்தளத்தில் நிலையான தினசரி பரிவர்த்தனைகளைக் கொண்ட சாதாரண வணிகர்.',
  },
  {
    upiId: 'quick.refund.help@ybl',
    syntheticCategory: 'SUSPICIOUS',
    riskTier: 'MEDIUM',
    baseRiskScore: 44,
    registeredEntityLabel: 'Customer Refund Desk (Synthetic Demo Case)',
    isVerifiedDemoMerchant: false,
    syntheticReportCount: 3,
    syntheticVelocityFlag: true,
    lastIncidentDaysAgo: 4,
    clusterId: 'cluster-refund-01',
    tags: ['refund_impersonation', 'unusual_burst_activity'],
    summaryEn:
      'Synthetic dataset shows 3 recent unverified refund-related reports and sudden burst requests.',
    summaryTa:
      'சோதனை தரவுத்தளத்தில் சமீபத்திய 3 பணத்தைத் திரும்பப்பெறும் புகார்கள் மற்றும் திடீர் பரிவர்த்தனை உயர்வு பதிவாகியுள்ளது.',
  },
  {
    upiId: 'olx.buyer.adv@okicici',
    syntheticCategory: 'SUSPICIOUS',
    riskTier: 'MEDIUM',
    baseRiskScore: 39,
    registeredEntityLabel: 'Marketplace Buyer Advance (Synthetic Demo Case)',
    isVerifiedDemoMerchant: false,
    syntheticReportCount: 2,
    syntheticVelocityFlag: false,
    lastIncidentDaysAgo: 9,
    clusterId: 'cluster-market-02',
    tags: ['marketplace_advance_pattern'],
    summaryEn:
      'Synthetic dataset flags this test handle for repeated marketplace "scan to receive money" reports.',
    summaryTa:
      'பணம் பெற QR ஸ்கேன் செய்யச் சொல்லும் சோதனைப் புகார்கள் இந்த முகவரியில் பதிவாகியுள்ளன.',
  },
  {
    upiId: 'mule.relay.01@ybl',
    syntheticCategory: 'HIGH_RISK',
    riskTier: 'HIGH',
    baseRiskScore: 68,
    registeredEntityLabel: 'Mule Relay Node 01 (Synthetic Network Case)',
    isVerifiedDemoMerchant: false,
    syntheticReportCount: 11,
    syntheticVelocityFlag: true,
    lastIncidentDaysAgo: 2,
    clusterId: 'cluster-kyc-ring-alpha',
    tags: ['mule_relay', 'rapid_fan_out', 'kyc_scam_ring'],
    summaryEn:
      'Synthetic network intelligence links this account to rapid multi-hop transfers toward flagged cash-out nodes.',
    summaryTa:
      'சந்தேகத்திற்குரிய பணப் பரிமாற்றச் சங்கிலியுடன் தொடர்புடைய கணக்காக அடையாளம் காணப்பட்டுள்ளது.',
  },
  {
    upiId: 'kyc.verify.urgent99@paytm',
    syntheticCategory: 'HIGH_RISK',
    riskTier: 'CRITICAL',
    baseRiskScore: 86,
    registeredEntityLabel: 'Urgent KYC Update (Synthetic Critical-Risk Demo)',
    isVerifiedDemoMerchant: false,
    syntheticReportCount: 28,
    syntheticVelocityFlag: true,
    lastIncidentDaysAgo: 1,
    clusterId: 'cluster-kyc-ring-alpha',
    tags: ['kyc_scam_ring', 'impersonation', 'high_report_volume'],
    summaryEn:
      'Synthetic fraud registry contains 28 simulated scam reports linked to fake KYC deactivation warnings.',
    summaryTa:
      'போலி KYC எச்சரிக்கை மோசடியுடன் தொடர்புடைய 28 சோதனைப் புகார்கள் இந்த முகவரியில் உள்ளன.',
  },
  {
    upiId: 'lottery.prize.claim@upi',
    syntheticCategory: 'HIGH_RISK',
    riskTier: 'CRITICAL',
    baseRiskScore: 91,
    registeredEntityLabel: 'Prize Claim Desk (Synthetic Critical-Risk Demo)',
    isVerifiedDemoMerchant: false,
    syntheticReportCount: 41,
    syntheticVelocityFlag: true,
    lastIncidentDaysAgo: 1,
    clusterId: 'cluster-prize-ring-beta',
    tags: ['lottery_scam', 'advance_fee_fraud'],
    summaryEn:
      'Synthetic fraud registry contains 41 simulated reports for advance-fee prize & lottery scams.',
    summaryTa:
      'பரிசு மற்றும் லாட்டரி முன்பணம் கோரும் மோசடியில் 41 சோதனைப் புகார்கள் பதிவாகியுள்ளன.',
  },
  {
    upiId: 'shell.cashout.88@ibl',
    syntheticCategory: 'HIGH_RISK',
    riskTier: 'CRITICAL',
    baseRiskScore: 94,
    registeredEntityLabel: 'Shell Cashout Hub 88 (Synthetic Mule Hub)',
    isVerifiedDemoMerchant: false,
    syntheticReportCount: 35,
    syntheticVelocityFlag: true,
    lastIncidentDaysAgo: 1,
    clusterId: 'cluster-kyc-ring-alpha',
    tags: ['mule_cashout_hub', 'linked_device_cluster'],
    summaryEn:
      'Synthetic graph analytics identify this hub as a high-velocity mule cash-out aggregator.',
    summaryTa:
      'மோசடி பணத்தைத் திரட்டும் முக்கிய மையக் கணக்காக அடையாளம் காணப்பட்டுள்ளது.',
  },
];

export const SYNTHETIC_GRAPH_NODES: NetworkNode[] = [
  {
    id: 'kyc.verify.urgent99@paytm',
    label: 'Urgent KYC Trap',
    type: 'beneficiary',
    riskTier: 'CRITICAL',
    riskScore: 86,
    flagged: true,
    clusterId: 'cluster-kyc-ring-alpha',
  },
  {
    id: 'mule.relay.01@ybl',
    label: 'Mule Relay 01',
    type: 'mule',
    riskTier: 'HIGH',
    riskScore: 68,
    flagged: true,
    clusterId: 'cluster-kyc-ring-alpha',
  },
  {
    id: 'shell.cashout.88@ibl',
    label: 'Shell Cashout 88',
    type: 'mule',
    riskTier: 'CRITICAL',
    riskScore: 94,
    flagged: true,
    clusterId: 'cluster-kyc-ring-alpha',
  },
  {
    id: 'simblock.support@axl',
    label: 'SIM Block Helpline',
    type: 'beneficiary',
    riskTier: 'HIGH',
    riskScore: 76,
    flagged: true,
    clusterId: 'cluster-kyc-ring-alpha',
  },
  {
    id: 'quick.refund.help@ybl',
    label: 'Refund Desk',
    type: 'beneficiary',
    riskTier: 'MEDIUM',
    riskScore: 44,
    flagged: true,
    clusterId: 'cluster-refund-01',
  },
  {
    id: 'lottery.prize.claim@upi',
    label: 'Prize Claim Desk',
    type: 'beneficiary',
    riskTier: 'CRITICAL',
    riskScore: 91,
    flagged: true,
    clusterId: 'cluster-prize-ring-beta',
  },
  {
    id: 'olx.buyer.adv@okicici',
    label: 'Marketplace Buyer',
    type: 'beneficiary',
    riskTier: 'MEDIUM',
    riskScore: 39,
    flagged: false,
    clusterId: 'cluster-market-02',
  },
  {
    id: 'annapoorna.tiffin@okaxis',
    label: 'Annapoorna Tiffin',
    type: 'merchant',
    riskTier: 'LOW',
    riskScore: 8,
    flagged: false,
  },
  {
    id: 'kaveri.medicals@oksbi',
    label: 'Kaveri Medicals',
    type: 'merchant',
    riskTier: 'LOW',
    riskScore: 10,
    flagged: false,
  },
  {
    id: 'acct-sim-4091',
    label: 'Account ••4091',
    type: 'sender',
    riskTier: 'HIGH',
    riskScore: 62,
    flagged: false,
    clusterId: 'cluster-kyc-ring-alpha',
  },
  {
    id: 'acct-sim-7720',
    label: 'Account ••7720',
    type: 'sender',
    riskTier: 'LOW',
    riskScore: 12,
    flagged: false,
  },
];

export const SYNTHETIC_GRAPH_EDGES: NetworkEdge[] = [
  {
    id: 'edge-1',
    from: 'acct-sim-4091',
    to: 'kyc.verify.urgent99@paytm',
    relationship: 'payment',
    amount: 4999,
    suspicious: true,
  },
  {
    id: 'edge-2',
    from: 'kyc.verify.urgent99@paytm',
    to: 'mule.relay.01@ybl',
    relationship: 'mule_relay',
    amount: 14500,
    suspicious: true,
  },
  {
    id: 'edge-3',
    from: 'mule.relay.01@ybl',
    to: 'shell.cashout.88@ibl',
    relationship: 'mule_relay',
    amount: 42000,
    suspicious: true,
  },
  {
    id: 'edge-4',
    from: 'simblock.support@axl',
    to: 'mule.relay.01@ybl',
    relationship: 'shared_device',
    suspicious: true,
  },
  {
    id: 'edge-5',
    from: 'quick.refund.help@ybl',
    to: 'shell.cashout.88@ibl',
    relationship: 'cluster_link',
    amount: 9500,
    suspicious: true,
  },
  {
    id: 'edge-6',
    from: 'lottery.prize.claim@upi',
    to: 'shell.cashout.88@ibl',
    relationship: 'mule_relay',
    amount: 25000,
    suspicious: true,
  },
  {
    id: 'edge-7',
    from: 'acct-sim-7720',
    to: 'annapoorna.tiffin@okaxis',
    relationship: 'payment',
    amount: 120,
    suspicious: false,
  },
  {
    id: 'edge-8',
    from: 'acct-sim-7720',
    to: 'kaveri.medicals@oksbi',
    relationship: 'payment',
    amount: 480,
    suspicious: false,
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

export const SYNTHETIC_SIMULATION_SCENARIOS: SimulationScenario[] = [
  {
    id: 'sim-normal-retail',
    label: 'Normal Retail Payment',
    description: 'Verified local pharmacy purchase within normal spend baseline.',
    senderAccountRef: 'acct-sim-7720',
    beneficiaryUpiId: 'kaveri.medicals@oksbi',
    displayName: 'Kaveri Medicals',
    amount: 480,
    note: 'Pharmacy invoice',
  },
  {
    id: 'sim-refund-trap',
    label: 'Medium-Risk Refund Trap',
    description: 'Customer lured into paying ₹2,450 for fake refund verification.',
    senderAccountRef: 'acct-sim-3104',
    beneficiaryUpiId: 'quick.refund.help@ybl',
    displayName: 'Customer Refund Desk',
    amount: 2450,
    note: 'Urgent refund verify',
  },
  {
    id: 'sim-mule-relay',
    label: 'High-Risk Mule Chain Transfer',
    description: 'High-value transfer into a connected mule relay node.',
    senderAccountRef: 'acct-sim-4091',
    beneficiaryUpiId: 'mule.relay.01@ybl',
    displayName: 'Relay Settlement',
    amount: 34500,
    note: 'Urgent advance settlement',
  },
  {
    id: 'sim-critical-kyc',
    label: 'Critical KYC Impersonation Ring',
    description: 'Large KYC suspension extortion payment linked to shell cashout hub.',
    senderAccountRef: 'acct-sim-4091',
    beneficiaryUpiId: 'kyc.verify.urgent99@paytm',
    displayName: 'Urgent KYC Helpline',
    amount: 48500,
    note: 'Urgent KYC accountblock verify',
  },
];
