import type { FullLocalePack } from '../types';

export const EN_LOCALE: FullLocalePack = {
  ui: {
    brandName: 'FINOMAL Shield',
    navHome: 'Home',
    navHistory: 'History',
    navSafety: 'Safety Guide',
    navSafetyShort: 'Safety',
    navSettings: 'Settings',
    scanQrCta: 'Scan UPI QR',
    changeLanguageBtn: 'Language',
    languagePickerTitle: 'Choose Your Language',
    languageSearchPlaceholder: 'Search language (e.g. Hindi, తెలుగు, தமிழ்)...',
    popularLanguagesLabel: 'Commonly Used',
    allLanguagesLabel: 'All 22 Official Indian Languages & English',
    noLanguagesFound: 'No matching language found. Try typing in English or native script.',
    heroTitle: 'Check any UPI recipient before you send money',
    heroSubtitle:
      'Scan a shop QR code or enter a UPI ID to review plain-language risk indicators, spot common scam patterns, and decide safely.',
    privacyLine:
      'Security guarantee: FINOMAL Shield never asks for your UPI PIN, OTP, card CVV, or bank password.',
    demoNoticeBanner:
      'Demo mode active: Risk checks currently use clearly labelled synthetic demo data, not live bank or NPCI feeds.',
    howItWorksTitle: '3 simple steps before you pay',
    step1Short: '1. Scan QR or type UPI ID',
    step2Short: '2. Review name & amount',
    step3Short: '3. See risk check & decide',
    manualCheckTitle: 'Check a UPI ID manually',
    manualUpiLabel: 'Receiver UPI ID',
    manualUpiPlaceholder: 'e.g. annapoorna.tiffin@okaxis',
    pasteUpiBtn: 'Paste',
    pasteErrorMsg: 'Could not read clipboard. Please paste directly into the box.',
    manualAmountLabel: 'Optional Amount (INR)',
    manualAmountPlaceholder: 'e.g. 500',
    checkUpiBtn: 'Review & Check UPI ID',
    quickDemoLabel: 'Try synthetic test cases:',
    recentHistoryTitle: 'Recent Risk Checks',
    viewAllHistory: 'View all history',
    clearHistoryBtn: 'Clear History',
    emptyHistoryTitle: 'No risk checks yet',
    emptyHistoryDesc:
      'Scan a UPI QR code or check a UPI ID above. Your recent checks stay private and can be cleared anytime.',
    safetyHighlightsTitle: 'Essential UPI Safety Habits',
    scannerTitle: 'Scan or Upload UPI QR Code',
    scannerTabCamera: 'Camera Scan',
    scannerTabUpload: 'Upload / Paste QR',
    scannerTabDemo: 'Demo QR Cases',
    cameraUnavailableMsg:
      'Camera preview is unavailable or permission was declined. You can upload a QR image or test with the Demo QR cases.',
    startCameraBtn: 'Enable Camera Scanner',
    stopCameraBtn: 'Stop Camera',
    uploadQrPrompt: 'Choose a QR code image (PNG or JPG) to decode locally',
    uploadQrHint: 'Decoded on your device before sending only receiver details for risk check.',
    pasteRawQrLabel: 'Or paste a raw UPI QR string for testing',
    parseRawQrBtn: 'Extract QR Details',
    useDemoQrBtn: 'Review & Check QR',
    downloadQrBtn: 'Save PNG',
    reviewTitle: 'Review Extracted Payment Details',
    reviewSubtitle:
      'Confirm the receiver details extracted from the QR code before running the risk check.',
    fieldUpiId: 'Receiver UPI ID',
    fieldDisplayName: 'Receiver Name',
    fieldAmount: 'Payment Amount',
    fieldNote: 'Payment Note',
    fieldMerchantCode: 'Merchant Category Code',
    notProvided: 'Not included in QR',
    analyzeRiskBtn: 'Analyse Payment Risk',
    backBtn: 'Back',
    analyzingTitle: 'Analysing risk indicators…',
    analyzingDesc: 'Checking UPI format, lexical scam patterns, and available demo records.',
    errorTitle: 'Could not complete risk check',
    retryBtn: 'Retry Check',
    offlineBanner:
      'You appear to be offline or the risk service is unreachable. Never rush a payment when verification is unavailable.',
    syntheticTag: 'Synthetic Demo Data — Not Live Banking Intelligence',
    reasonsHeading: 'Why FINOMAL flagged these indicators',
    checkedHeading: 'Indicators Checked',
    unavailableHeading: 'Unavailable in Standalone Mode',
    modelBaselineLabel: 'Risk Engine Baseline',
    decisionHeading: 'Choose your next step',
    whatToDoLabel: 'Recommended step',
    listenBtn: 'Listen',
    stopListeningBtn: 'Stop Audio',
    cancelPaymentBtn: 'Cancel Payment',
    continueToUpiBtn: 'Continue to UPI App',
    cancelledSuccessMsg:
      'Payment cancelled safely. No money was moved and no UPI app was opened.',
    handoffModalTitle: 'Verify inside your UPI app before paying',
    handoffModalBody:
      'FINOMAL Shield will open your UPI payment app with the recipient details pre-filled. You remain in full control.',
    handoffChecklist1:
      'Check the verified bank account name shown by Google Pay, PhonePe, Paytm, or BHIM.',
    handoffChecklist2:
      'Confirm you are SENDING money—never enter your UPI PIN to receive money or a refund.',
    handoffChecklist3:
      'FINOMAL never enters your PIN, approves payments, or reads your bank balance.',
    confirmOpenUpiBtn: 'Open UPI Payment Link',
    generatedIntentLabel: 'Standard UPI Intent URI',
    handoffPreparedMsg:
      'UPI intent prepared. On an Android device with a UPI app installed, tapping below launches your chosen app.',
    copyIntentBtn: 'Copy UPI Link',
    copiedLabel: 'Copied',
    closeBtn: 'Close',
    settingsTitle: 'Language, Readability & Privacy',
    languageLabel: 'Display Language (All Indian Languages)',
    languageSubtitle: 'Supports English and all 22 official Eighth Schedule languages of India.',
    textSizeLabel: 'Reading Text Size',
    textSizeStandard: 'Standard',
    textSizeLarge: 'Large (Easy Read)',
    themeLabel: 'Appearance Theme',
    themeLight: 'Light',
    themeDark: 'Dark',
    privacyControlsTitle: 'Privacy & Data Controls',
    privacyPolicySummary:
      'FINOMAL Shield stores only minimal recent check summaries locally and uses salted hashes in server audit logs. UPI PINs, OTPs, and bank passwords are strictly blocked and never stored.',
    storedChecksLabel: 'Stored checks',
    filterAllLabel: 'All',
    validationInvalidUpi: 'Please enter a valid UPI ID (example: shopname@okaxis).',
    validationInvalidAmount: 'Enter an amount between ₹1 and ₹10,00,000, or leave blank.',
    validationNoQrInImage:
      'No QR code was found in this image. Please try a clearer image or paste the QR text.',
    validationInvalidQr: 'This QR code is not a valid UPI payment code.',
    decisionLabels: {
      pending: 'Reviewed',
      cancelled: 'Cancelled safely',
      continued_to_upi: 'Continued to UPI app',
    },
    categoryShortLabels: {
      LOW_RISK_INDICATORS: 'Low Risk Indicators',
      SUSPICIOUS: 'Suspicious',
      HIGH_RISK: 'High Risk',
      UNKNOWN: 'Unknown / Unverified',
    },
    safetyGuides: [
      {
        id: 'receive-money-myth',
        title: 'You never enter a UPI PIN to receive money',
        summary:
          'Scammers send QR codes or collect requests claiming you must scan and enter your PIN to get a refund or buyer advance.',
        rule: 'Entering your UPI PIN ALWAYS sends money out of your account.',
      },
      {
        id: 'fake-kyc-support',
        title: 'Beware urgent KYC or customer-care calls',
        summary:
          'Fraudsters impersonate banks, courier teams, or telecom staff warning your account or SIM will be blocked today.',
        rule: 'Never pay a "verification" amount or install screen-sharing apps.',
      },
      {
        id: 'verify-name-in-app',
        title: 'Match the bank-registered name before paying',
        summary:
          'QR stickers at shops can sometimes be tampered with, or display names can be misleading.',
        rule: 'Read the verified banking name inside your UPI app before typing your PIN.',
      },
    ],
    architectureTitle: 'How FINOMAL Shield Works & Future UPI Integration',
    architectureDesc:
      'FINOMAL Shield separates its user interface from a modular Fraud-Intelligence Provider so authorized bank, PSP, or cybercrime registries can replace synthetic demo data without rebuilding the app.',
    roadmapSteps: [
      {
        title: '1. Standalone Pre-Payment Companion (Current)',
        detail:
          'Works independently via QR scanning and manual UPI ID checks without accessibility-service hacks, screen scraping, or overlay abuse.',
      },
      {
        title: '2. Authorized Fraud Intelligence Adapters',
        detail:
          'Pluggable provider contract connects to I4C / cybercrime feeds, PSP risk APIs, and verified merchant registries once partner agreements are active.',
      },
      {
        title: '3. Licensed PSP / UPI App Embedded Warnings',
        detail:
          'Real-time warnings inside third-party UPI payment screens require formal PSP bank sponsorship, NPCI compliance reviews, and explicit API integration.',
      },
    ],
  },
  risk: {
    categories: {
      LOW_RISK_INDICATORS: {
        headline: 'Low Risk Indicators (Synthetic Demo)',
        guidance:
          'No warning indicators were found in the available synthetic dataset. Still verify the shop or receiver name inside your UPI app before entering your PIN.',
        safetyReminder:
          'Important: Low risk indicators do NOT guarantee that an account is completely safe.',
        whatToDo:
          'You may proceed to your UPI app, and always confirm the bank-registered name before entering your PIN.',
      },
      SUSPICIOUS: {
        headline: 'Suspicious Indicators Detected',
        guidance:
          'Warning signs were found before this payment. Pause and verify the receiver independently via a known phone number before sending money.',
        safetyReminder:
          'Never pay money to receive a refund, lottery prize, or buyer payment.',
        whatToDo:
          'Pause and call the person or shop on an official number before paying.',
      },
      HIGH_RISK: {
        headline: 'High Risk Warning — Do Not Pay Blindly',
        guidance:
          'Strong fraud-risk indicators were detected in the available data. We strongly recommend cancelling this payment and verifying through official channels.',
        safetyReminder:
          'No bank, government office, or customer support team asks you to scan a QR or send money for KYC.',
        whatToDo:
          'Cancel this payment now. Do not scan or enter your PIN.',
      },
      UNKNOWN: {
        headline: 'Unknown / Unable to Verify',
        guidance:
          'No verified record was found in the available dataset. FINOMAL Shield does not mark unverified recipients as safe. Confirm who you are paying first.',
        safetyReminder:
          'Unknown recipients require extra caution—double-check the banking name inside your UPI app.',
        whatToDo:
          'Confirm the recipient identity personally before paying.',
      },
    },
    reasons: {
      LEXICAL_IMPERSONATION_PATTERN: {
        title: 'High-risk scam keywords detected in payment details',
        detail:
          'Terms associated with common impersonation scams ({terms}) appear in the UPI ID, name, or note.',
      },
      LEXICAL_SUSPICIOUS_INDUCEMENT: {
        title: 'Payment note or handle mentions refund, reward, or urgency',
        detail:
          'Remember: You never need to scan a QR code or send money to receive a refund, prize, or cashback ({terms}).',
      },
      UNRECOGNIZED_PSP_HANDLE: {
        title: 'Uncommon or unrecognized UPI app handle',
        detail:
          'The handle "{handle}" is not in FINOMAL\'s list of common Indian PSP handles.',
      },
      HIGH_VALUE_TRANSFER: {
        title: 'High payment amount (₹{amount})',
        detail:
          'Large transfers carry higher financial impact. Confirm the recipient over a trusted phone call before authorizing.',
      },
      SYNTHETIC_DEMO_NORMAL_PROFILE: {
        title: 'Normal profile in synthetic demo registry',
        detail:
          'Matches a normal synthetic demo profile with zero simulated fraud reports.',
      },
      SYNTHETIC_DEMO_SUSPICIOUS_REPORTS: {
        title: '{count} simulated fraud reports in demo registry',
        detail:
          'Synthetic demo dataset shows {count} recent unverified reports linked to common refund or advance scams.',
      },
      SYNTHETIC_DEMO_HIGH_RISK_REPORTS: {
        title: '{count} simulated fraud reports in demo registry',
        detail:
          'Synthetic fraud registry contains {count} simulated scam reports linked to high-risk fraud patterns.',
      },
      RECIPIENT_NOT_IN_DATASET: {
        title: 'Recipient not found in available demo dataset',
        detail:
          'No authorized fraud-intelligence record exists for this UPI ID. Absence of a warning does not mean the recipient is verified.',
      },
    },
    indicators: {
      upi_syntax: {
        name: 'UPI ID Syntax & PSP Handle Check',
        ok: 'Valid UPI format with recognized PSP handle.',
        uncommon: 'Valid syntax, but uncommon PSP handle.',
      },
      lexical_scam_rules: {
        name: 'Rule-Based Scam & Impersonation Classifier',
        flagged: 'Flagged scam inducement or impersonation terms.',
        clean: 'No known scam inducement keywords detected.',
      },
      demo_registry: {
        name: 'Synthetic Demo Fraud-Report Registry',
        unavailable: 'Demo registry temporarily unavailable.',
        matched: 'Matched synthetic demo record ({count} simulated reports).',
        notListed: 'Not listed in synthetic demo registry.',
      },
      live_npci_name: {
        name: 'Live Bank-Verified Account Holder Name',
        summary:
          'Requires authorized PSP/NPCI partner integration. Always verify the banking name inside your UPI app.',
      },
      live_i4c_telemetry: {
        name: 'Real-Time National Cybercrime / Bank Velocity Feed',
        summary:
          'Standalone demo uses synthetic data only. Not connected to live banking or cybercrime databases.',
      },
    },
    calibrationNotice:
      'Signals reflect synthetic demo rules and are not calibrated against live banking fraud rates.',
    demoCases: {
      'demo-normal-tiffin': {
        label: 'Normal Shop QR (Demo)',
        description: 'Annapoorna Tiffin Centre — ₹120 breakfast payment',
      },
      'demo-suspicious-refund': {
        label: 'Suspicious Refund QR (Demo)',
        description: 'Customer Refund Desk — asks ₹1,999 to "verify refund"',
      },
      'demo-high-risk-kyc': {
        label: 'High-Risk KYC Scam QR (Demo)',
        description: 'Urgent KYC Update — ₹4,999 account reactivation trap',
      },
      'demo-unknown-recipient': {
        label: 'Unknown / New Recipient (Demo)',
        description: 'ramesh.hardware2026@okhdfcbank — not present in demo registry',
      },
    },
  },
};
