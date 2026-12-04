import type { FullLocalePack } from '../types';

export const BN_LOCALE: FullLocalePack = {
  ui: {
    brandName: 'FINOMAL Shield',
    navHome: 'হোম',
    navHistory: 'ইতিহাস',
    navSafety: 'সুরক্ষা নির্দেশিকা',
    navSafetyShort: 'সুরক্ষা',
    navSettings: 'সেটিংস',
    scanQrCta: 'UPI QR স্ক্যান করুন',
    changeLanguageBtn: 'ভাষা',
    languagePickerTitle: 'আপনার ভাষা বেছে নিন',
    languageSearchPlaceholder: 'ভাষা খুঁজুন (যেমন বাংলা, हिन्दी, தமிழ்)...',
    popularLanguagesLabel: 'বহুল ব্যবহৃত ভাষা',
    allLanguagesLabel: 'ভারতের সকল ২২টি সরকারি ভাষা ও ইংরেজি',
    noLanguagesFound: 'কোনো ভাষা মেলেনি। অনুগ্রহ করে অন্য নাম লিখুন।',
    heroTitle: 'টাকা পাঠানোর আগে যেকোনো UPI প্রাপক যাচাই করুন',
    heroSubtitle:
      'দোকানের QR কোড স্ক্যান করুন বা UPI ID লিখুন। সহজ ভাষায় ঝুঁকির ইঙ্গিত বুঝে নিরাপদ সিদ্ধান্ত নিন।',
    privacyLine:
      'সুরক্ষা নিশ্চয়তা: FINOMAL Shield কখনোই আপনার UPI PIN, OTP, কার্ড CVV বা ব্যাংক পাসওয়ার্ড চায় না।',
    demoNoticeBanner:
      'ডেমো মোড চালু: বর্তমান পরীক্ষায় কেবল নমুনা ডেমো ডেটা ব্যবহৃত হচ্ছে; সরাসরি ব্যাংক বা NPCI ডেটা নয়।',
    howItWorksTitle: 'টাকা পাঠানোর আগে ৩টি সহজ ধাপ',
    step1Short: '১. QR স্ক্যান / UPI ID',
    step2Short: '২. নাম ও পরিমাণ দেখুন',
    step3Short: '৩. ঝুঁকি দেখে সিদ্ধান্ত নিন',
    manualCheckTitle: 'সরাসরি UPI ID পরীক্ষা করুন',
    manualUpiLabel: 'প্রাপকের UPI ID',
    manualUpiPlaceholder: 'যেমন annapoorna.tiffin@okaxis',
    pasteUpiBtn: 'পেস্ট',
    pasteErrorMsg: 'ক্লিপবোর্ড পড়া যায়নি। অনুগ্রহ করে বক্সে সরাসরি লিখুন।',
    manualAmountLabel: 'পরিমাণ (ঐচ্ছিক - INR)',
    manualAmountPlaceholder: 'যেমন 500',
    checkUpiBtn: 'UPI ID পরীক্ষা করুন',
    quickDemoLabel: 'নমুনা উদাহরণ দেখুন:',
    recentHistoryTitle: 'সাম্প্রতিক পরীক্ষা',
    viewAllHistory: 'সব ইতিহাস দেখুন',
    clearHistoryBtn: 'ইতিহাস মুছুন',
    emptyHistoryTitle: 'এখনো কোনো পরীক্ষা নেই',
    emptyHistoryDesc:
      'উপরের QR স্ক্যানার বা UPI ID যাচাই ব্যবহার করুন। আপনার তথ্য ব্যক্তিগত থাকে।',
    safetyHighlightsTitle: 'জরুরি UPI সুরক্ষা অভ্যাস',
    scannerTitle: 'UPI QR কোড স্ক্যান বা আপলোড করুন',
    scannerTabCamera: 'ক্যামেরা স্ক্যান',
    scannerTabUpload: 'ছবি আপলোড / টেক্সট',
    scannerTabDemo: 'ডেমো QR কেস',
    cameraUnavailableMsg:
      'ক্যামেরা চালু হয়নি বা অনুমতি মেলেনি। QR ছবি আপলোড করুন বা ডেমো QR ব্যবহার করুন।',
    startCameraBtn: 'ক্যামেরা চালু করুন',
    stopCameraBtn: 'ক্যামেরা বন্ধ করুন',
    uploadQrPrompt: 'QR কোডের ছবি বেছে নিন (PNG বা JPG)',
    uploadQrHint: 'আপনার ডিভাইসেই QR পড়া হয় এবং শুধু প্রাপকের তথ্য পরীক্ষার জন্য পাঠানো হয়।',
    pasteRawQrLabel: 'অথবা পরীক্ষার জন্য UPI QR টেক্সট পেস্ট করুন',
    parseRawQrBtn: 'QR তথ্য বের করুন',
    useDemoQrBtn: 'QR পরীক্ষা করুন',
    downloadQrBtn: 'PNG সংরক্ষণ',
    reviewTitle: 'প্রাপ্ত পেমেন্ট তথ্য যাচাই করুন',
    reviewSubtitle: 'ঝুঁকি পরীক্ষার আগে QR থেকে পাওয়া প্রাপকের তথ্য মিলিয়ে নিন।',
    fieldUpiId: 'প্রাপকের UPI ID',
    fieldDisplayName: 'প্রাপকের নাম',
    fieldAmount: 'পেমেন্ট পরিমাণ',
    fieldNote: 'পেমেন্ট নোট',
    fieldMerchantCode: 'মার্চেন্ট কোড',
    notProvided: 'QR-এ নেই',
    analyzeRiskBtn: 'পেমেন্ট ঝুঁকি বিশ্লেষণ করুন',
    backBtn: 'ফিরে যান',
    analyzingTitle: 'ঝুঁকির ইঙ্গিত বিশ্লেষণ করা হচ্ছে…',
    analyzingDesc: 'UPI ফরম্যাট, প্রতারণামূলক শব্দ ও ডেমো রেকর্ড যাচাই করা হচ্ছে।',
    errorTitle: 'ঝুঁকি পরীক্ষা সম্পন্ন করা যায়নি',
    retryBtn: 'আবার চেষ্টা করুন',
    offlineBanner:
      'আপনি অফলাইনে আছেন বা সেবা পাওয়া যাচ্ছে না। যাচাই ছাড়া তাড়াহুড়ো করে টাকা পাঠাবেন না।',
    syntheticTag: 'নমুনা ডেমো ডেটা — সরাসরি ব্যাংকিং তথ্য নয়',
    reasonsHeading: 'কেন FINOMAL এই ইঙ্গিতগুলো দেখিয়েছে',
    checkedHeading: 'যাচাইকৃত ইঙ্গিত',
    unavailableHeading: 'এই মোডে অনুপলব্ধ',
    modelBaselineLabel: 'বিশ্লেষণ ভিত্তি',
    decisionHeading: 'আপনার পরবর্তী পদক্ষেপ বেছে নিন',
    whatToDoLabel: 'প্রস্তাবিত পদক্ষেপ',
    listenBtn: 'শুনুন',
    stopListeningBtn: 'অডিও থামান',
    cancelPaymentBtn: 'পেমেন্ট বাতিল করুন',
    continueToUpiBtn: 'UPI অ্যাপে যান',
    cancelledSuccessMsg: 'পেমেন্ট নিরাপদে বাতিল হয়েছে। কোনো টাকা কাটেনি।',
    handoffModalTitle: 'টাকা পাঠানোর আগে UPI অ্যাপে নাম মিলিয়ে নিন',
    handoffModalBody:
      'FINOMAL Shield প্রাপকের তথ্যসহ আপনার UPI অ্যাপ খুলবে। সম্পূর্ণ নিয়ন্ত্রণ আপনার হাতে।',
    handoffChecklist1:
      'Google Pay, PhonePe, Paytm বা BHIM-এ দেখানো যাচাইকৃত ব্যাংক অ্যাকাউন্টের নাম পড়ুন।',
    handoffChecklist2:
      'আপনি টাকা পাঠাচ্ছেন তা নিশ্চিত করুন—টাকা বা রিফান্ড পেতে কখনো PIN দেবেন না।',
    handoffChecklist3:
      'FINOMAL কখনোই আপনার PIN দেয় না বা ব্যাংক ব্যালেন্স দেখে না।',
    confirmOpenUpiBtn: 'UPI লিংক খুলুন',
    generatedIntentLabel: 'স্ট্যান্ডার্ড UPI লিংক',
    handoffPreparedMsg:
      'UPI লিংক তৈরি হয়েছে। Android ফোনে UPI অ্যাপ থাকলে নিচে ট্যাপ করে খুলতে পারবেন।',
    copyIntentBtn: 'লিংক কপি করুন',
    copiedLabel: 'কপি হয়েছে',
    closeBtn: 'বন্ধ করুন',
    settingsTitle: 'ভাষা, পঠন ও গোপনীয়তা',
    languageLabel: 'অ্যাপের ভাষা (সকল ভারতীয় ভাষা)',
    languageSubtitle: 'ইংরেজি ও ভারতের সকল ২২টি সরকারি ভাষায় উপলব্ধ।',
    textSizeLabel: 'লেখার আকার',
    textSizeStandard: 'সাধারণ',
    textSizeLarge: 'বড় (সহজ পাঠ)',
    themeLabel: 'স্ক্রিন থিম',
    themeLight: 'লাইট (আলো)',
    themeDark: 'ডার্ক (অন্ধকার)',
    privacyControlsTitle: 'গোপনীয়তা ও ডেটা নিয়ন্ত্রণ',
    privacyPolicySummary:
      'FINOMAL Shield কেবল সাম্প্রতিক সংক্ষিপ্ত তথ্য রাখে। UPI PIN, OTP ও পাসওয়ার্ড কখনোই সংরক্ষণ করে না।',
    storedChecksLabel: 'সংরক্ষিত পরীক্ষা',
    filterAllLabel: 'সবগুলো',
    validationInvalidUpi: 'অনুগ্রহ করে সঠিক UPI ID লিখুন (যেমন shopname@okaxis)।',
    validationInvalidAmount: '₹1 থেকে ₹10,00,000-এর মধ্যে পরিমাণ লিখুন বা খালি রাখুন।',
    validationNoQrInImage: 'এই ছবিতে কোনো QR কোড পাওয়া যায়নি। স্পষ্ট ছবি বেছে নিন।',
    validationInvalidQr: 'এটি বৈধ UPI পেমেন্ট QR কোড নয়।',
    decisionLabels: {
      pending: 'পর্যালোচিত',
      cancelled: 'নিরাপদে বাতিল',
      continued_to_upi: 'UPI অ্যাপে গেছেন',
    },
    categoryShortLabels: {
      LOW_RISK_INDICATORS: 'কম ঝুঁকির ইঙ্গিত',
      SUSPICIOUS: 'সন্দেহজনক',
      HIGH_RISK: 'উচ্চ ঝুঁকি',
      UNKNOWN: 'অজানা / যাচাই করা যায়নি',
    },
    safetyGuides: [
      {
        id: 'receive-money-myth',
        title: 'টাকা পেতে কখনো UPI PIN দিতে হয় না',
        summary: 'প্রতারকরা রিফান্ড পাঠানোর কথা বলে QR স্ক্যান ও PIN দিতে বলে।',
        rule: 'UPI PIN দিলে সবসময় আপনার অ্যাকাউন্ট থেকে টাকা চলে যায়।',
      },
      {
        id: 'fake-kyc-support',
        title: 'জরুরি KYC বা কাস্টমার কেয়ার কল থেকে সাবধান',
        summary: 'ব্যাংক বা সিম কর্মী সেজে অ্যাকাউন্ট বন্ধের ভয় দেখানো হয়।',
        rule: 'যাচাইয়ের নামে টাকা পাঠাবেন না বা স্ক্রিন-শেয়ার অ্যাপ ইনস্টল করবেন না।',
      },
      {
        id: 'verify-name-in-app',
        title: 'টাকা দেওয়ার আগে ব্যাংকের আসল নাম মিলিয়ে নিন',
        summary: 'দোকানের QR স্টিকার বদলানো থাকতে পারে বা নাম বিভ্রান্তিকর হতে পারে।',
        rule: 'PIN দেওয়ার আগে UPI অ্যাপে দেখানো ব্যাংক নাম ভালো করে পড়ুন।',
      },
    ],
    architectureTitle: 'FINOMAL Shield কার্যপদ্ধতি ও ভবিষ্যৎ UPI সংযোগ',
    architectureDesc:
      'UI এবং ঝুঁকি ইঞ্জিন আলাদা থাকায় অনুমোদিত ব্যাংক ও সাইবার সুরক্ষা ডেটা সহজেই যুক্ত করা যায়।',
    roadmapSteps: [
      {
        title: '১. স্বতন্ত্র পূর্ব-পেমেন্ট সহায়ক (বর্তমান)',
        detail: 'অন্য অ্যাপের স্ক্রিন না পড়ে নিরাপদ QR স্ক্যান ও UPI যাচাইয়ে কাজ করে।',
      },
      {
        title: '২. অনুমোদিত প্রতারণা তথ্য সংযোগ',
        detail: 'অংশীদারিত্বের পর I4C ও PSP API-এর সাথে যুক্ত হতে প্রস্তুত।',
      },
      {
        title: '৩. ব্যাংক ও UPI অ্যাপের ভেতরে সতর্কতা',
        detail: 'সরাসরি সতর্কতার জন্য আনুষ্ঠানিক NPCI ও ব্যাংক অনুমোদন প্রয়োজন।',
      },
    ],
  },
  risk: {
    categories: {
      LOW_RISK_INDICATORS: {
        headline: 'কম ঝুঁকির ইঙ্গিত (নমুনা ডেমো)',
        guidance:
          'উপলব্ধ ডেমো ডেটায় কোনো সতর্কতা পাওয়া যায়নি। তবুও PIN দেওয়ার আগে UPI অ্যাপে নাম মিলিয়ে নিন।',
        safetyReminder: 'গুরুত্বপূর্ণ: কম ঝুঁকির ইঙ্গিত মানে অ্যাকাউন্ট ১০০% নিরাপদ হওয়ার নিশ্চয়তা নয়।',
        whatToDo: 'UPI অ্যাপে যেতে পারেন, তবে PIN দেওয়ার আগে ব্যাংকের নাম নিশ্চিত করুন।',
      },
      SUSPICIOUS: {
        headline: 'সন্দেহজনক ইঙ্গিত পাওয়া গেছে',
        guidance:
          'এই পেমেন্টের আগে সতর্কতার লক্ষণ দেখা গেছে। টাকা পাঠানোর আগে পরিচিত নম্বরে ফোন করে নিশ্চিত হোন।',
        safetyReminder: 'রিফান্ড বা পুরস্কার পেতে কখনোই টাকা পাঠাবেন না।',
        whatToDo: 'থামুন এবং আসল ফোন নম্বরে কথা বলে যাচাই করে তবেই পাঠান।',
      },
      HIGH_RISK: {
        headline: 'উচ্চ ঝুঁকির সতর্কতা — না জেনে টাকা পাঠাবেন না',
        guidance:
          'উপলব্ধ ডেটায় প্রতারণার জোরালো ইঙ্গিত পাওয়া গেছে। এখনই এই পেমেন্ট বাতিল করার পরামর্শ দিচ্ছি।',
        safetyReminder: 'কোনো ব্যাংক বা সরকারি অফিস KYC-র জন্য টাকা চায় না।',
        whatToDo: 'এখনই পেমেন্ট বাতিল করুন। কোনোভাবেই PIN দেবেন না।',
      },
      UNKNOWN: {
        headline: 'অজানা / যাচাই করা সম্ভব হয়নি',
        guidance:
          'উপলব্ধ ডেটাসেটে প্রাপকের তথ্য পাওয়া যায়নি। যাচাই ছাড়া কাউকে নিরাপদ ভাববেন না।',
        safetyReminder: 'অচেনা প্রাপকের ক্ষেত্রে UPI অ্যাপে ব্যাংকের নাম ভালোভাবে দেখুন।',
        whatToDo: 'টাকা পাঠানোর আগে ব্যক্তিগতভাবে প্রাপকের পরিচয় নিশ্চিত করুন।',
      },
    },
    reasons: {
      LEXICAL_IMPERSONATION_PATTERN: {
        title: 'বিবরণে উচ্চ ঝুঁকির প্রতারণামূলক শব্দ পাওয়া গেছে',
        detail: 'UPI ID, নাম বা নোটে প্রতারণার সাথে যুক্ত শব্দ ({terms}) দেখা গেছে।',
      },
      LEXICAL_SUSPICIOUS_INDUCEMENT: {
        title: 'নোটে বা ID-তে রিফান্ড, পুরস্কার বা তাড়ার উল্লেখ আছে',
        detail: 'মনে রাখবেন: রিফান্ড বা পুরস্কার পেতে QR স্ক্যান করে টাকা পাঠাতে হয় না ({terms})।',
      },
      UNRECOGNIZED_PSP_HANDLE: {
        title: 'অস্বাভাবিক বা অপরিচিত UPI হ্যান্ডেল',
        detail: '"{handle}" সাধারণ ভারতীয় UPI ব্যাংক তালিকায় নেই।',
      },
      HIGH_VALUE_TRANSFER: {
        title: 'বড় অঙ্কের পেমেন্ট (₹{amount})',
        detail: 'বড় টাকা পাঠানোর আগে বিশ্বস্ত ফোনে কথা বলে নিশ্চিত হোন।',
      },
      SYNTHETIC_DEMO_NORMAL_PROFILE: {
        title: 'নমুনা ডেমো তালিকায় সাধারণ প্রোফাইল',
        detail: 'শূন্য প্রতারণার অভিযোগসহ সাধারণ ডেমো প্রোফাইলের সাথে মিলেছে।',
      },
      SYNTHETIC_DEMO_SUSPICIOUS_REPORTS: {
        title: 'ডেমো তালিকায় {count}টি নমুনা প্রতারণার অভিযোগ',
        detail: 'এই ঠিকানায় ডেমো ডেটায় {count}টি সন্দেহজনক অভিযোগ নথিভুক্ত আছে।',
      },
      SYNTHETIC_DEMO_HIGH_RISK_REPORTS: {
        title: 'ডেমো তালিকায় {count}টি নমুনা প্রতারণার অভিযোগ',
        detail: 'উচ্চ ঝুঁকির প্রতারণার সাথে যুক্ত {count}টি নমুনা অভিযোগ রয়েছে।',
      },
      RECIPIENT_NOT_IN_DATASET: {
        title: 'ডেমো ডেটাসেটে প্রাপককে পাওয়া যায়নি',
        detail: 'এই UPI ID-র কোনো রেকর্ড নেই। সতর্কতা না থাকা মানে নিরাপদ নয়।',
      },
    },
    indicators: {
      upi_syntax: {
        name: 'UPI ফরম্যাট ও ব্যাংক হ্যান্ডেল যাচাই',
        ok: 'বৈধ UPI ফরম্যাট ও পরিচিত ব্যাংক হ্যান্ডেল।',
        uncommon: 'বৈধ ফরম্যাট, তবে অপরিচিত ব্যাংক হ্যান্ডেল।',
      },
      lexical_scam_rules: {
        name: 'নিয়ম-ভিত্তিক প্রতারণা শব্দ যাচাই',
        flagged: 'প্রতারণা বা প্রলোভনের শব্দ চিহ্নিত হয়েছে।',
        clean: 'কোনো পরিচিত প্রতারণার শব্দ মেলেনি।',
      },
      demo_registry: {
        name: 'নমুনা ডেমো অভিযোগ তালিকা',
        unavailable: 'ডেমো তালিকা সাময়িকভাবে অনুপলব্ধ।',
        matched: 'ডেমো রেকর্ড মিলেছে ({count}টি অভিযোগ)।',
        notListed: 'ডেমো তালিকায় নথিভুক্ত নয়।',
      },
      live_npci_name: {
        name: 'সরাসরি ব্যাংক-যাচাইকৃত অ্যাকাউন্ট নাম',
        summary: 'এর জন্য অনুমোদিত PSP/NPCI অংশীদারিত্ব প্রয়োজন। UPI অ্যাপে নাম দেখুন।',
      },
      live_i4c_telemetry: {
        name: 'তাৎক্ষণিক সাইবার ক্রাইম ও ব্যাংক ডেটা',
        summary: 'এই ডেমো কেবল নমুনা ডেটা ব্যবহার করে; লাইভ ব্যাংক ডেটাবেসের সাথে যুক্ত নয়।',
      },
    },
    calibrationNotice: 'এই ইঙ্গিতগুলো নমুনা ডেমো নিয়মের ওপর ভিত্তি করে, লাইভ ব্যাংক হার নয়।',
    demoCases: {
      'demo-normal-tiffin': {
        label: 'সাধারণ দোকান QR (ডেমো)',
        description: 'অন্নপূর্ণা টিফিন সেন্টার — ₹120 সকালের নাশতা',
      },
      'demo-suspicious-refund': {
        label: 'সন্দেহজনক রিফান্ড QR (ডেমো)',
        description: 'কাস্টমার রিফান্ড ডেস্ক — রিফান্ডের নামে ₹1,999 চায়',
      },
      'demo-high-risk-kyc': {
        label: 'উচ্চ ঝুঁকি KYC প্রতারণা QR (ডেমো)',
        description: 'জরুরি KYC আপডেট — ₹4,999 প্রতারণার ফাঁদ',
      },
      'demo-unknown-recipient': {
        label: 'অজানা / নতুন প্রাপক (ডেমো)',
        description: 'ডেমো তালিকায় না থাকা নতুন প্রাপক',
      },
    },
  },
};

export const AS_LOCALE: FullLocalePack = {
  ui: {
    brandName: 'FINOMAL Shield',
    navHome: 'মূল পৃষ্ঠা',
    navHistory: 'ইতিহাস',
    navSafety: 'সুৰক্ষা নিৰ্দেশিকা',
    navSafetyShort: 'সুৰক্ষা',
    navSettings: 'ছেটিংছ',
    scanQrCta: 'UPI QR স্কেন কৰক',
    changeLanguageBtn: 'ভাষা',
    languagePickerTitle: 'আপোনাৰ ভাষা বাছনি কৰক',
    languageSearchPlaceholder: 'ভাষা বিচাৰক (যেনে অসমীয়া, हिन्दी, বাংলা)...',
    popularLanguagesLabel: 'প্ৰচলিত ভাষাসমূহ',
    allLanguagesLabel: 'ভাৰতৰ আটাইবোৰ ২২টা চৰকাৰী ভাষা আৰু ইংৰাজী',
    noLanguagesFound: 'কোনো ভাষা পোৱা নগ’ল। অনুগ্ৰহ কৰি অন্য নাম লিখক।',
    heroTitle: 'টকা পঠিওৱাৰ আগতে যিকোনো UPI গ্ৰাহক পৰীক্ষা কৰক',
    heroSubtitle:
      'দোকানৰ QR ক’ড স্কেন কৰক বা UPI ID লিখক। সহজ ভাষাত বিপদৰ সংকেত বুজি সুৰক্ষিত সিদ্ধান্ত লওক।',
    privacyLine:
      'সুৰক্ষা গেৰাণ্টি: FINOMAL Shield-এ কেতিয়াও আপোনাৰ UPI PIN, OTP, কাৰ্ড CVV বা বেংক পাছৱৰ্ড নোসোধে।',
    demoNoticeBanner:
      'ডেম’ ম’ড সক্ৰিয়: বৰ্তমান পৰীক্ষাত কেৱল নমুনা ডেম’ তথ্য ব্যৱহাৰ কৰা হৈছে; পোনপটীয়া বেংক বা NPCI তথ্য নহয়।',
    howItWorksTitle: 'পৰিশোধৰ আগতে ৩টা সহজ পদক্ষেপ',
    step1Short: '১. QR স্কেন / UPI ID',
    step2Short: '২. নাম আৰু পৰিমাণ চাওক',
    step3Short: '৩. বিপদ চাই সিদ্ধান্ত লওক',
    manualCheckTitle: 'পোনপটীয়াকৈ UPI ID পৰীক্ষা কৰক',
    manualUpiLabel: 'গ্ৰাহকৰ UPI ID',
    manualUpiPlaceholder: 'যেনে annapoorna.tiffin@okaxis',
    pasteUpiBtn: 'পেষ্ট',
    pasteErrorMsg: 'ক্লিপব’ৰ্ড পঢ়িব পৰা নগ’ল। অনুগ্ৰহ কৰি বাকচত পোনপটীয়াকৈ লিখক।',
    manualAmountLabel: 'পৰিমাণ (ঐচ্ছিক - INR)',
    manualAmountPlaceholder: 'যেনে 500',
    checkUpiBtn: 'UPI ID পৰীক্ষা কৰক',
    quickDemoLabel: 'নমুনা উদাহৰণ চাওক:',
    recentHistoryTitle: 'শেহতীয়া পৰীক্ষাসমূহ',
    viewAllHistory: 'সকলো ইতিহাস চাওক',
    clearHistoryBtn: 'ইতিহাস মচক',
    emptyHistoryTitle: 'এতিয়ালৈ কোনো পৰীক্ষা নাই',
    emptyHistoryDesc:
      'ওপৰৰ QR স্কেনাৰ বা UPI ID পৰীক্ষা ব্যৱহাৰ কৰক। আপোনাৰ তথ্য ব্যক্তিগত হৈ থাকে।',
    safetyHighlightsTitle: 'প্ৰয়োজনীয় UPI সুৰক্ষা অভ্যাস',
    scannerTitle: 'UPI QR ক’ড স্কেন বা আপল’ড কৰক',
    scannerTabCamera: 'কেমেৰা স্কেন',
    scannerTabUpload: 'ছবি আপল’ড / লেখা',
    scannerTabDemo: 'ডেম’ QR কেছ',
    cameraUnavailableMsg:
      'কেমেৰা উপলব্ধ নহয় বা অনুমতি দিয়া হোৱা নাই। QR ছবি আপল’ড কৰক বা ডেম’ QR চাওক।',
    startCameraBtn: 'কেমেৰা আৰম্ভ কৰক',
    stopCameraBtn: 'কেমেৰা বন্ধ কৰক',
    uploadQrPrompt: 'QR ক’ডৰ ছবি বাছনি কৰক (PNG বা JPG)',
    uploadQrHint: 'আপোনাৰ ফোনতেই QR পঢ়া হয় আৰু কেৱল গ্ৰাহকৰ বিৱৰণহে পৰীক্ষালৈ পঠিওৱা হয়।',
    pasteRawQrLabel: 'বা পৰীক্ষাৰ বাবে UPI QR লেখা পেষ্ট কৰক',
    parseRawQrBtn: 'QR তথ্য উলিয়াওক',
    useDemoQrBtn: 'QR পৰীক্ষা কৰক',
    downloadQrBtn: 'PNG সংৰক্ষণ',
    reviewTitle: 'পোৱা পৰিশোধৰ বিৱৰণ নিশ্চিত কৰক',
    reviewSubtitle: 'বিপদ পৰীক্ষাৰ আগতে QR-ৰ পৰা পোৱা গ্ৰাহকৰ তথ্য পৰীক্ষা কৰক।',
    fieldUpiId: 'গ্ৰাহকৰ UPI ID',
    fieldDisplayName: 'গ্ৰাহকৰ নাম',
    fieldAmount: 'পৰিশোধৰ পৰিমাণ',
    fieldNote: 'টোকা',
    fieldMerchantCode: 'ব্যৱসায়ী ক’ড',
    notProvided: 'QR-ত নাই',
    analyzeRiskBtn: 'বিপদ বিশ্লেষণ কৰক',
    backBtn: 'পিছলৈ',
    analyzingTitle: 'বিপদৰ সংকেত বিশ্লেষণ কৰা হৈছে…',
    analyzingDesc: 'UPI ধৰণ, প্ৰতাৰণাৰ শব্দ আৰু ডেম’ তথ্য পৰীক্ষা কৰা হৈছে।',
    errorTitle: 'পৰীক্ষা সম্পূৰ্ণ কৰিব পৰা নগ’ল',
    retryBtn: 'পুনৰ চেষ্টা কৰক',
    offlineBanner:
      'আপুনি অফলাইনত আছে বা সেৱা উপলব্ধ নহয়। যাচাই নকৰাকৈ খৰধৰকৈ টকা নপঠিয়াব।',
    syntheticTag: 'নমুনা ডেম’ তথ্য — পোনপটীয়া বেংক তথ্য নহয়',
    reasonsHeading: 'FINOMAL-এ এই সংকেতসমূহ কিয় দেখুৱালে',
    checkedHeading: 'পৰীক্ষা কৰা সংকেতসমূহ',
    unavailableHeading: 'এই ম’ডত উপলব্ধ নহয়',
    modelBaselineLabel: 'পৰীক্ষাৰ ভিত্তি',
    decisionHeading: 'আপোনাৰ পৰৱৰ্তী পদক্ষেপ বাছনি কৰক',
    whatToDoLabel: 'পৰামৰ্শ দিয়া পদক্ষেপ',
    listenBtn: 'শুনক',
    stopListeningBtn: 'অডিঅ’ বন্ধ কৰক',
    cancelPaymentBtn: 'পৰিশোধ বাতিল কৰক',
    continueToUpiBtn: 'UPI এপলৈ যাওক',
    cancelledSuccessMsg: 'পৰিশোধ সুৰক্ষিতভাৱে বাতিল কৰা হ’ল। কোনো টকা কটা নগ’ল।',
    handoffModalTitle: 'পৰিশোধৰ আগতে UPI এপত নাম পৰীক্ষা কৰক',
    handoffModalBody:
      'FINOMAL Shield-এ গ্ৰাহকৰ বিৱৰণসহ আপোনাৰ UPI এপ খুলিব। সম্পূৰ্ণ নিয়ন্ত্ৰণ আপোনাৰ হাতত।',
    handoffChecklist1:
      'Google Pay, PhonePe, Paytm বা BHIM-ত দেখুওৱা বেংক একাউণ্টৰ নাম নিশ্চয় পঢ়ক।',
    handoffChecklist2:
      'আপুনি টকা পঠিয়াইছে বুলি নিশ্চিত হওক—টকা বা ৰিফাণ্ড পাবলৈ কেতিয়াও PIN নিদিব।',
    handoffChecklist3:
      'FINOMAL-এ কেতিয়াও আপোনাৰ PIN নিদিয়ে বা বেংক বেলেন্স নেচায়।',
    confirmOpenUpiBtn: 'UPI লিংক খোলক',
    generatedIntentLabel: 'মানক UPI লিংক',
    handoffPreparedMsg:
      'UPI লিংক সাজু হৈছে। Android ফোনত UPI এপ থাকিলে তলত টিপি খুলিব পাৰিব।',
    copyIntentBtn: 'লিংক কপি কৰক',
    copiedLabel: 'কপি হ’ল',
    closeBtn: 'বন্ধ কৰক',
    settingsTitle: 'ভাষা, পঢ়া আৰু গোপনীয়তা',
    languageLabel: 'এপৰ ভাষা (সকলো ভাৰতীয় ভাষা)',
    languageSubtitle: 'ইংৰাজী আৰু ভাৰতৰ আটাইবোৰ ২২টা চৰকাৰী ভাষাত উপলব্ধ।',
    textSizeLabel: 'আখৰৰ আকাৰ',
    textSizeStandard: 'সাধাৰণ',
    textSizeLarge: 'ডাঙৰ (সহজ পঢ়া)',
    themeLabel: 'স্ক্ৰীণ থিম',
    themeLight: 'লাইট (পোহৰ)',
    themeDark: 'ডাৰ্ক (আন্ধাৰ)',
    privacyControlsTitle: 'গোপনীয়তা আৰু তথ্য নিয়ন্ত্ৰণ',
    privacyPolicySummary:
      'FINOMAL Shield-এ কেৱল শেহতীয়া সংক্ষিপ্ত তথ্য ৰাখে। UPI PIN, OTP আৰু পাছৱৰ্ড কেতিয়াও সংগ্ৰহ নকৰে।',
    storedChecksLabel: 'সংৰক্ষিত পৰীক্ষা',
    filterAllLabel: 'সকলো',
    validationInvalidUpi: 'অনুগ্ৰহ কৰি শুদ্ধ UPI ID লিখক (যেনে shopname@okaxis)।',
    validationInvalidAmount: '₹1-ৰ পৰা ₹10,00,000-ৰ ভিতৰত পৰিমাণ লিখক বা খালী ৰাখক।',
    validationNoQrInImage: 'এই ছবিত কোনো QR ক’ড পোৱা নগ’ল। স্পষ্ট ছবি বাছনি কৰক।',
    validationInvalidQr: 'এইটো শুদ্ধ UPI পৰিশোধ QR ক’ড নহয়।',
    decisionLabels: {
      pending: 'পৰ্যালোচিত',
      cancelled: 'সুৰক্ষিতভাৱে বাতিল',
      continued_to_upi: 'UPI এপলৈ গ’ল',
    },
    categoryShortLabels: {
      LOW_RISK_INDICATORS: 'কম বিপদৰ সংকেত',
      SUSPICIOUS: 'সন্দেহজনক',
      HIGH_RISK: 'অধিক বিপদ',
      UNKNOWN: 'অজ্ঞাত / নিশ্চিত নহ’ল',
    },
    safetyGuides: [
      {
        id: 'receive-money-myth',
        title: 'টকা পাবলৈ কেতিয়াও UPI PIN দিব নালাগে',
        summary: 'প্ৰতাৰকে ৰিফাণ্ড পঠিয়াম বুলি কৈ QR স্কেন কৰি PIN দিবলৈ কয়।',
        rule: 'UPI PIN দিলে সদায় আপোনাৰ একাউণ্টৰ পৰা টকা ওলাই যায়।',
      },
      {
        id: 'fake-kyc-support',
        title: 'জৰুৰী KYC বা কাষ্টমাৰ কেয়াৰ ফোনকলৰ পৰা সাৱধান',
        summary: 'বেংক বা ছিম কৰ্মচাৰী বুলি কৈ একাউণ্ট বন্ধ হোৱাৰ ভয় দেখুৱায়।',
        rule: 'পৰীক্ষাৰ বাবে টকা নপঠিয়াব আৰু স্ক্ৰীণ-শ্বেয়াৰ এপ ইনষ্টল নকৰিব।',
      },
      {
        id: 'verify-name-in-app',
        title: 'টকা দিয়াৰ আগতে বেংকৰ নাম মিলাই লওক',
        summary: 'দোকানত QR ষ্টিকাৰ সলনি কৰা থাকিব পাৰে বা নাম বিভ্ৰান্তিকৰ হ’ব পাৰে।',
        rule: 'PIN দিয়াৰ আগতে UPI এপত দেখুওৱা প্ৰকৃত বেংক নাম পঢ়ক।',
      },
    ],
    architectureTitle: 'FINOMAL Shield কাৰ্যপদ্ধতি আৰু ভৱিষ্যতৰ UPI সংযোগ',
    architectureDesc:
      'UI আৰু বিপদ ইঞ্জিন পৃথক হোৱাৰ বাবে অনুমোদিত বেংক তথ্য সহজেই সংযোগ কৰিব পাৰি।',
    roadmapSteps: [
      {
        title: '১. স্বতন্ত্ৰ পূৰ্ব-পৰিশোধ সহায়ক (বৰ্তমান)',
        detail: 'অন্য এপৰ স্ক্ৰীণ নপঢ়াকৈ নিৰাপদ QR স্কেন আৰু UPI যাচাইয়েৰে কাম কৰে।',
      },
      {
        title: '২. অনুমোদিত প্ৰতাৰণা তথ্য সংযোগ',
        detail: 'চুক্তিৰ পিছত I4C আৰু PSP API-ৰ সৈতে যুক্ত হ’বলৈ সাজু।',
      },
      {
        title: '৩. বেংক আৰু UPI এপৰ ভিতৰত সতৰ্কবাণী',
        detail: 'পোনপটীয়া সতৰ্কবাণীৰ বাবে আনুষ্ঠানিক NPCI আৰু বেংক অনুমতি প্ৰয়োজন।',
      },
    ],
  },
  risk: {
    categories: {
      LOW_RISK_INDICATORS: {
        headline: 'কম বিপদৰ সংকেত (নমুনা ডেম’)',
        guidance:
          'উপলব্ধ ডেম’ তথ্যত কোনো সতৰ্কতা পোৱা নগ’ল। তথাপি PIN দিয়াৰ আগতে UPI এপত নাম পৰীক্ষা কৰক।',
        safetyReminder: 'গুৰুত্বপূৰ্ণ: কম বিপদৰ সংকেত মানে একাউণ্ট ১০০% সুৰক্ষিত বুলি গেৰাণ্টি নহয়।',
        whatToDo: 'UPI এপলৈ যাব পাৰে, কিন্তু PIN দিয়াৰ আগতে বেংকৰ নাম নিশ্চিত কৰক।',
      },
      SUSPICIOUS: {
        headline: 'সন্দেহজনক সংকেত পোৱা গৈছে',
        guidance:
          'এই পৰিশোধৰ আগতে সতৰ্কতামূলক লক্ষণ দেখা গৈছে। টকা পঠিওৱাৰ আগতে চিনাকি ফোন নম্বৰত কথা পাতি নিশ্চিত হওক।',
        safetyReminder: 'ৰিফাণ্ড বা পুৰস্কাৰ পাবলৈ কেতিয়াও টকা নিদিব।',
        whatToDo: 'ৰওক আৰু চৰকাৰী নম্বৰত ফোন কৰি নিশ্চিত হৈহে পঠিয়াওক।',
      },
      HIGH_RISK: {
        headline: 'অধিক বিপদৰ সতৰ্কবাণী — নজনাকৈ টকা নিদিব',
        guidance:
          'উপলব্ধ তথ্যত প্ৰতাৰণাৰ গুৰুতৰ সংকেত পোৱা গৈছে। এই পৰিশোধ এতিয়াই বাতিল কৰিবলৈ পৰামৰ্শ দিছোঁ।',
        safetyReminder: 'কোনো বেংক বা চৰকাৰী কাৰ্যালয়ে KYC-ৰ বাবে টকা নিবিচাৰে।',
        whatToDo: 'এতিয়াই পৰিশোধ বাতিল কৰক। কোনো কাৰণতে PIN নিদিব।',
      },
      UNKNOWN: {
        headline: 'অজ্ঞাত / নিশ্চিত কৰিব পৰা নগ’ল',
        guidance:
          'উপলব্ধ তথ্যত এই গ্ৰাহকৰ কোনো ৰেকৰ্ড পোৱা নগ’ল। পৰীক্ষা নকৰাকৈ সুৰক্ষিত বুলি নাভাবিব।',
        safetyReminder: 'নতুন গ্ৰাহকক পঠিয়াওঁতে UPI এপত বেংকৰ নাম ভালদৰে চাওক।',
        whatToDo: 'টকা পঠিওৱাৰ আগতে গ্ৰাহকক ব্যক্তিগতভাৱে নিশ্চিত কৰক।',
      },
    },
    reasons: {
      LEXICAL_IMPERSONATION_PATTERN: {
        title: 'বিৱৰণত অধিক বিপদৰ প্ৰতাৰণা শব্দ পোৱা গৈছে',
        detail: 'UPI ID, নাম বা টোকাত প্ৰতাৰণাৰ সৈতে জড়িত শব্দ ({terms}) আছে।',
      },
      LEXICAL_SUSPICIOUS_INDUCEMENT: {
        title: 'টোকা বা ID-ত ৰিফাণ্ড, পুৰস্কাৰ বা খৰধৰৰ উল্লেখ আছে',
        detail: 'মনত ৰাখিব: ৰিফাণ্ড বা পুৰস্কাৰ পাবলৈ QR স্কেন কৰি টকা পঠিয়াব নালাগে ({terms})।',
      },
      UNRECOGNIZED_PSP_HANDLE: {
        title: 'অস্বাভাৱিক বা অচিনাকি UPI হেণ্ডেল',
        detail: '"{handle}" সাধাৰণ ভাৰতীয় UPI বেংক তালিকাত নাই।',
      },
      HIGH_VALUE_TRANSFER: {
        title: 'বৃহৎ পৰিমাণৰ পৰিশোধ (₹{amount})',
        detail: 'ডাঙৰ পৰিমাণ পঠিওৱাৰ আগতে বিশ্বাসী ফোন কলত নিশ্চিত হওক।',
      },
      SYNTHETIC_DEMO_NORMAL_PROFILE: {
        title: 'নমুনা ডেম’ তালিকাত সাধাৰণ প্ৰ’ফাইল',
        detail: 'শূন্য প্ৰতাৰণা অভিযোগ থকা সাধাৰণ ডেম’ প্ৰ’ফাইলৰ সৈতে মিলিছে।',
      },
      SYNTHETIC_DEMO_SUSPICIOUS_REPORTS: {
        title: 'ডেম’ তালিকাত {count}টা নমুনা প্ৰতাৰণাৰ অভিযোগ',
        detail: 'এই ঠিকনাত ডেম’ তথ্যত {count}টা সন্দেহজনক অভিযোগ পঞ্জীয়ন হৈছে।',
      },
      SYNTHETIC_DEMO_HIGH_RISK_REPORTS: {
        title: 'ডেম’ তালিকাত {count}টা নমুনা প্ৰতাৰণাৰ অভিযোগ',
        detail: 'অধিক বিপদৰ প্ৰতাৰণাৰ সৈতে জড়িত {count}টা নমুনা অভিযোগ ইয়াত আছে।',
      },
      RECIPIENT_NOT_IN_DATASET: {
        title: 'ডেম’ তথ্যত গ্ৰাহক পোৱা নগ’ল',
        detail: 'এই UPI ID-ৰ কোনো তথ্য নাই। সতৰ্কবাণী নথকা মানেই সুৰক্ষিত নহয়।',
      },
    },
    indicators: {
      upi_syntax: {
        name: 'UPI গঠন আৰু বেংক হেণ্ডেল পৰীক্ষা',
        ok: 'বৈধ UPI গঠন আৰু পৰিচিত বেংক হেণ্ডেল।',
        uncommon: 'বৈধ গঠন, কিন্তু অপৰিচিত বেংক হেণ্ডেল।',
      },
      lexical_scam_rules: {
        name: 'নিয়ম-ভিত্তিক প্ৰতাৰণা শব্দ পৰীক্ষা',
        flagged: 'প্ৰতাৰণা বা প্ৰলোভনৰ শব্দ ধৰা পৰিছে।',
        clean: 'কোনো জনাজাত প্ৰতাৰণা শব্দ পোৱা নগ’ল।',
      },
      demo_registry: {
        name: 'নমুনা ডেম’ অভিযোগ পঞ্জী',
        unavailable: 'ডেম’ পঞ্জী সাময়িকভাৱে উপলব্ধ নহয়।',
        matched: 'ডেম’ তথ্য মিলিছে ({count}টা অভিযোগ)।',
        notListed: 'ডেম’ পঞ্জীত তালিকাভুক্ত নহয়।',
      },
      live_npci_name: {
        name: 'পোনপটীয়া বেংক-পৰীক্ষিত একাউণ্ট নাম',
        summary: 'ইয়াৰ বাবে চৰকাৰী PSP/NPCI সহযোগিতা প্ৰয়োজন। UPI এপত নাম চাওক।',
      },
      live_i4c_telemetry: {
        name: 'তাৎক্ষণিক চাইবাৰ অপৰাধ আৰু বেংক তথ্য',
        summary: 'এই ডেম’ কেৱল নমুনা তথ্য ব্যৱহাৰ কৰে; লাইভ বেংক তথ্যৰ সৈতে সংযুক্ত নহয়।',
      },
    },
    calibrationNotice: 'এই সংকেতবোৰ নমুনা ডেম’ নিয়মৰ ওপৰত আধাৰিত, লাইভ বেংক হাৰ নহয়।',
    demoCases: {
      'demo-normal-tiffin': {
        label: 'সাধাৰণ দোকান QR (ডেম’)',
        description: 'অন্নপূৰ্ণা টিফিন চেণ্টাৰ — ₹120 জলপান পৰিশোধ',
      },
      'demo-suspicious-refund': {
        label: 'সন্দেহজনক ৰিফাণ্ড QR (ডেম’)',
        description: 'কাষ্টমাৰ ৰিফাণ্ড ডেস্ক — ৰিফাণ্ডৰ নামত ₹1,999 বিচাৰে',
      },
      'demo-high-risk-kyc': {
        label: 'অধিক বিপদ KYC প্ৰতাৰণা QR (ডেম’)',
        description: 'জৰুৰী KYC আপডেট — ₹4,999 প্ৰতাৰণা জাল',
      },
      'demo-unknown-recipient': {
        label: 'অজ্ঞাত / নতুন গ্ৰাহক (ডেম’)',
        description: 'ডেম’ তালিকাত নথকা নতুন গ্ৰাহক',
      },
    },
  },
};

export const OR_LOCALE: FullLocalePack = {
  ui: {
    brandName: 'FINOMAL Shield',
    navHome: 'ମୁଖ୍ୟ ପୃଷ୍ଠା',
    navHistory: 'ଇତିହାସ',
    navSafety: 'ସୁରକ୍ଷା ଗାଇଡ୍',
    navSafetyShort: 'ସୁରକ୍ଷା',
    navSettings: 'ସେଟିଂସ୍',
    scanQrCta: 'UPI QR ସ୍କାନ୍ କରନ୍ତୁ',
    changeLanguageBtn: 'ଭାଷା',
    languagePickerTitle: 'ଆପଣଙ୍କ ଭାଷା ବାଛନ୍ତୁ',
    languageSearchPlaceholder: 'ଭାଷା ଖୋଜନ୍ତୁ (ଯଥା ଓଡ଼ିଆ, हिन्दी, தமிழ்)...',
    popularLanguagesLabel: 'ପ୍ରମୁଖ ଭାଷା',
    allLanguagesLabel: 'ଭାରତର ସମସ୍ତ ୨୨ଟି ସରକାରୀ ଭାଷା ଏବଂ ଇଂରାଜୀ',
    noLanguagesFound: 'କୌଣସି ଭାଷା ମିଳିଲା ନାହିଁ। ଦୟାକରି ଅନ୍ୟ ନାମ ଲେଖନ୍ତୁ।',
    heroTitle: 'ଟଙ୍କା ପଠାଇବା ପୂର୍ବରୁ UPI ପ୍ରାପକଙ୍କୁ ଯାଞ୍ଚ କରନ୍ତୁ',
    heroSubtitle:
      'ଦୋକାନ QR କୋଡ୍ ସ୍କାନ୍ କରନ୍ତୁ କିମ୍ବା UPI ID ଦିଅନ୍ତୁ। ସରଳ ଭାଷାରେ ବିପଦ ସଙ୍କେତ ବୁଝି ସୁରକ୍ଷିତ ନିଷ୍ପତ୍ତି ନିଅନ୍ତୁ।',
    privacyLine:
      'ସୁରକ୍ଷା ଗ୍ୟାରେଣ୍ଟି: FINOMAL Shield କେବେହେଲେ ଆପଣଙ୍କ UPI PIN, OTP, କାର୍ଡ CVV କିମ୍ବା ବ୍ୟାଙ୍କ ପାସୱାର୍ଡ ମାଗେ ନାହିଁ।',
    demoNoticeBanner:
      'ଡେମୋ ମୋଡ୍ ଚାଲୁ ଅଛି: ବର୍ତ୍ତମାନ ଯାଞ୍ଚରେ କେବଳ ନମୁନା ଡେଟା ବ୍ୟବହୃତ ହେଉଛି; ସିଧାସଳଖ ବ୍ୟାଙ୍କ କିମ୍ବା NPCI ଡେଟା ନୁହେଁ।',
    howItWorksTitle: 'ପେମେଣ୍ଟ ପୂର୍ବରୁ ୩ଟି ସହଜ ପଦକ୍ଷେପ',
    step1Short: '୧. QR ସ୍କାନ୍ / UPI ID',
    step2Short: '୨. ନାମ ଓ ଟଙ୍କା ଦେଖନ୍ତୁ',
    step3Short: '୩. ବିପଦ ଦେଖି ନିଷ୍ପତ୍ତି ନିଅନ୍ତୁ',
    manualCheckTitle: 'ସିଧାସଳଖ UPI ID ଯାଞ୍ଚ କରନ୍ତୁ',
    manualUpiLabel: 'ପ୍ରାପକଙ୍କ UPI ID',
    manualUpiPlaceholder: 'ଯଥା annapoorna.tiffin@okaxis',
    pasteUpiBtn: 'ପେଷ୍ଟ',
    pasteErrorMsg: 'କ୍ଲିପବୋର୍ଡ ପଢ଼ାଯାଇପାରିଲା ନାହିଁ। ଦୟାକରି ବକ୍ସରେ ସିଧାସଳଖ ଲେଖନ୍ତୁ।',
    manualAmountLabel: 'ପରିମାଣ (ଇଚ୍ଛାଧୀନ - INR)',
    manualAmountPlaceholder: 'ଯଥା 500',
    checkUpiBtn: 'UPI ID ଯାଞ୍ଚ କରନ୍ତୁ',
    quickDemoLabel: 'ନମୁନା ଉଦାହରଣ ଦେଖନ୍ତୁ:',
    recentHistoryTitle: 'ସାମ୍ପ୍ରତିକ ଯାଞ୍ଚ',
    viewAllHistory: 'ସମସ୍ତ ଇତିହାସ ଦେଖନ୍ତୁ',
    clearHistoryBtn: 'ଇତିହାସ ଲିଭାନ୍ତୁ',
    emptyHistoryTitle: 'ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ଯାଞ୍ଚ ନାହିଁ',
    emptyHistoryDesc:
      'ଉପରେ ଥିବା QR ସ୍କାନର୍ କିମ୍ବା UPI ID ଯାଞ୍ଚ ବ୍ୟବହାର କରନ୍ତୁ। ଆପଣଙ୍କ ତଥ୍ୟ ଗୋପନୀୟ ରହେ।',
    safetyHighlightsTitle: 'ଜରୁରୀ UPI ସୁରକ୍ଷା ଅଭ୍ୟାସ',
    scannerTitle: 'UPI QR କୋଡ୍ ସ୍କାନ୍ କିମ୍ବା ଅପଲୋଡ୍ କରନ୍ତୁ',
    scannerTabCamera: 'କ୍ୟାମେରା ସ୍କାନ୍',
    scannerTabUpload: 'ଫଟୋ ଅପଲୋଡ୍ / ଟେକ୍ସଟ୍',
    scannerTabDemo: 'ଡେମୋ QR କେସ୍',
    cameraUnavailableMsg:
      'କ୍ୟାମେରା ଉପଲବ୍ଧ ନାହିଁ କିମ୍ବା ଅନୁମତି ମିଳିନାହିଁ। QR ଫଟୋ ଅପଲୋଡ୍ କରନ୍ତୁ କିମ୍ବା ଡେମୋ QR ବ୍ୟବହାର କରନ୍ତୁ।',
    startCameraBtn: 'କ୍ୟାମେରା ଚାଲୁ କରନ୍ତୁ',
    stopCameraBtn: 'କ୍ୟାମେରା ବନ୍ଦ କରନ୍ତୁ',
    uploadQrPrompt: 'QR କୋଡ୍ ଫଟୋ ବାଛନ୍ତୁ (PNG କିମ୍ବା JPG)',
    uploadQrHint: 'ଆପଣଙ୍କ ଫୋନରେ ହିଁ QR ପଢ଼ାଯାଏ ଏବଂ କେବଳ ପ୍ରାପକଙ୍କ ବିବରଣୀ ଯାଞ୍ଚ ପାଇଁ ପଠାଯାଏ।',
    pasteRawQrLabel: 'କିମ୍ବା ପରୀକ୍ଷା ପାଇଁ UPI QR ଟେକ୍ସଟ୍ ପେଷ୍ଟ କରନ୍ତୁ',
    parseRawQrBtn: 'QR ବିବରଣୀ ବାହାର କରନ୍ତୁ',
    useDemoQrBtn: 'QR ଯାଞ୍ଚ କରନ୍ତୁ',
    downloadQrBtn: 'PNG ସେଭ୍ କରନ୍ତୁ',
    reviewTitle: 'ମିଳିଥିବା ପେମେଣ୍ଟ ବିବରଣୀ ନିଶ୍ଚିତ କରନ୍ତୁ',
    reviewSubtitle: 'ବିପଦ ଯାଞ୍ଚ ପୂର୍ବରୁ QR ରୁ ମିଳିଥିବା ପ୍ରାପକଙ୍କ ବିବରଣୀ ଦେଖନ୍ତୁ।',
    fieldUpiId: 'ପ୍ରାପକ UPI ID',
    fieldDisplayName: 'ପ୍ରାପକଙ୍କ ନାମ',
    fieldAmount: 'ପେମେଣ୍ଟ ପରିମାଣ',
    fieldNote: 'ଟିପ୍ପଣୀ',
    fieldMerchantCode: 'ବ୍ୟବସାୟୀ କୋଡ୍',
    notProvided: 'QR ରେ ନାହିଁ',
    analyzeRiskBtn: 'ପେମେଣ୍ଟ ବିପଦ ବିଶ୍ଳେଷଣ କରନ୍ତୁ',
    backBtn: 'ପଛକୁ',
    analyzingTitle: 'ବିପଦ ସଙ୍କେତ ବିଶ୍ଳେଷଣ ହେଉଛି…',
    analyzingDesc: 'UPI ଗଠନ, ଠକେଇ ଶବ୍ଦ ଏବଂ ଡେମୋ ରେକର୍ଡ ଯାଞ୍ଚ ହେଉଛି।',
    errorTitle: 'ଯାଞ୍ଚ ସମ୍ପୂର୍ଣ୍ଣ ହୋଇପାରିଲା ନାହିଁ',
    retryBtn: 'ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ',
    offlineBanner:
      'ଆପଣ ଅଫଲାଇନରେ ଅଛନ୍ତି କିମ୍ବା ସେବା ଉପଲବ୍ଧ ନାହିଁ। ଯାଞ୍ଚ ବିନା ତରବରିଆ ଭାବେ ଟଙ୍କା ପଠାନ୍ତୁ ନାହିଁ।',
    syntheticTag: 'ନମୁନା ଡେମୋ ଡେଟା — ସିଧାସଳଖ ବ୍ୟାଙ୍କ ତଥ୍ୟ ନୁହେଁ',
    reasonsHeading: 'FINOMAL ଏହି ସଙ୍କେତ କାହିଁକି ଦେଖାଇଲା',
    checkedHeading: 'ଯାଞ୍ଚ ହୋଇଥିବା ସଙ୍କେତ',
    unavailableHeading: 'ଏହି ମୋଡ୍‌ରେ ଉପଲବ୍ଧ ନାହିଁ',
    modelBaselineLabel: 'ବିଶ୍ଳେଷଣ ଆଧାର',
    decisionHeading: 'ପରବର୍ତ୍ତୀ ପଦକ୍ଷେପ ବାଛନ୍ତୁ',
    whatToDoLabel: 'ପରାମର୍ଶିତ ପଦକ୍ଷେପ',
    listenBtn: 'ଶୁଣନ୍ତୁ',
    stopListeningBtn: 'ଅଡିଓ ବନ୍ଦ କରନ୍ତୁ',
    cancelPaymentBtn: 'ପେମେଣ୍ଟ ବାତିଲ୍ କରନ୍ତୁ',
    continueToUpiBtn: 'UPI ଆପ୍‌କୁ ଯାଆନ୍ତୁ',
    cancelledSuccessMsg: 'ପେମେଣ୍ଟ ସୁରକ୍ଷିତ ଭାବେ ବାତିଲ୍ ହେଲା। କୌଣସି ଟଙ୍କା କଟିନାହିଁ।',
    handoffModalTitle: 'ଟଙ୍କା ଦେବା ପୂର୍ବରୁ UPI ଆପ୍‌ରେ ନାମ ଯାଞ୍ଚ କରନ୍ତୁ',
    handoffModalBody:
      'FINOMAL Shield ପ୍ରାପକଙ୍କ ବିବରଣୀ ସହ ଆପଣଙ୍କ UPI ଆପ୍ ଖୋଲିବ। ସମ୍ପୂର୍ଣ୍ଣ ନିୟନ୍ତ୍ରଣ ଆପଣଙ୍କ ହାତରେ।',
    handoffChecklist1:
      'Google Pay, PhonePe, Paytm କିମ୍ବା BHIM ରେ ଦେଖାଯାଉଥିବା ବ୍ୟାଙ୍କ ଖାତା ନାମ ନିଶ୍ଚୟ ପଢ଼ନ୍ତୁ।',
    handoffChecklist2:
      'ଆପଣ ଟଙ୍କା ପଠାଉଛନ୍ତି ବୋଲି ନିଶ୍ଚିତ ହୁଅନ୍ତୁ—ଟଙ୍କା ବା ରିଫଣ୍ଡ ପାଇବାକୁ କେବେହେଲେ PIN ଦିଅନ୍ତୁ ନାହିଁ।',
    handoffChecklist3:
      'FINOMAL କେବେହେଲେ ଆପଣଙ୍କ PIN ଦିଏ ନାହିଁ କିମ୍ବା ବ୍ୟାଙ୍କ ବାଲାନ୍ସ ପଢ଼େ ନାହିଁ।',
    confirmOpenUpiBtn: 'UPI ଲିଙ୍କ୍ ଖୋଲନ୍ତୁ',
    generatedIntentLabel: 'ମାନକ UPI ଲିଙ୍କ୍',
    handoffPreparedMsg:
      'UPI ଲିଙ୍କ୍ ପ୍ରସ୍ତୁତ ଅଛି। Android ଫୋନରେ UPI ଆପ୍ ଥିଲେ ତଳେ ଟ୍ୟାପ୍ କରି ଖୋଲିପାରିବେ।',
    copyIntentBtn: 'ଲିଙ୍କ୍ କପି କରନ୍ତୁ',
    copiedLabel: 'କପି ହେଲା',
    closeBtn: 'ବନ୍ଦ କରନ୍ତୁ',
    settingsTitle: 'ଭାଷା, ପଠନ ଏବଂ ଗୋପନୀୟତା',
    languageLabel: 'ଆପ୍ ଭାଷା (ସମସ୍ତ ଭାରତୀୟ ଭାଷା)',
    languageSubtitle: 'ଇଂରାଜୀ ଏବଂ ଭାରତର ସମସ୍ତ ୨୨ଟି ସରକାରୀ ଭାଷାରେ ଉପଲବ୍ଧ।',
    textSizeLabel: 'ଅକ୍ଷର ଆକାର',
    textSizeStandard: 'ସାଧାରଣ',
    textSizeLarge: 'ବଡ଼ (ସହଜ ପଠନ)',
    themeLabel: 'ସ୍କ୍ରିନ୍ ଥିମ୍',
    themeLight: 'ଲାଇଟ୍ (ଆଲୋକ)',
    themeDark: 'ଡାର୍କ (ଅନ୍ଧାର)',
    privacyControlsTitle: 'ଗୋପନୀୟତା ଓ ଡେଟା ନିୟନ୍ତ୍ରଣ',
    privacyPolicySummary:
      'FINOMAL Shield କେବଳ ସାମ୍ପ୍ରତିକ ସଂକ୍ଷିପ୍ତ ତଥ୍ୟ ରଖେ। UPI PIN, OTP ଓ ପାସୱାର୍ଡ କେବେହେଲେ ସଂରକ୍ଷିତ ହୁଏ ନାହିଁ।',
    storedChecksLabel: 'ସଂରକ୍ଷିତ ଯାଞ୍ଚ',
    filterAllLabel: 'ସମସ୍ତ',
    validationInvalidUpi: 'ଦୟାକରି ସଠିକ୍ UPI ID ଲେଖନ୍ତୁ (ଯଥା shopname@okaxis)।',
    validationInvalidAmount: '₹1 ରୁ ₹10,00,000 ମଧ୍ୟରେ ପରିମାଣ ଦିଅନ୍ତୁ କିମ୍ବା ଖାଲି ଛାଡ଼ନ୍ତୁ।',
    validationNoQrInImage: 'ଏହି ଫଟୋରେ QR କୋଡ୍ ମିଳିଲା ନାହିଁ। ସ୍ପଷ୍ଟ ଫଟୋ ବାଛନ୍ତୁ।',
    validationInvalidQr: 'ଏହା ଏକ ବୈଧ UPI ପେମେଣ୍ଟ QR କୋଡ୍ ନୁହେଁ।',
    decisionLabels: {
      pending: 'ସମୀକ୍ଷିତ',
      cancelled: 'ସୁରକ୍ଷିତ ବାତିଲ୍',
      continued_to_upi: 'UPI ଆପ୍‌କୁ ଗଲେ',
    },
    categoryShortLabels: {
      LOW_RISK_INDICATORS: 'କମ୍ ବିପଦ ସଙ୍କେତ',
      SUSPICIOUS: 'ସନ୍ଦେହଜନକ',
      HIGH_RISK: 'ଅଧିକ ବିପଦ',
      UNKNOWN: 'ଅଜଣା / ଯାଞ୍ଚ ହୋଇପାରିଲା ନାହିଁ',
    },
    safetyGuides: [
      {
        id: 'receive-money-myth',
        title: 'ଟଙ୍କା ପାଇବାକୁ କେବେହେଲେ UPI PIN ଦେବାକୁ ପଡ଼େ ନାହିଁ',
        summary: 'ଠକମାନେ ରିଫଣ୍ଡ ପଠାଇବା ବାହାନାରେ QR ସ୍କାନ୍ କରି PIN ଦେବାକୁ କୁହନ୍ତି।',
        rule: 'UPI PIN ଦେଲେ ସବୁବେଳେ ଆପଣଙ୍କ ଖାତାରୁ ଟଙ୍କା କଟିଥାଏ।',
      },
      {
        id: 'fake-kyc-support',
        title: 'ଜରୁରୀ KYC କିମ୍ବା କଷ୍ଟମର କେୟାର କଲ୍‌ରୁ ସାବଧାନ',
        summary: 'ବ୍ୟାଙ୍କ ଅଧିକାରୀ ସାଜି ଖାତା ବନ୍ଦ ହେବାର ଭୟ ଦେଖାନ୍ତି।',
        rule: 'ଯାଞ୍ଚ ନାଁରେ ଟଙ୍କା ପଠାନ୍ତୁ ନାହିଁ କି ସ୍କ୍ରିନ୍-ସେୟାର୍ ଆପ୍ ରଖନ୍ତୁ ନାହିଁ।',
      },
      {
        id: 'verify-name-in-app',
        title: 'ଟଙ୍କା ଦେବା ପୂର୍ବରୁ ବ୍ୟାଙ୍କ ନାମ ମିଳାନ୍ତୁ',
        summary: 'ଦୋକାନର QR ଷ୍ଟିକର ବଦଳାଯାଇଥାଇପାରେ କିମ୍ବା ନାମ ଭୁଲ୍ ଥାଇପାରେ।',
        rule: 'PIN ଦେବା ପୂର୍ବରୁ UPI ଆପ୍‌ରେ ଦେଖାଯାଉଥିବା ପ୍ରକୃତ ବ୍ୟାଙ୍କ ନାମ ପଢ଼ନ୍ତୁ।',
      },
    ],
    architectureTitle: 'FINOMAL Shield କାର୍ଯ୍ୟପ୍ରଣାଳୀ ଓ ଭବିଷ୍ୟତ UPI ସଂଯୋଗ',
    architectureDesc:
      'UI ଏବଂ ବିପଦ ଇଞ୍ଜିନ୍ ଅଲଗା ଥିବାରୁ ଅନୁମୋଦିତ ବ୍ୟାଙ୍କ ତଥ୍ୟ ସହଜରେ ଯୋଡ଼ାଯାଇପାରିବ।',
    roadmapSteps: [
      {
        title: '୧. ସ୍ୱତନ୍ତ୍ର ପୂର୍ବ-ପେମେଣ୍ଟ ସାଥୀ (ବର୍ତ୍ତମାନ)',
        detail: 'ଅନ୍ୟ ଆପ୍ ସ୍କ୍ରିନ୍ ନପଢ଼ି ସୁରକ୍ଷିତ QR ସ୍କାନ୍ ଓ UPI ଯାଞ୍ଚରେ କାମ କରେ।',
      },
      {
        title: '୨. ଅନୁମୋଦିତ ଠକେଇ ସୂଚନା ସଂଯୋଗ',
        detail: 'ଚୁକ୍ତି ପରେ I4C ଓ PSP API ସହ ଯୋଡ଼ିବାକୁ ପ୍ରସ୍ତୁତ।',
      },
      {
        title: '୩. ବ୍ୟାଙ୍କ ଓ UPI ଆପ୍ ଭିତରେ ସତର୍କତା',
        detail: 'ସିଧାସଳଖ ସତର୍କତା ପାଇଁ ଆନୁଷ୍ଠାନିକ NPCI ଓ ବ୍ୟାଙ୍କ ଅନୁମତି ଆବଶ୍ୟକ।',
      },
    ],
  },
  risk: {
    categories: {
      LOW_RISK_INDICATORS: {
        headline: 'କମ୍ ବିପଦ ସଙ୍କେତ (ନମୁନା ଡେମୋ)',
        guidance:
          'ଉପଲବ୍ଧ ଡେମୋ ଡେଟାରେ କୌଣସି ସତର୍କତା ମିଳିଲା ନାହିଁ। ତଥାପି PIN ଦେବା ପୂର୍ବରୁ UPI ଆପ୍‌ରେ ନାମ ଯାଞ୍ଚ କରନ୍ତୁ।',
        safetyReminder: 'ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ: କମ୍ ବିପଦ ସଙ୍କେତ ମାନେ ଖାତା ୧୦୦% ସୁରକ୍ଷିତ ବୋଲି ଗ୍ୟାରେଣ୍ଟି ନୁହେଁ।',
        whatToDo: 'UPI ଆପ୍‌କୁ ଯାଇପାରିବେ, କିନ୍ତୁ PIN ପୂର୍ବରୁ ବ୍ୟାଙ୍କ ନାମ ନିଶ୍ଚିତ କରନ୍ତୁ।',
      },
      SUSPICIOUS: {
        headline: 'ସନ୍ଦେହଜନକ ସଙ୍କେତ ମିଳିଛି',
        guidance:
          'ଏହି ପେମେଣ୍ଟ ପୂର୍ବରୁ ସତର୍କତା ଲକ୍ଷଣ ଦେଖାଯାଇଛି। ଟଙ୍କା ପଠାଇବା ପୂର୍ବରୁ ଜଣାଶୁଣା ଫୋନ୍ ନମ୍ବରରେ କଥା ହୋଇ ନିଶ୍ଚିତ ହୁଅନ୍ତୁ।',
        safetyReminder: 'ରିଫଣ୍ଡ କିମ୍ବା ପୁରସ୍କାର ପାଇବାକୁ କେବେହେଲେ ଟଙ୍କା ଦିଅନ୍ତୁ ନାହିଁ।',
        whatToDo: 'ଅଟକନ୍ତୁ ଏବଂ ସରକାରୀ ନମ୍ବରରେ କଲ୍ କରି ନିଶ୍ଚିତ ହେଲା ପରେ ପଠାନ୍ତୁ।',
      },
      HIGH_RISK: {
        headline: 'ଅଧିକ ବିପଦ ସତର୍କତା — ନଦେଖି ପେମେଣ୍ଟ କରନ୍ତୁ ନାହିଁ',
        guidance:
          'ଉପଲବ୍ଧ ଡେଟାରେ ଠକେଇର ଗମ୍ଭୀର ସଙ୍କେତ ମିଳିଛି। ଏହି ପେମେଣ୍ଟ ତୁରନ୍ତ ବାତିଲ୍ କରିବାକୁ ପରାମର୍ଶ ଦେଉଛୁ।',
        safetyReminder: 'କୌଣସି ବ୍ୟାଙ୍କ କିମ୍ବା ସରକାରୀ ଅଫିସ୍ KYC ପାଇଁ ଟଙ୍କା ମାଗେ ନାହିଁ।',
        whatToDo: 'ଏବେ ହିଁ ପେମେଣ୍ଟ ବାତିଲ୍ କରନ୍ତୁ। PIN ଦିଅନ୍ତୁ ନାହିଁ।',
      },
      UNKNOWN: {
        headline: 'ଅଜଣା / ଯାଞ୍ଚ ହୋଇପାରିଲା ନାହିଁ',
        guidance:
          'ଉପଲବ୍ଧ ଡେଟାସେଟ୍‌ରେ ପ୍ରାପକଙ୍କ ରେକର୍ଡ ମିଳିଲା ନାହିଁ। ଯାଞ୍ଚ ବିନା କାହାକୁ ସୁରକ୍ଷିତ ଭାବନ୍ତୁ ନାହିଁ।',
        safetyReminder: 'ନୂଆ ପ୍ରାପକଙ୍କୁ ପଠାଇବା ବେଳେ UPI ଆପ୍‌ରେ ବ୍ୟାଙ୍କ ନାମ ଭଲଭାବେ ଦେଖନ୍ତୁ।',
        whatToDo: 'ଟଙ୍କା ପଠାଇବା ପୂର୍ବରୁ ପ୍ରାପକଙ୍କୁ ବ୍ୟକ୍ତିଗତ ଭାବେ ନିଶ୍ଚିତ କରନ୍ତୁ।',
      },
    },
    reasons: {
      LEXICAL_IMPERSONATION_PATTERN: {
        title: 'ବିବରଣୀରେ ଅଧିକ ବିପଦର ଠକେଇ ଶବ୍ଦ ମିଳିଛି',
        detail: 'UPI ID, ନାମ କିମ୍ବା ଟିପ୍ପଣୀରେ ଠକେଇ ସହ ଜଡ଼ିତ ଶବ୍ଦ ({terms}) ଅଛି।',
      },
      LEXICAL_SUSPICIOUS_INDUCEMENT: {
        title: 'ଟିପ୍ପଣୀ ବା ID ରେ ରିଫଣ୍ଡ, ପୁରସ୍କାର ବା ତରବରିଆ କଥା ଅଛି',
        detail: 'ମନେରଖନ୍ତୁ: ରିଫଣ୍ଡ ବା ପୁରସ୍କାର ପାଇବାକୁ QR ସ୍କାନ୍ କରି ଟଙ୍କା ଦେବାକୁ ପଡ଼େ ନାହିଁ ({terms})।',
      },
      UNRECOGNIZED_PSP_HANDLE: {
        title: 'ଅସାଧାରଣ ବା ଅଚିହ୍ନା UPI ହ୍ୟାଣ୍ଡେଲ୍',
        detail: '"{handle}" ସାଧାରଣ ଭାରତୀୟ UPI ବ୍ୟାଙ୍କ ତାଲିକାରେ ନାହିଁ।',
      },
      HIGH_VALUE_TRANSFER: {
        title: 'ବଡ଼ ପେମେଣ୍ଟ ପରିମାଣ (₹{amount})',
        detail: 'ବଡ଼ ଟଙ୍କା ପଠାଇବା ପୂର୍ବରୁ ବିଶ୍ୱସ୍ତ ଫୋନ୍ କଲ୍‌ରେ ନିଶ୍ଚିତ ହୁଅନ୍ତୁ।',
      },
      SYNTHETIC_DEMO_NORMAL_PROFILE: {
        title: 'ନମୁନା ଡେମୋ ତାଲିକାରେ ସାଧାରଣ ପ୍ରୋଫାଇଲ୍',
        detail: 'ଶୂନ୍ୟ ଠକେଇ ଅଭିଯୋଗ ଥିବା ସାଧାରଣ ଡେମୋ ପ୍ରୋଫାଇଲ୍ ସହ ମେଳ ଖାଉଛି।',
      },
      SYNTHETIC_DEMO_SUSPICIOUS_REPORTS: {
        title: 'ଡେମୋ ତାଲିକାରେ {count}ଟି ନମୁନା ଠକେଇ ଅଭିଯୋଗ',
        detail: 'ଏହି ଠିକଣାରେ ଡେମୋ ଡେଟାରେ {count}ଟି ସନ୍ଦେହଜନକ ଅଭିଯୋଗ ଅଛି।',
      },
      SYNTHETIC_DEMO_HIGH_RISK_REPORTS: {
        title: 'ଡେମୋ ତାଲିକାରେ {count}ଟି ନମୁନା ଠକେଇ ଅଭିଯୋଗ',
        detail: 'ଅଧିକ ବିପଦ ଠକେଇ ସହ ଜଡ଼ିତ {count}ଟି ନମୁনা ଅଭିଯୋଗ ରହିଛି।',
      },
      RECIPIENT_NOT_IN_DATASET: {
        title: 'ଡେମୋ ଡେଟାରେ ପ୍ରାପକ ମିଳିଲେ ନାହିଁ',
        detail: 'ଏହି UPI ID ର କୌଣସି ରେକର୍ଡ ନାହିଁ। ସତର୍କତା ନଥିବା ମାନେ ସୁରକ୍ଷିତ ନୁହେଁ।',
      },
    },
    indicators: {
      upi_syntax: {
        name: 'UPI ଗଠନ ଓ ବ୍ୟାଙ୍କ ହ୍ୟାଣ୍ଡେଲ୍ ଯାଞ୍ଚ',
        ok: 'ବୈଧ UPI ଗଠନ ଏବଂ ଚିହ୍ନିତ ବ୍ୟାଙ୍କ ହ୍ୟାଣ୍ଡେଲ୍।',
        uncommon: 'ବୈଧ ଗଠନ, କିନ୍ତୁ ଅଚିହ୍ନା ବ୍ୟାଙ୍କ ହ୍ୟାଣ୍ଡେଲ୍।',
      },
      lexical_scam_rules: {
        name: 'ନିୟମ-ଆଧାରିତ ଠକେଇ ଶବ୍ଦ ଯାଞ୍ଚ',
        flagged: 'ଠକେଇ ବା ପ୍ରଲୋଭନ ଶବ୍ଦ ଚିହ୍ନଟ ହୋଇଛି।',
        clean: 'କୌଣସି ଜଣାଶୁଣା ଠକେଇ ଶବ୍ଦ ମିଳିଲା ନାହିଁ।',
      },
      demo_registry: {
        name: 'ନମୁନା ଡେମୋ ଅଭିଯୋଗ ତାଲିକା',
        unavailable: 'ଡେମୋ ତାଲିକା ସାମୟିକ ଭାବେ ଉପଲବ୍ଧ ନାହିଁ।',
        matched: 'ଡେମୋ ରେକର୍ଡ ମିଳିଲା ({count}ଟି ଅଭିଯୋଗ)।',
        notListed: 'ଡେମୋ ତାଲିକାରେ ନାହିଁ।',
      },
      live_npci_name: {
        name: 'ସିଧାସଳଖ ବ୍ୟାଙ୍କ-ଯାଞ୍ଚ ଖାତା ନାମ',
        summary: 'ଏଥିପାଇଁ ଅନୁମୋଦିତ PSP/NPCI ସହଯୋଗ ଦରକାର। UPI ଆପ୍‌ରେ ନାମ ଦେଖନ୍ତୁ।',
      },
      live_i4c_telemetry: {
        name: 'ସିଧାସଳଖ ସାଇବର ଅପରାଧ ଓ ବ୍ୟାଙ୍କ ଡେଟା',
        summary: 'ଏହି ଡେମୋ କେବଳ ନମୁনা ଡେଟା ବ୍ୟବହାର କରେ; ଲାଇଭ୍ ବ୍ୟାଙ୍କ ସହ ଯୋଡ଼ା ନୁହେଁ।',
      },
    },
    calibrationNotice: 'ଏହି ସଙ୍କେତ ନମୁନା ଡେମୋ ନିୟମ ଉପରେ ଆଧାରିତ, ଲାଇଭ୍ ବ୍ୟାଙ୍କ ହାର ନୁହେଁ।',
    demoCases: {
      'demo-normal-tiffin': {
        label: 'ସାଧାରଣ ଦୋକାନ QR (ଡେମୋ)',
        description: 'ଅନ୍ନପୂର୍ଣ୍ଣା ଟିଫିନ୍ ସେଣ୍ଟର — ₹120 ଜଳଖିଆ ପେମେଣ୍ଟ',
      },
      'demo-suspicious-refund': {
        label: 'ସନ୍ଦେହଜନକ ରିଫଣ୍ଡ QR (ଡେମୋ)',
        description: 'କଷ୍ଟମର ରିଫଣ୍ଡ ଡେସ୍କ — ରିଫଣ୍ଡ ପାଇଁ ₹1,999 ମାଗୁଛି',
      },
      'demo-high-risk-kyc': {
        label: 'ଅଧିକ ବିପଦ KYC ଠକେଇ QR (ଡେମୋ)',
        description: 'ଜରୁରୀ KYC ଅପଡେଟ୍ — ₹4,999 ଠକେଇ ଜାଲ',
      },
      'demo-unknown-recipient': {
        label: 'ଅଜଣା / ନୂଆ ପ୍ରାପକ (ଡେମୋ)',
        description: 'ଡେମୋ ତାଲିକାରେ ନଥିବା ନୂଆ ପ୍ରାପକ',
      },
    },
  },
};

export const GU_LOCALE: FullLocalePack = {
  ui: {
    brandName: 'FINOMAL Shield',
    navHome: 'હોમ',
    navHistory: 'ઇતિહાસ',
    navSafety: 'સુરક્ષા માર્ગદર્શિકા',
    navSafetyShort: 'સુરક્ષા',
    navSettings: 'સેટિંગ્સ',
    scanQrCta: 'UPI QR સ્કેન કરો',
    changeLanguageBtn: 'ભાષા',
    languagePickerTitle: 'તમારી ભાષા પસંદ કરો',
    languageSearchPlaceholder: 'ભાષા શોધો (દા.ત. ગુજરાતી, हिन्दी, தமிழ்)...',
    popularLanguagesLabel: 'મુખ્ય ભાષાઓ',
    allLanguagesLabel: 'ભારતની તમામ ૨૨ અધિકૃત ભાષાઓ અને અંગ્રેજી',
    noLanguagesFound: 'કોઈ બંધબેસતી ભાષા મળી નથી. કૃપા કરીને બીજું નામ લખો.',
    heroTitle: 'પૈસા મોકલતા પહેલાં કોઈપણ UPI મેળવનારને તપાસો',
    heroSubtitle:
      'દુકાનનો QR કોડ સ્કેન કરો અથવા UPI ID લખો. સરળ ભાષામાં જોખમના સંકેતો સમજીને સુરક્ષિત નિર્ણય લો.',
    privacyLine:
      'સુરક્ષા ખાતરી: FINOMAL Shield ક્યારેય તમારો UPI PIN, OTP, કાર્ડ CVV કે બેંક પાસવર્ડ માંગતું નથી.',
    demoNoticeBanner:
      'ડેમો મોડ ચાલુ: હાલની તપાસ ફક્ત નમૂના ડેમો ડેટાનો ઉપયોગ કરે છે; લાઇવ બેંક કે NPCI ડેટા નહીં.',
    howItWorksTitle: 'ચુકવણી પહેલાં ૩ સરળ પગલાં',
    step1Short: '૧. QR સ્કેન / UPI ID',
    step2Short: '૨. નામ અને રકમ જુઓ',
    step3Short: '૩. જોખમ જોઈ નિર્ણય લો',
    manualCheckTitle: 'UPI ID સીધું તપાસો',
    manualUpiLabel: 'મેળવનારનું UPI ID',
    manualUpiPlaceholder: 'દા.ત. annapoorna.tiffin@okaxis',
    pasteUpiBtn: 'પેસ્ટ',
    pasteErrorMsg: 'ક્લિપબોર્ડ વાંચી શકાયું નહીં. કૃપા કરીને બોક્સમાં સીધું લખો.',
    manualAmountLabel: 'રકમ (વૈકલ્પિક - INR)',
    manualAmountPlaceholder: 'દા.ત. 500',
    checkUpiBtn: 'UPI ID તપાસો',
    quickDemoLabel: 'નમૂના ઉદાહરણો અજમાવો:',
    recentHistoryTitle: 'તાજેતરની તપાસ',
    viewAllHistory: 'બધો ઇતિહાસ જુઓ',
    clearHistoryBtn: 'ઇતિહાસ ભૂંસો',
    emptyHistoryTitle: 'હજુ સુધી કોઈ તપાસ નથી',
    emptyHistoryDesc:
      'ઉપરનો QR સ્કેનર અથવા UPI ID તપાસ વાપરો. તમારો ઇતિહાસ ખાનગી રહે છે.',
    safetyHighlightsTitle: 'મહત્વપૂર્ણ UPI સુરક્ષા ટેવો',
    scannerTitle: 'UPI QR કોડ સ્કેન અથવા અપલોડ કરો',
    scannerTabCamera: 'કેમેરા સ્કેન',
    scannerTabUpload: 'ફોટો અપલોડ / લખાણ',
    scannerTabDemo: 'ડેમો QR કેસ',
    cameraUnavailableMsg:
      'કેમેરા ઉપલબ્ધ નથી અથવા પરવાનગી મળી નથી. QR ફોટો અપલોડ કરો અથવા ડેમો QR વાપરો.',
    startCameraBtn: 'કેમેરા શરૂ કરો',
    stopCameraBtn: 'કેમેરા બંધ કરો',
    uploadQrPrompt: 'QR કોડનો ફોટો પસંદ કરો (PNG કે JPG)',
    uploadQrHint: 'તમારા ફોન પર જ QR વંચાય છે અને માત્ર મેળવનારની વિગત તપાસ માટે મોકલાય છે.',
    pasteRawQrLabel: 'અથવા ચકાસણી માટે UPI QR લખાણ પેસ્ટ કરો',
    parseRawQrBtn: 'QR વિગતો મેળવો',
    useDemoQrBtn: 'QR તપાસો',
    downloadQrBtn: 'PNG સાચવો',
    reviewTitle: 'મેળવેલી ચુકવણીની વિગતો તપાસો',
    reviewSubtitle: 'જોખમ તપાસ પહેલાં QR માંથી મળેલી વિગતો ચકાસો.',
    fieldUpiId: 'મેળવનારનું UPI ID',
    fieldDisplayName: 'મેળવનારનું નામ',
    fieldAmount: 'ચુકવણી રકમ',
    fieldNote: 'નોંધ',
    fieldMerchantCode: 'વેપારી કોડ',
    notProvided: 'QR માં નથી',
    analyzeRiskBtn: 'ચુકવણીનું જોખમ તપાસો',
    backBtn: 'પાછા',
    analyzingTitle: 'જોખમના સંકેતો તપાસાઈ રહ્યા છે…',
    analyzingDesc: 'UPI માળખું, છેતરપિંડીના શબ્દો અને ડેમો નોંધો તપાસાઈ રહી છે.',
    errorTitle: 'તપાસ પૂર્ણ થઈ શકી નહીં',
    retryBtn: 'ફરી પ્રયાસ કરો',
    offlineBanner:
      'તમે ઓફલાઇન છો અથવા સેવા ઉપલબ્ધ નથી. ખાતરી કર્યા વિના ઉતાવળમાં પૈસા ન મોકલો.',
    syntheticTag: 'નમૂના ડેમો ડેટા — લાઇવ બેંકિંગ માહિતી નથી',
    reasonsHeading: 'FINOMAL એ આ સંકેતો કેમ બતાવ્યા',
    checkedHeading: 'તપાસેલા સંકેતો',
    unavailableHeading: 'આ મોડમાં ઉપલબ્ધ નથી',
    modelBaselineLabel: 'તપાસ આધાર',
    decisionHeading: 'તમારું આગળનું પગલું પસંદ કરો',
    whatToDoLabel: 'સૂચવેલું પગલું',
    listenBtn: 'સાંભળો',
    stopListeningBtn: 'ઓડિયો બંધ કરો',
    cancelPaymentBtn: 'ચુકવણી રદ કરો',
    continueToUpiBtn: 'UPI એપ પર જાઓ',
    cancelledSuccessMsg: 'ચુકવણી સુરક્ષિત રીતે રદ થઈ. કોઈ પૈસા કપાયા નથી.',
    handoffModalTitle: 'ચુકવણી પહેલાં UPI એપમાં નામ તપાસો',
    handoffModalBody:
      'FINOMAL Shield મેળવનારની વિગતો સાથે તમારી UPI એપ ખોલશે. સંપૂર્ણ નિયંત્રણ તમારી પાસે છે.',
    handoffChecklist1:
      'Google Pay, PhonePe, Paytm કે BHIM માં દેખાતું ચકાસેલું બેંક ખાતાનું નામ વાંચો.',
    handoffChecklist2:
      'તમે પૈસા મોકલી રહ્યા છો તેની ખાતરી કરો—પૈસા કે રિફંડ મેળવવા ક્યારેય PIN ન નાખો.',
    handoffChecklist3:
      'FINOMAL ક્યારેય તમારો PIN નાખતું નથી કે બેંક બેલેન્સ જોતું નથી.',
    confirmOpenUpiBtn: 'UPI લિંક ખોલો',
    generatedIntentLabel: 'માનક UPI લિંક',
    handoffPreparedMsg:
      'UPI લિંક તૈયાર છે. Android ફોન પર UPI એપ હોય તો નીચે ટેપ કરીને ખોલી શકાશે.',
    copyIntentBtn: 'લિંક કોપી કરો',
    copiedLabel: 'કોપી થઈ',
    closeBtn: 'બંધ કરો',
    settingsTitle: 'ભાષા, વાંચન અને ગોપનીયતા',
    languageLabel: 'એપની ભાષા (તમામ ભારતીય ભાષાઓ)',
    languageSubtitle: 'અંગ્રેજી અને ભારતની તમામ ૨૨ અધિકૃત ભાષાઓમાં ઉપલબ્ધ.',
    textSizeLabel: 'અક્ષરનું કદ',
    textSizeStandard: 'સામાન્ય',
    textSizeLarge: 'મોટું (સરળ વાંચન)',
    themeLabel: 'સ્ક્રીન થીમ',
    themeLight: 'લાઇટ (પ્રકાશ)',
    themeDark: 'ડાર્ક (ઘેરો)',
    privacyControlsTitle: 'ગોપનીયતા અને ડેટા નિયંત્રણ',
    privacyPolicySummary:
      'FINOMAL Shield માત્ર તાજેતરનો ટૂંકો સારાંશ સાચવે છે. UPI PIN, OTP અને પાસવર્ડ ક્યારેય સંગ્રહિત થતા નથી.',
    storedChecksLabel: 'સાચવેલી તપાસ',
    filterAllLabel: 'બધું',
    validationInvalidUpi: 'કૃપા કરીને માન્ય UPI ID લખો (દા.ત. shopname@okaxis).',
    validationInvalidAmount: '₹1 થી ₹10,00,000 વચ્ચે રકમ લખો અથવા ખાલી છોડો.',
    validationNoQrInImage: 'આ ફોટોમાં QR કોડ મળ્યો નથી. સ્પષ્ટ ફોટો પસંદ કરો.',
    validationInvalidQr: 'આ માન્ય UPI ચુકવણી QR કોડ નથી.',
    decisionLabels: {
      pending: 'સમીક્ષિત',
      cancelled: 'સુરક્ષિત રદ',
      continued_to_upi: 'UPI એપ પર ગયા',
    },
    categoryShortLabels: {
      LOW_RISK_INDICATORS: 'ઓછું જોખમ સંકેત',
      SUSPICIOUS: 'શંકાસ્પદ',
      HIGH_RISK: 'ઉચ્ચ જોખમ',
      UNKNOWN: 'અજાણ્યું / ચકાસી શકાયું નહીં',
    },
    safetyGuides: [
      {
        id: 'receive-money-myth',
        title: 'પૈસા મેળવવા ક્યારેય UPI PIN નાખવો પડતો નથી',
        summary: 'છેતરનારા રિફંડ આપવાના બહાને QR સ્કેન કરી PIN નાખવા કહે છે.',
        rule: 'UPI PIN નાખવાથી હંમેશા તમારા ખાતામાંથી પૈસા બહાર જાય છે.',
      },
      {
        id: 'fake-kyc-support',
        title: 'તાત્કાલિક KYC કે કસ્ટમર-કેર કોલ્સથી સાવધાન રહો',
        summary: 'બેંક કે સિમ અધિકારી બની ખાતું બંધ થવાની ધમકી આપે છે.',
        rule: 'ચકાસણી માટે પૈસા ન મોકલો અને સ્ક્રીન-શેર એપ ઇન્સ્ટોલ ન કરો.',
      },
      {
        id: 'verify-name-in-app',
        title: 'ચુકવણી પહેલાં બેંકમાં નોંધાયેલું નામ મેળવો',
        summary: 'દુકાનના QR સ્ટીકર બદલાયેલા હોઈ શકે કે નામ ભ્રામક હોઈ શકે.',
        rule: 'PIN નાખતા પહેલાં UPI એપમાં દેખાતું અસલી બેંક નામ વાંચો.',
      },
    ],
    architectureTitle: 'FINOMAL Shield કાર્યપદ્ધતિ અને ભવિષ્યનું UPI જોડાણ',
    architectureDesc:
      'UI અને જોખમ એન્જિન અલગ હોવાથી અધિકૃત બેંક ડેટા સરળતાથી જોડી શકાય છે.',
    roadmapSteps: [
      {
        title: '૧. સ્વતંત્ર પૂર્વ-ચુકવણી સાથી (હાલ)',
        detail: 'અન્ય એપની સ્ક્રીન વાંચ્યા વિના સુરક્ષિત QR સ્કેન અને UPI તપાસથી ચાલે છે.',
      },
      {
        title: '૨. અધિકૃત છેતરપિંડી માહિતી જોડાણ',
        detail: 'મંજૂરી પછી I4C અને PSP API સાથે જોડાવા તૈયાર.',
      },
      {
        title: '૩. બેંક અને UPI એપમાં સીધી ચેતવણી',
        detail: 'સીધી ચેતવણી માટે સત્તાવાર NPCI અને બેંક મંજૂરી જરૂરી હોય છે.',
      },
    ],
  },
  risk: {
    categories: {
      LOW_RISK_INDICATORS: {
        headline: 'ઓછું જોખમ સંકેત (નમૂના ડેમો)',
        guidance:
          'ઉપલબ્ધ ડેમો ડેટામાં કોઈ ચેતવણી મળી નથી. છતાં PIN નાખતા પહેલાં UPI એપમાં નામ તપાસો.',
        safetyReminder: 'મહત્વનું: ઓછા જોખમનો અર્થ ખાતું ૧૦૦% સુરક્ષિત છે તેવી ખાતરી નથી.',
        whatToDo: 'તમે UPI એપ પર જઈ શકો છો, પરંતુ PIN પહેલાં બેંકનું નામ જુઓ.',
      },
      SUSPICIOUS: {
        headline: 'શંકાસ્પદ સંકેતો મળ્યા છે',
        guidance:
          'આ ચુકવણી પહેલાં ચેતવણીના ચિહ્નો દેખાયા છે. પૈસા મોકલતા પહેલાં પરિચિત ફોન નંબર પર ફોન કરી ખાતરી કરો.',
        safetyReminder: 'રિફંડ કે ઇનામ મેળવવા ક્યારેય પૈસા ન મોકલો.',
        whatToDo: 'થોભો અને સત્તાવાર નંબર પર વાત કરી ખાતરી કર્યા પછી જ મોકલો.',
      },
      HIGH_RISK: {
        headline: 'ઉચ્ચ જોખમ ચેતવણી — વિચાર્યા વિના ચુકવણી ન કરો',
        guidance:
          'ઉપલબ્ધ ડેટામાં છેતરપિંડીના મજબૂત સંકેતો મળ્યા છે. આ ચુકવણી તાત્કાલિક રદ કરવાની સલાહ છે.',
        safetyReminder: 'કોઈ બેંક કે સરકારી કચેરી KYC માટે પૈસા માંગતી નથી.',
        whatToDo: 'અત્યારે જ ચુકવણી રદ કરો. PIN બિલકુલ ન નાખો.',
      },
      UNKNOWN: {
        headline: 'અજાણ્યું / ચકાસી શકાયું નહીં',
        guidance:
          'ઉપલબ્ધ ડેટાસેટમાં આ મેળવનારનો રેકોર્ડ મળ્યો નથી. ચકાસણી વિના કોઈને સુરક્ષિત ન માનો.',
        safetyReminder: 'નવા મેળવનારને મોકલતી વખતે UPI એપમાં બેંકનું નામ ધ્યાનથી જુઓ.',
        whatToDo: 'પૈસા મોકલતા પહેલાં મેળવનારની ઓળખ જાતે ખાતરી કરો.',
      },
    },
    reasons: {
      LEXICAL_IMPERSONATION_PATTERN: {
        title: 'વિગતોમાં ઉચ્ચ જોખમના છેતરપિંડી શબ્દો મળ્યા',
        detail: 'UPI ID, નામ કે નોંધમાં છેતરપિંડી સાથે જોડાયેલા શબ્દો ({terms}) છે.',
      },
      LEXICAL_SUSPICIOUS_INDUCEMENT: {
        title: 'નોંધ કે ID માં રિફંડ, ઇનામ કે ઉતાવળનો ઉલ્લેખ છે',
        detail: 'યાદ રાખો: રિફંડ કે ઇનામ મેળવવા QR સ્કેન કરી પૈસા મોકલવા પડતા નથી ({terms}).',
      },
      UNRECOGNIZED_PSP_HANDLE: {
        title: 'અસામાન્ય કે અજાણ્યું UPI હેન્ડલ',
        detail: '"{handle}" સામાન્ય ભારતીય UPI બેંક યાદીમાં નથી.',
      },
      HIGH_VALUE_TRANSFER: {
        title: 'મોટી ચુકવણી રકમ (₹{amount})',
        detail: 'મોટી રકમ મોકલતા પહેલાં વિશ્વસનીય ફોન પર ખાતરી કરો.',
      },
      SYNTHETIC_DEMO_NORMAL_PROFILE: {
        title: 'નમૂના ડેમો યાદીમાં સામાન્ય પ્રોફાઇલ',
        detail: 'શૂન્ય છેતરપિંડી ફરિયાદ સાથે સામાન્ય ડેમો પ્રોફાઇલને મળતું આવે છે.',
      },
      SYNTHETIC_DEMO_SUSPICIOUS_REPORTS: {
        title: 'ડેમો યાદીમાં {count} નમૂના છેતરપિંડી ફરિયાદો',
        detail: 'આ સરનામા સામે ડેમો ડેટામાં {count} શંકાસ્પદ ફરિયાદો નોંધાયેલી છે.',
      },
      SYNTHETIC_DEMO_HIGH_RISK_REPORTS: {
        title: 'ડેમો યાદીમાં {count} નમૂના છેતરપિંડી ફરિયાદો',
        detail: 'ઉચ્ચ જોખમ છેતરપિંડી સાથે જોડાયેલી {count} નમૂના ફરિયાદો અહીં છે.',
      },
      RECIPIENT_NOT_IN_DATASET: {
        title: 'ડેમો ડેટાસેટમાં મેળવનાર મળ્યું નહીં',
        detail: 'આ UPI ID નો કોઈ રેકોર્ડ નથી. ચેતવણી ન હોવાનો અર્થ સુરક્ષિત હોવો નથી.',
      },
    },
    indicators: {
      upi_syntax: {
        name: 'UPI માળખું અને બેંક હેન્ડલ તપાસ',
        ok: 'માન્ય UPI માળખું અને ઓળખાયેલ બેંક હેન્ડલ.',
        uncommon: 'માન્ય માળખું, પરંતુ અજાણ્યું બેંક હેન્ડલ.',
      },
      lexical_scam_rules: {
        name: 'નિયમ-આધારિત છેતરપિંડી શબ્દ તપાસ',
        flagged: 'છેતરપિંડી કે લાલચના શબ્દો મળ્યા.',
        clean: 'કોઈ જાણીતો છેતરપિંડી શબ્દ મળ્યો નહીં.',
      },
      demo_registry: {
        name: 'નમૂના ડેમો ફરિયાદ નોંધણી',
        unavailable: 'ડેમો નોંધણી હાલ ઉપલબ્ધ નથી.',
        matched: 'ડેમો રેકોર્ડ મળ્યો ({count} ફરિયાદો).',
        notListed: 'ડેમો નોંધણીમાં નથી.',
      },
      live_npci_name: {
        name: 'લાઇવ બેંક-ચકાસેલ ખાતાધારકનું નામ',
        summary: 'આ માટે સત્તાવાર PSP/NPCI ભાગીદારી જરૂરી છે. UPI એપમાં નામ જુઓ.',
      },
      live_i4c_telemetry: {
        name: 'લાઇવ રાષ્ટ્રીય સાયબર ક્રાઇમ અને બેંક ડેટા',
        summary: 'આ ડેમો માત્ર નમૂના ડેટા વાપરે છે; લાઇવ બેંક ડેટાબેઝ સાથે જોડાયેલ નથી.',
      },
    },
    calibrationNotice: 'આ સંકેતો નમૂના ડેમો નિયમો પર આધારિત છે, લાઇવ બેંક દર પર નહીં.',
    demoCases: {
      'demo-normal-tiffin': {
        label: 'સામાન્ય દુકાન QR (ડેમો)',
        description: 'અન્નપૂર્ણા ટિફિન સેન્ટર — ₹120 નાસ્તાની ચુકવણી',
      },
      'demo-suspicious-refund': {
        label: 'શંકાસ્પદ રિફંડ QR (ડેમો)',
        description: 'કસ્ટમર રિફંડ ડેસ્ક — રિફંડ માટે ₹1,999 માંગે છે',
      },
      'demo-high-risk-kyc': {
        label: 'ઉચ્ચ જોખમ KYC છેતરપિંડી QR (ડેમો)',
        description: 'તાત્કાલિક KYC અપડેટ — ₹4,999 છેતરપિંડી જાળ',
      },
      'demo-unknown-recipient': {
        label: 'અજાણ્યું / નવું મેળવનાર (ડેમો)',
        description: 'ડેમો નોંધણીમાં ન હોય તેવું નવું મેળવનાર',
      },
    },
  },
};

export const PA_LOCALE: FullLocalePack = {
  ui: {
    brandName: 'FINOMAL Shield',
    navHome: 'ਮੁੱਖ ਸਫ਼ਾ',
    navHistory: 'ਇਤਿਹਾਸ',
    navSafety: 'ਸੁਰੱਖਿਆ ਗਾਈਡ',
    navSafetyShort: 'ਸੁਰੱਖਿਆ',
    navSettings: 'ਸੈਟਿੰਗਾਂ',
    scanQrCta: 'UPI QR ਸਕੈਨ ਕਰੋ',
    changeLanguageBtn: 'ਭਾਸ਼ਾ',
    languagePickerTitle: 'ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣੋ',
    languageSearchPlaceholder: 'ਭਾਸ਼ਾ ਖੋਜੋ (ਜਿਵੇਂ ਪੰਜਾਬੀ, हिन्दी, தமிழ்)...',
    popularLanguagesLabel: 'ਮੁੱਖ ਭਾਸ਼ਾਵਾਂ',
    allLanguagesLabel: 'ਭਾਰਤ ਦੀਆਂ ਸਾਰੀਆਂ 22 ਸਰਕਾਰੀ ਭਾਸ਼ਾਵਾਂ ਅਤੇ ਅੰਗਰੇਜ਼ੀ',
    noLanguagesFound: 'ਕੋਈ ਮੇਲ ਖਾਂਦੀ ਭਾਸ਼ਾ ਨਹੀਂ ਮਿਲੀ। ਕਿਰਪਾ ਕਰਕੇ ਹੋਰ ਨਾਮ ਲਿਖੋ।',
    heroTitle: 'ਪੈਸੇ ਭੇਜਣ ਤੋਂ ਪਹਿਲਾਂ ਕਿਸੇ ਵੀ UPI ਪ੍ਰਾਪਤਕਰਤਾ ਦੀ ਜਾਂਚ ਕਰੋ',
    heroSubtitle:
      'ਦੁਕਾਨ ਦਾ QR ਕੋਡ ਸਕੈਨ ਕਰੋ ਜਾਂ UPI ID ਦਰਜ ਕਰੋ। ਸੌਖੀ ਭਾਸ਼ਾ ਵਿੱਚ ਖ਼ਤਰੇ ਦੇ ਸੰਕੇਤ ਸਮਝੋ ਅਤੇ ਸੁਰੱਖਿਅਤ ਫੈਸਲਾ ਲਓ।',
    privacyLine:
      'ਸੁਰੱਖਿਆ ਗਾਰੰਟੀ: FINOMAL Shield ਕਦੇ ਵੀ ਤੁਹਾਡਾ UPI PIN, OTP, ਕਾਰਡ CVV ਜਾਂ ਬੈਂਕ ਪਾਸਵਰਡ ਨਹੀਂ ਮੰਗਦਾ।',
    demoNoticeBanner:
      'ਡੈਮੋ ਮੋਡ ਚਾਲੂ: ਮੌਜੂਦਾ ਜਾਂਚ ਸਿਰਫ਼ ਨਮੂਨਾ ਡੈਮੋ ਡੇਟਾ ਵਰਤਦੀ ਹੈ; ਲਾਈਵ ਬੈਂਕ ਜਾਂ NPCI ਡੇਟਾ ਨਹੀਂ।',
    howItWorksTitle: 'ਭੁਗਤਾਨ ਤੋਂ ਪਹਿਲਾਂ 3 ਆਸਾਨ ਕਦਮ',
    step1Short: '1. QR ਸਕੈਨ / UPI ID',
    step2Short: '2. ਨਾਮ ਅਤੇ ਰਕਮ ਦੇਖੋ',
    step3Short: '3. ਖ਼ਤਰਾ ਦੇਖ ਕੇ ਫੈਸਲਾ ਲਓ',
    manualCheckTitle: 'UPI ID ਸਿੱਧਾ ਜਾਂਚੋ',
    manualUpiLabel: 'ਪ੍ਰਾਪਤਕਰਤਾ ਦੀ UPI ID',
    manualUpiPlaceholder: 'ਜਿਵੇਂ annapoorna.tiffin@okaxis',
    pasteUpiBtn: 'ਪੇਸਟ',
    pasteErrorMsg: 'ਕਲਿੱਪਬੋਰਡ ਪੜ੍ਹਿਆ ਨਹੀਂ ਜਾ ਸਕਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਬਾਕਸ ਵਿੱਚ ਸਿੱਧਾ ਲਿਖੋ।',
    manualAmountLabel: 'ਰਕਮ (ਵਿਕਲਪਿਕ - INR)',
    manualAmountPlaceholder: 'ਜਿਵੇਂ 500',
    checkUpiBtn: 'UPI ID ਦੀ ਜਾਂਚ ਕਰੋ',
    quickDemoLabel: 'ਨਮੂਨਾ ਉਦਾਹਰਨਾਂ ਅਜ਼ਮਾਓ:',
    recentHistoryTitle: 'ਤਾਜ਼ਾ ਜਾਂਚਾਂ',
    viewAllHistory: 'ਸਾਰਾ ਇਤਿਹਾਸ ਦੇਖੋ',
    clearHistoryBtn: 'ਇਤਿਹਾਸ ਮਿਟਾਓ',
    emptyHistoryTitle: 'ਅਜੇ ਤੱਕ ਕੋਈ ਜਾਂਚ ਨਹੀਂ',
    emptyHistoryDesc:
      'ਉੱਪਰ QR ਸਕੈਨਰ ਜਾਂ UPI ID ਜਾਂਚ ਵਰਤੋ। ਤੁਹਾਡਾ ਇਤਿਹਾਸ ਨਿੱਜੀ ਰਹਿੰਦਾ ਹੈ।',
    safetyHighlightsTitle: 'ਜ਼ਰੂਰੀ UPI ਸੁਰੱਖਿਆ ਆਦਤਾਂ',
    scannerTitle: 'UPI QR ਕੋਡ ਸਕੈਨ ਜਾਂ ਅਪਲੋਡ ਕਰੋ',
    scannerTabCamera: 'ਕੈਮਰਾ ਸਕੈਨ',
    scannerTabUpload: 'ਤਸਵੀਰ ਅਪਲੋਡ / ਟੈਕਸਟ',
    scannerTabDemo: 'ਡੈਮੋ QR ਕੇਸ',
    cameraUnavailableMsg:
      'ਕੈਮਰਾ ਉਪਲਬਧ ਨਹੀਂ ਹੈ ਜਾਂ ਇਜਾਜ਼ਤ ਨਹੀਂ ਮਿਲੀ। QR ਫੋਟੋ ਅਪਲੋਡ ਕਰੋ ਜਾਂ ਡੈਮੋ QR ਵਰਤੋ।',
    startCameraBtn: 'ਕੈਮਰਾ ਸ਼ੁਰੂ ਕਰੋ',
    stopCameraBtn: 'ਕੈਮਰਾ ਬੰਦ ਕਰੋ',
    uploadQrPrompt: 'QR ਕੋਡ ਦੀ ਤਸਵੀਰ ਚੁਣੋ (PNG ਜਾਂ JPG)',
    uploadQrHint: 'ਤੁਹਾਡੇ ਫ਼ੋਨ ਤੇ ਹੀ QR ਪੜ੍ਹਿਆ ਜਾਂਦਾ ਹੈ ਅਤੇ ਸਿਰਫ਼ ਪ੍ਰਾਪਤਕਰਤਾ ਦੀ ਜਾਣਕਾਰੀ ਭੇਜੀ ਜਾਂਦੀ ਹੈ।',
    pasteRawQrLabel: 'ਜਾਂ ਜਾਂਚ ਲਈ UPI QR ਟੈਕਸਟ ਪੇਸਟ ਕਰੋ',
    parseRawQrBtn: 'QR ਵੇਰਵੇ ਕੱਢੋ',
    useDemoQrBtn: 'QR ਜਾਂਚੋ',
    downloadQrBtn: 'PNG ਸੰਭਾਲੋ',
    reviewTitle: 'ਪ੍ਰਾਪਤ ਭੁਗਤਾਨ ਵੇਰਵਿਆਂ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ',
    reviewSubtitle: 'ਖ਼ਤਰੇ ਦੀ ਜਾਂਚ ਤੋਂ ਪਹਿਲਾਂ QR ਤੋਂ ਮਿਲੇ ਵੇਰਵੇ ਧਿਆਨ ਨਾਲ ਦੇਖੋ।',
    fieldUpiId: 'ਪ੍ਰਾਪਤਕਰਤਾ UPI ID',
    fieldDisplayName: 'ਪ੍ਰਾਪਤਕਰਤਾ ਦਾ ਨਾਮ',
    fieldAmount: 'ਭੁਗਤਾਨ ਰਕਮ',
    fieldNote: 'ਟਿੱਪਣੀ',
    fieldMerchantCode: 'ਵਪਾਰੀ ਕੋਡ',
    notProvided: 'QR ਵਿੱਚ ਨਹੀਂ ਹੈ',
    analyzeRiskBtn: 'ਭੁਗਤਾਨ ਖ਼ਤਰੇ ਦੀ ਜਾਂਚ ਕਰੋ',
    backBtn: 'ਪਿੱਛੇ',
    analyzingTitle: 'ਖ਼ਤਰੇ ਦੇ ਸੰਕੇਤ ਜਾਂਚੇ ਜਾ ਰਹੇ ਹਨ…',
    analyzingDesc: 'UPI ਢਾਂਚਾ, ਧੋਖਾਧੜੀ ਦੇ ਸ਼ਬਦ ਅਤੇ ਡੈਮੋ ਰਿਕਾਰਡ ਜਾਂਚੇ ਜਾ ਰਹੇ ਹਨ।',
    errorTitle: 'ਜਾਂਚ ਪੂਰੀ ਨਹੀਂ ਹੋ ਸਕੀ',
    retryBtn: 'ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
    offlineBanner:
      'ਤੁਸੀਂ ਆਫ਼ਲਾਈਨ ਹੋ ਜਾਂ ਸੇਵਾ ਉਪਲਬਧ ਨਹੀਂ ਹੈ। ਪੁਸ਼ਟੀ ਤੋਂ ਬਿਨਾਂ ਜਲਦਬਾਜ਼ੀ ਵਿੱਚ ਪੈਸੇ ਨਾ ਭੇਜੋ।',
    syntheticTag: 'ਨਮੂਨਾ ਡੈਮੋ ਡੇਟਾ — ਲਾਈਵ ਬੈਂਕ ਜਾਣਕਾਰੀ ਨਹੀਂ',
    reasonsHeading: 'FINOMAL ਨੇ ਇਹ ਸੰਕੇਤ ਕਿਉਂ ਦਿਖਾਏ',
    checkedHeading: 'ਜਾਂਚੇ ਗਏ ਸੰਕੇਤ',
    unavailableHeading: 'ਇਸ ਮੋਡ ਵਿੱਚ ਉਪਲਬਧ ਨਹੀਂ',
    modelBaselineLabel: 'ਜਾਂਚ ਆਧਾਰ',
    decisionHeading: 'ਅਗਲਾ ਕਦਮ ਚੁਣੋ',
    whatToDoLabel: 'ਸੁਝਾਇਆ ਗਿਆ ਕਦਮ',
    listenBtn: 'ਸੁਣੋ',
    stopListeningBtn: 'ਆਡੀਓ ਰੋਕੋ',
    cancelPaymentBtn: 'ਭੁਗਤਾਨ ਰੱਦ ਕਰੋ',
    continueToUpiBtn: 'UPI ਐਪ ਤੇ ਜਾਓ',
    cancelledSuccessMsg: 'ਭੁਗਤਾਨ ਸੁਰੱਖਿਅਤ ਤਰੀਕੇ ਨਾਲ ਰੱਦ ਕੀਤਾ ਗਿਆ। ਕੋਈ ਪੈਸਾ ਨਹੀਂ ਕੱਟਿਆ।',
    handoffModalTitle: 'ਭੁਗਤਾਨ ਤੋਂ ਪਹਿਲਾਂ ਆਪਣੇ UPI ਐਪ ਵਿੱਚ ਨਾਮ ਜਾਂਚੋ',
    handoffModalBody:
      'FINOMAL Shield ਪ੍ਰਾਪਤਕਰਤਾ ਦੇ ਵੇਰਵਿਆਂ ਸਮੇਤ ਤੁਹਾਡਾ UPI ਐਪ ਖੋਲ੍ਹੇਗਾ। ਪੂਰਾ ਕੰਟਰੋਲ ਤੁਹਾਡੇ ਕੋਲ ਹੈ।',
    handoffChecklist1:
      'Google Pay, PhonePe, Paytm ਜਾਂ BHIM ਵਿੱਚ ਦਿਖਣ ਵਾਲਾ ਬੈਂਕ ਖਾਤਾ ਨਾਮ ਜ਼ਰੂਰ ਦੇਖੋ।',
    handoffChecklist2:
      'ਪੱਕਾ ਕਰੋ ਕਿ ਤੁਸੀਂ ਪੈਸੇ ਭੇਜ ਰਹੇ ਹੋ—ਪੈਸੇ ਜਾਂ ਰਿਫੰਡ ਲੈਣ ਲਈ ਕਦੇ PIN ਨਾ ਪਾਓ।',
    handoffChecklist3:
      'FINOMAL ਕਦੇ ਵੀ ਤੁਹਾਡਾ PIN ਨਹੀਂ ਪਾਉਂਦਾ ਜਾਂ ਬੈਂਕ ਬੈਲੇਂਸ ਨਹੀਂ ਪੜ੍ਹਦਾ।',
    confirmOpenUpiBtn: 'UPI ਲਿੰਕ ਖੋਲ੍ਹੋ',
    generatedIntentLabel: 'ਮਿਆਰੀ UPI ਲਿੰਕ',
    handoffPreparedMsg:
      'UPI ਲਿੰਕ ਤਿਆਰ ਹੈ। Android ਫ਼ੋਨ ਤੇ UPI ਐਪ ਹੋਣ ਤੇ ਹੇਠਾਂ ਟੈਪ ਕਰਕੇ ਖੋਲ੍ਹਿਆ ਜਾ ਸਕਦਾ ਹੈ।',
    copyIntentBtn: 'ਲਿੰਕ ਕਾਪੀ ਕਰੋ',
    copiedLabel: 'ਕਾਪੀ ਹੋਇਆ',
    closeBtn: 'ਬੰਦ ਕਰੋ',
    settingsTitle: 'ਭਾਸ਼ਾ, ਪੜ੍ਹਾਈ ਅਤੇ ਨਿੱਜਤਾ',
    languageLabel: 'ਐਪ ਭਾਸ਼ਾ (ਸਾਰੀਆਂ ਭਾਰਤੀ ਭਾਸ਼ਾਵਾਂ)',
    languageSubtitle: 'ਅੰਗਰੇਜ਼ੀ ਅਤੇ ਭਾਰਤ ਦੀਆਂ ਸਾਰੀਆਂ 22 ਸਰਕਾਰੀ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਉਪਲਬਧ।',
    textSizeLabel: 'ਅੱਖਰਾਂ ਦਾ ਆਕਾਰ',
    textSizeStandard: 'ਆਮ',
    textSizeLarge: 'ਵੱਡਾ (ਸੌਖੀ ਪੜ੍ਹਾਈ)',
    themeLabel: 'ਸਕ੍ਰੀਨ ਥੀਮ',
    themeLight: 'ਲਾਈਟ (ਰੋਸ਼ਨੀ)',
    themeDark: 'ਡਾਰਕ (ਗੂੜ੍ਹਾ)',
    privacyControlsTitle: 'ਨਿੱਜਤਾ ਅਤੇ ਡੇਟਾ ਕੰਟਰੋਲ',
    privacyPolicySummary:
      'FINOMAL Shield ਸਿਰਫ਼ ਤਾਜ਼ਾ ਸੰਖੇਪ ਸੁਰੱਖਿਅਤ ਰੱਖਦਾ ਹੈ। UPI PIN, OTP ਅਤੇ ਪਾਸਵਰਡ ਕਦੇ ਵੀ ਸਟੋਰ ਨਹੀਂ ਕੀਤੇ ਜਾਂਦੇ।',
    storedChecksLabel: 'ਸੰਭਾਲੀਆਂ ਜਾਂਚਾਂ',
    filterAllLabel: 'ਸਾਰੇ',
    validationInvalidUpi: 'ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ UPI ID ਲਿਖੋ (ਜਿਵੇਂ shopname@okaxis)।',
    validationInvalidAmount: '₹1 ਤੋਂ ₹10,00,000 ਵਿਚਕਾਰ ਰਕਮ ਲਿਖੋ ਜਾਂ ਖਾਲੀ ਛੱਡੋ।',
    validationNoQrInImage: 'ਇਸ ਤਸਵੀਰ ਵਿੱਚ QR ਕੋਡ ਨਹੀਂ ਮਿਲਿਆ। ਸਾਫ਼ ਤਸਵੀਰ ਚੁਣੋ।',
    validationInvalidQr: 'ਇਹ ਸਹੀ UPI ਭੁਗਤਾਨ QR ਕੋਡ ਨਹੀਂ ਹੈ।',
    decisionLabels: {
      pending: 'ਜਾਂਚਿਆ',
      cancelled: 'ਸੁਰੱਖਿਅਤ ਰੱਦ',
      continued_to_upi: 'UPI ਐਪ ਤੇ ਗਏ',
    },
    categoryShortLabels: {
      LOW_RISK_INDICATORS: 'ਘੱਟ ਖ਼ਤਰੇ ਦੇ ਸੰਕੇਤ',
      SUSPICIOUS: 'ਸ਼ੱਕੀ',
      HIGH_RISK: 'ਉੱਚ ਖ਼ਤਰਾ',
      UNKNOWN: 'ਅਣਜਾਣ / ਪੁਸ਼ਟੀ ਨਹੀਂ ਹੋ ਸਕੀ',
    },
    safetyGuides: [
      {
        id: 'receive-money-myth',
        title: 'ਪੈਸੇ ਲੈਣ ਲਈ ਕਦੇ UPI PIN ਨਹੀਂ ਪਾਉਣਾ ਪੈਂਦਾ',
        summary: 'ਠੱਗ ਰਿਫੰਡ ਭੇਜਣ ਦਾ ਬਹਾਨਾ ਬਣਾ ਕੇ QR ਸਕੈਨ ਕਰਨ ਅਤੇ PIN ਪਾਉਣ ਲਈ ਕਹਿੰਦੇ ਹਨ।',
        rule: 'UPI PIN ਪਾਉਣ ਨਾਲ ਹਮੇਸ਼ਾ ਤੁਹਾਡੇ ਖਾਤੇ ਵਿੱਚੋਂ ਪੈਸੇ ਬਾਹਰ ਜਾਂਦੇ ਹਨ।',
      },
      {
        id: 'fake-kyc-support',
        title: 'ਤੁਰੰਤ KYC ਜਾਂ ਕਸਟਮਰ ਕੇਅਰ ਕਾਲਾਂ ਤੋਂ ਸਾਵਧਾਨ ਰਹੋ',
        summary: 'ਬੈਂਕ ਅਧਿਕਾਰੀ ਬਣ ਕੇ ਖਾਤਾ ਬੰਦ ਹੋਣ ਦਾ ਡਰ ਦਿਖਾਇਆ ਜਾਂਦਾ ਹੈ।',
        rule: 'ਪੁਸ਼ਟੀ ਲਈ ਪੈਸੇ ਨਾ ਭੇਜੋ ਅਤੇ ਸਕ੍ਰੀਨ-ਸ਼ੇਅਰ ਐਪ ਇੰਸਟਾਲ ਨਾ ਕਰੋ।',
      },
      {
        id: 'verify-name-in-app',
        title: 'ਭੁਗਤਾਨ ਤੋਂ ਪਹਿਲਾਂ ਬੈਂਕ ਵਿੱਚ ਦਰਜ ਨਾਮ ਮਿਲਾਓ',
        summary: 'ਦੁਕਾਨਾਂ ਤੇ QR ਸਟਿੱਕਰ ਬਦਲੇ ਹੋ ਸਕਦੇ ਹਨ ਜਾਂ ਨਾਮ ਭੁਲੇਖਾ ਪਾ ਸਕਦਾ ਹੈ।',
        rule: 'PIN ਪਾਉਣ ਤੋਂ ਪਹਿਲਾਂ UPI ਐਪ ਵਿੱਚ ਦਿਖਣ ਵਾਲਾ ਅਸਲੀ ਬੈਂਕ ਨਾਮ ਪੜ੍ਹੋ।',
      },
    ],
    architectureTitle: 'FINOMAL Shield ਕਾਰਜ ਪ੍ਰਣਾਲੀ ਅਤੇ ਭਵਿੱਖ ਦਾ UPI ਜੋੜ',
    architectureDesc:
      'UI ਅਤੇ ਖ਼ਤਰਾ ਇੰਜਣ ਵੱਖਰੇ ਹੋਣ ਕਾਰਨ ਅਧਿਕਾਰਤ ਬੈਂਕ ਡੇਟਾ ਆਸਾਨੀ ਨਾਲ ਜੋੜਿਆ ਜਾ ਸਕਦਾ ਹੈ।',
    roadmapSteps: [
      {
        title: '1. ਸੁਤੰਤਰ ਪੂਰਵ-ਭੁਗਤਾਨ ਸਾਥੀ (ਮੌਜੂਦਾ)',
        detail: 'ਹੋਰ ਐਪਾਂ ਦੀ ਸਕ੍ਰੀਨ ਪੜ੍ਹੇ ਬਿਨਾਂ ਸੁਰੱਖਿਅਤ QR ਸਕੈਨ ਅਤੇ UPI ਜਾਂਚ ਨਾਲ ਚੱਲਦਾ ਹੈ।',
      },
      {
        title: '2. ਅਧਿਕਾਰਤ ਧੋਖਾਧੜੀ ਜਾਣਕਾਰੀ ਜੋੜ',
        detail: 'ਮਨਜ਼ੂਰੀ ਤੋਂ ਬਾਅਦ I4C ਅਤੇ PSP API ਨਾਲ ਜੁੜਨ ਲਈ ਤਿਆਰ।',
      },
      {
        title: '3. ਬੈਂਕ ਅਤੇ UPI ਐਪ ਅੰਦਰ ਚੇਤਾਵਨੀਆਂ',
        detail: 'ਸਿੱਧੀ ਚੇਤਾਵਨੀ ਲਈ ਰਸਮੀ NPCI ਅਤੇ ਬੈਂਕ ਇਜਾਜ਼ਤ ਲੋੜੀਂਦੀ ਹੁੰਦੀ ਹੈ।',
      },
    ],
  },
  risk: {
    categories: {
      LOW_RISK_INDICATORS: {
        headline: 'ਘੱਟ ਖ਼ਤਰੇ ਦੇ ਸੰਕੇਤ (ਨਮੂਨਾ ਡੈਮੋ)',
        guidance:
          'ਉਪਲਬਧ ਡੈਮੋ ਡੇਟਾ ਵਿੱਚ ਕੋਈ ਚੇਤਾਵਨੀ ਨਹੀਂ ਮਿਲੀ। ਫਿਰ ਵੀ PIN ਪਾਉਣ ਤੋਂ ਪਹਿਲਾਂ UPI ਐਪ ਵਿੱਚ ਨਾਮ ਜ਼ਰੂਰ ਦੇਖੋ।',
        safetyReminder: 'ਜ਼ਰੂਰੀ: ਘੱਟ ਖ਼ਤਰੇ ਦੇ ਸੰਕੇਤ ਦਾ ਮਤਲਬ ਖਾਤਾ 100% ਸੁਰੱਖਿਅਤ ਹੋਣਾ ਨਹੀਂ ਹੈ।',
        whatToDo: 'ਤੁਸੀਂ UPI ਐਪ ਤੇ ਜਾ ਸਕਦੇ ਹੋ, ਪਰ PIN ਤੋਂ ਪਹਿਲਾਂ ਬੈਂਕ ਨਾਮ ਪੱਕਾ ਕਰੋ।',
      },
      SUSPICIOUS: {
        headline: 'ਸ਼ੱਕੀ ਸੰਕੇਤ ਮਿਲੇ ਹਨ',
        guidance:
          'ਇਸ ਭੁਗਤਾਨ ਤੋਂ ਪਹਿਲਾਂ ਚੇਤਾਵਨੀ ਦੇ ਲੱਛਣ ਮਿਲੇ ਹਨ। ਪੈਸੇ ਭੇਜਣ ਤੋਂ ਪਹਿਲਾਂ ਜਾਣ-ਪਛਾਣ ਵਾਲੇ ਨੰਬਰ ਤੇ ਫ਼ੋਨ ਕਰਕੇ ਪੁਸ਼ਟੀ ਕਰੋ।',
        safetyReminder: 'ਰਿਫੰਡ ਜਾਂ ਇਨਾਮ ਲੈਣ ਲਈ ਕਦੇ ਪੈਸੇ ਨਾ ਭੇਜੋ।',
        whatToDo: 'ਰੁਕੋ ਅਤੇ ਅਧਿਕਾਰਤ ਫ਼ੋਨ ਨੰਬਰ ਤੇ ਗੱਲ ਕਰਕੇ ਪੁਸ਼ਟੀ ਕਰਨ ਤੋਂ ਬਾਅਦ ਹੀ ਭੇਜੋ।',
      },
      HIGH_RISK: {
        headline: 'ਉੱਚ ਖ਼ਤਰਾ ਚੇਤਾਵਨੀ — ਬਿਨਾਂ ਜਾਂਚ ਭੁਗਤਾਨ ਨਾ ਕਰੋ',
        guidance:
          'ਉਪਲਬਧ ਡੇਟਾ ਵਿੱਚ ਧੋਖਾਧੜੀ ਦੇ ਗੰਭੀਰ ਸੰਕੇਤ ਮਿਲੇ ਹਨ। ਇਸ ਭੁਗਤਾਨ ਨੂੰ ਤੁਰੰਤ ਰੱਦ ਕਰਨ ਦੀ ਸਖ਼ਤ ਸਲਾਹ ਹੈ।',
        safetyReminder: 'ਕੋਈ ਵੀ ਬੈਂਕ ਜਾਂ ਸਰਕਾਰੀ ਦਫ਼ਤਰ KYC ਲਈ ਪੈਸੇ ਨਹੀਂ ਮੰਗਦਾ।',
        whatToDo: 'ਹੁਣੇ ਹੀ ਭੁਗਤਾਨ ਰੱਦ ਕਰੋ। PIN ਬਿਲਕੁਲ ਨਾ ਪਾਓ।',
      },
      UNKNOWN: {
        headline: 'ਅਣਜਾਣ / ਪੁਸ਼ਟੀ ਨਹੀਂ ਹੋ ਸਕੀ',
        guidance:
          'ਉਪਲਬਧ ਡੇਟਾਸੈੱਟ ਵਿੱਚ ਪ੍ਰਾਪਤਕਰਤਾ ਦਾ ਰਿਕਾਰਡ ਨਹੀਂ ਮਿਲਿਆ। ਪੁਸ਼ਟੀ ਤੋਂ ਬਿਨਾਂ ਸੁਰੱਖਿਅਤ ਨਾ ਮੰਨੋ।',
        safetyReminder: 'ਨਵੇਂ ਪ੍ਰਾਪਤਕਰਤਾ ਨੂੰ ਭੇਜਦੇ ਸਮੇਂ UPI ਐਪ ਵਿੱਚ ਬੈਂਕ ਨਾਮ ਧਿਆਨ ਨਾਲ ਦੇਖੋ।',
        whatToDo: 'ਪੈਸੇ ਭੇਜਣ ਤੋਂ ਪਹਿਲਾਂ ਪ੍ਰਾਪਤਕਰਤਾ ਦੀ ਪਛਾਣ ਖੁਦ ਪੱਕੀ ਕਰੋ।',
      },
    },
    reasons: {
      LEXICAL_IMPERSONATION_PATTERN: {
        title: 'ਵੇਰਵਿਆਂ ਵਿੱਚ ਉੱਚ ਖ਼ਤਰੇ ਵਾਲੇ ਧੋਖਾਧੜੀ ਸ਼ਬਦ ਮਿਲੇ',
        detail: 'UPI ID, ਨਾਮ ਜਾਂ ਟਿੱਪਣੀ ਵਿੱਚ ਠੱਗੀ ਨਾਲ ਜੁੜੇ ਸ਼ਬਦ ({terms}) ਮਿਲੇ ਹਨ।',
      },
      LEXICAL_SUSPICIOUS_INDUCEMENT: {
        title: 'ਟਿੱਪਣੀ ਜਾਂ ID ਵਿੱਚ ਰਿਫੰਡ, ਇਨਾਮ ਜਾਂ ਕਾਹਲੀ ਦਾ ਜ਼ਿਕਰ ਹੈ',
        detail: 'ਯਾਦ ਰੱਖੋ: ਰਿਫੰਡ ਜਾਂ ਇਨਾਮ ਲੈਣ ਲਈ QR ਸਕੈਨ ਕਰਕੇ ਪੈਸੇ ਭੇਜਣੇ ਨਹੀਂ ਪੈਂਦੇ ({terms})।',
      },
      UNRECOGNIZED_PSP_HANDLE: {
        title: 'ਅਸਾਧਾਰਨ ਜਾਂ ਅਣਜਾਣ UPI ਹੈਂਡਲ',
        detail: '"{handle}" ਆਮ ਭਾਰਤੀ UPI ਬੈਂਕ ਸੂਚੀ ਵਿੱਚ ਨਹੀਂ ਹੈ।',
      },
      HIGH_VALUE_TRANSFER: {
        title: 'ਵੱਡੀ ਭੁਗਤਾਨ ਰਕਮ (₹{amount})',
        detail: 'ਵੱਡੀ ਰਕਮ ਭੇਜਣ ਤੋਂ ਪਹਿਲਾਂ ਭਰੋਸੇਮੰਦ ਫ਼ੋਨ ਕਾਲ ਰਾਹੀਂ ਪੁਸ਼ਟੀ ਕਰੋ।',
      },
      SYNTHETIC_DEMO_NORMAL_PROFILE: {
        title: 'ਨਮੂਨਾ ਡੈਮੋ ਸੂਚੀ ਵਿੱਚ ਆਮ ਪ੍ਰੋਫਾਈਲ',
        detail: 'ਜ਼ੀਰੋ ਠੱਗੀ ਸ਼ਿਕਾਇਤਾਂ ਵਾਲੇ ਆਮ ਡੈਮੋ ਪ੍ਰੋਫਾਈਲ ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਹੈ।',
      },
      SYNTHETIC_DEMO_SUSPICIOUS_REPORTS: {
        title: 'ਡੈਮੋ ਸੂਚੀ ਵਿੱਚ {count} ਨਮੂਨਾ ਧੋਖਾਧੜੀ ਸ਼ਿਕਾਇਤਾਂ',
        detail: 'ਇਸ ਪਤੇ ਵਿਰੁੱਧ ਡੈਮੋ ਡੇਟਾ ਵਿੱਚ {count} ਸ਼ੱਕੀ ਸ਼ਿਕਾਇਤਾਂ ਦਰਜ ਹਨ।',
      },
      SYNTHETIC_DEMO_HIGH_RISK_REPORTS: {
        title: 'ਡੈਮੋ ਸੂਚੀ ਵਿੱਚ {count} ਨਮੂਨਾ ਧੋਖਾਧੜੀ ਸ਼ਿਕਾਇਤਾਂ',
        detail: 'ਉੱਚ ਖ਼ਤਰੇ ਵਾਲੀ ਠੱਗੀ ਨਾਲ ਜੁੜੀਆਂ {count} ਨਮੂਨਾ ਸ਼ਿਕਾਇਤਾਂ ਦਰਜ ਹਨ।',
      },
      RECIPIENT_NOT_IN_DATASET: {
        title: 'ਡੈਮੋ ਡੇਟਾਸੈੱਟ ਵਿੱਚ ਪ੍ਰਾਪਤਕਰਤਾ ਨਹੀਂ ਮਿਲਿਆ',
        detail: 'ਇਸ UPI ID ਦਾ ਕੋਈ ਰਿਕਾਰਡ ਨਹੀਂ ਹੈ। ਚੇਤਾਵਨੀ ਨਾ ਹੋਣ ਦਾ ਮਤਲਬ ਸੁਰੱਖਿਅਤ ਹੋਣਾ ਨਹੀਂ ਹੈ।',
      },
    },
    indicators: {
      upi_syntax: {
        name: 'UPI ਢਾਂਚਾ ਅਤੇ ਬੈਂਕ ਹੈਂਡਲ ਜਾਂਚ',
        ok: 'ਸਹੀ UPI ਢਾਂਚਾ ਅਤੇ ਪਛਾਣਿਆ ਬੈਂਕ ਹੈਂਡਲ।',
        uncommon: 'ਸਹੀ ਢਾਂਚਾ, ਪਰ ਅਣਜਾਣ ਬੈਂਕ ਹੈਂਡਲ।',
      },
      lexical_scam_rules: {
        name: 'ਨਿਯਮ-ਅਧਾਰਤ ਧੋਖਾਧੜੀ ਸ਼ਬਦ ਜਾਂਚ',
        flagged: 'ਧੋਖਾਧੜੀ ਜਾਂ ਲਾਲਚ ਵਾਲੇ ਸ਼ਬਦ ਮਿਲੇ।',
        clean: 'ਕੋਈ ਜਾਣਿਆ ਠੱਗੀ ਸ਼ਬਦ ਨਹੀਂ ਮਿਲਿਆ।',
      },
      demo_registry: {
        name: 'ਨਮੂਨਾ ਡੈਮੋ ਸ਼ਿਕਾਇਤ ਸੂਚੀ',
        unavailable: 'ਡੈਮੋ ਸੂਚੀ ਅਸਥਾਈ ਤੌਰ ਤੇ ਉਪਲਬਧ ਨਹੀਂ।',
        matched: 'ਡੈਮੋ ਰਿਕਾਰਡ ਮਿਲਿਆ ({count} ਸ਼ਿਕਾਇਤਾਂ)।',
        notListed: 'ਡੈਮੋ ਸੂਚੀ ਵਿੱਚ ਦਰਜ ਨਹੀਂ।',
      },
      live_npci_name: {
        name: 'ਲਾਈਵ ਬੈਂਕ-ਪੁਸ਼ਟੀ ਖਾਤਾਧਾਰਕ ਨਾਮ',
        summary: 'ਇਸ ਲਈ ਅਧਿਕਾਰਤ PSP/NPCI ਸਾਂਝੇਦਾਰੀ ਚਾਹੀਦੀ ਹੈ। UPI ਐਪ ਵਿੱਚ ਨਾਮ ਦੇਖੋ।',
      },
      live_i4c_telemetry: {
        name: 'ਲਾਈਵ ਰਾਸ਼ਟਰੀ ਸਾਈਬਰ ਅਪਰਾਧ ਅਤੇ ਬੈਂਕ ਡੇਟਾ',
        summary: 'ਇਹ ਡੈਮੋ ਸਿਰਫ਼ ਨਮੂਨਾ ਡੇਟਾ ਵਰਤਦਾ ਹੈ; ਲਾਈভ ਬੈਂਕ ਡੇਟਾਬੇਸ ਨਾਲ ਜੁੜਿਆ ਨਹੀਂ ਹੈ।',
      },
    },
    calibrationNotice: 'ਇਹ ਸੰਕੇਤ ਨਮੂਨਾ ਡੈਮੋ ਨਿਯਮਾਂ ਤੇ ਆਧਾਰਿਤ ਹਨ, ਲਾਈਵ ਬੈਂਕ ਦਰਾਂ ਤੇ ਨਹੀਂ।',
    demoCases: {
      'demo-normal-tiffin': {
        label: 'ਆਮ ਦੁਕਾਨ QR (ਡੈਮੋ)',
        description: 'ਅੰਨਪੂਰਨਾ ਟਿਫਿਨ ਸੈਂਟਰ — ₹120 ਨਾਸ਼ਤੇ ਦਾ ਭੁਗਤਾਨ',
      },
      'demo-suspicious-refund': {
        label: 'ਸ਼ੱਕੀ ਰਿਫੰਡ QR (ਡੈਮੋ)',
        description: 'ਕਸਟਮਰ ਰਿਫੰਡ ਡੈਸਕ — ਰਿਫੰਡ ਲਈ ₹1,999 ਮੰਗਦਾ ਹੈ',
      },
      'demo-high-risk-kyc': {
        label: 'ਉੱਚ ਖ਼ਤਰਾ KYC ਠੱਗੀ QR (ਡੈਮੋ)',
        description: 'ਤੁਰੰਤ KYC ਅੱਪਡੇਟ — ₹4,999 ਠੱਗੀ ਜਾਲ',
      },
      'demo-unknown-recipient': {
        label: 'ਅਣਜਾਣ / ਨਵਾਂ ਪ੍ਰਾਪਤਕਰਤਾ (ਡੈਮੋ)',
        description: 'ਡੈਮੋ ਸੂਚੀ ਵਿੱਚ ਮੌਜੂਦ ਨਹੀਂ — ਨਵਾਂ ਪ੍ਰਾਪਤਕਰਤਾ',
      },
    },
  },
};
