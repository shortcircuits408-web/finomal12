import type { FullLocalePack } from '../types';

export const HI_LOCALE: FullLocalePack = {
  ui: {
    brandName: 'FINOMAL Shield',
    navHome: 'होम',
    navHistory: 'इतिहास',
    navSafety: 'सुरक्षा गाइड',
    navSafetyShort: 'सुरक्षा',
    navSettings: 'सेटिंग्स',
    scanQrCta: 'UPI QR स्कैन करें',
    changeLanguageBtn: 'भाषा',
    languagePickerTitle: 'अपनी भाषा चुनें',
    languageSearchPlaceholder: 'भाषा खोजें (जैसे हिन्दी, தமிழ், తెలుగు)...',
    popularLanguagesLabel: 'प्रमुख भाषाएँ',
    allLanguagesLabel: 'सभी 22 भारतीय राजभाषाएँ और अंग्रेज़ी',
    noLanguagesFound: 'कोई मिलती भाषा नहीं मिली। कृपया दूसरा नाम लिखें।',
    heroTitle: 'पैसे भेजने से पहले किसी भी UPI प्राप्तकर्ता की जाँच करें',
    heroSubtitle:
      'दुकान का QR कोड स्कैन करें या UPI ID दर्ज करें। आसान भाषा में जोखिम संकेत समझें, आम धोखाधड़ी पहचानें और सुरक्षित निर्णय लें।',
    privacyLine:
      'सुरक्षा गारंटी: FINOMAL Shield कभी भी आपका UPI PIN, OTP, कार्ड CVV या बैंक पासवर्ड नहीं माँगता।',
    demoNoticeBanner:
      'डेमो मोड सक्रिय: अभी जोखिम जाँच के लिए स्पष्ट रूप से चिह्नित सिंथेटिक डेमो डेटा का उपयोग किया जा रहा है, लाइव बैंक या NPCI डेटा नहीं।',
    howItWorksTitle: 'भुगतान से पहले 3 आसान कदम',
    step1Short: '1. QR स्कैन या UPI ID',
    step2Short: '2. नाम व राशि जाँचें',
    step3Short: '3. जोखिम देखें व चुनें',
    manualCheckTitle: 'UPI ID सीधे जाँचें',
    manualUpiLabel: 'प्राप्तकर्ता की UPI ID',
    manualUpiPlaceholder: 'उदा. annapoorna.tiffin@okaxis',
    pasteUpiBtn: 'पेस्ट करें',
    pasteErrorMsg: 'क्लिपबोर्ड पढ़ा नहीं जा सका। कृपया बॉक्स में सीधे लिखें या पेस्ट करें।',
    manualAmountLabel: 'राशि (वैकल्पिक - INR)',
    manualAmountPlaceholder: 'उदा. 500',
    checkUpiBtn: 'UPI ID की समीक्षा और जाँच करें',
    quickDemoLabel: 'डेमो उदाहरण आज़माएँ:',
    recentHistoryTitle: 'हाल की जोखिम जाँच',
    viewAllHistory: 'पूरा इतिहास देखें',
    clearHistoryBtn: 'इतिहास साफ़ करें',
    emptyHistoryTitle: 'अभी तक कोई जाँच नहीं',
    emptyHistoryDesc:
      'ऊपर QR स्कैनर या UPI ID जाँच का उपयोग करें। आपकी हाल की जाँच निजी रहती हैं और कभी भी मिटाई जा सकती हैं।',
    safetyHighlightsTitle: 'ज़रुरी UPI सुरक्षा आदतें',
    scannerTitle: 'UPI QR कोड स्कैन या अपलोड करें',
    scannerTabCamera: 'कैमरा स्कैन',
    scannerTabUpload: 'फ़ोटो अपलोड / टेक्स्ट',
    scannerTabDemo: 'डेमो QR केस',
    cameraUnavailableMsg:
      'कैमरा उपलब्ध नहीं है या अनुमति नहीं मिली। आप QR फ़ोटो अपलोड कर सकते हैं या डेमो QR केस आज़मा सकते हैं।',
    startCameraBtn: 'कैमरा स्कैनर चालू करें',
    stopCameraBtn: 'कैमरा बंद करें',
    uploadQrPrompt: 'QR कोड की फ़ोटो चुनें (PNG या JPG)',
    uploadQrHint: 'फ़ोटो आपके फ़ोन पर ही पढ़ी जाती है और केवल प्राप्तकर्ता का विवरण जाँच के लिए भेजा जाता है।',
    pasteRawQrLabel: 'या जाँच के लिए UPI QR टेक्स्ट पेस्ट करें',
    parseRawQrBtn: 'QR विवरण निकालें',
    useDemoQrBtn: 'QR की समीक्षा व जाँच करें',
    downloadQrBtn: 'PNG सहेजें',
    reviewTitle: 'निकाले गए भुगतान विवरण की पुष्टि करें',
    reviewSubtitle:
      'जोखिम जाँच चलाने से पहले QR कोड से मिले प्राप्तकर्ता विवरण को ध्यान से देखें।',
    fieldUpiId: 'प्राप्तकर्ता UPI ID',
    fieldDisplayName: 'प्राप्तकर्ता का नाम',
    fieldAmount: 'भुगतान राशि',
    fieldNote: 'भुगतान टिप्पणी',
    fieldMerchantCode: 'मर्चेंट कोड',
    notProvided: 'QR में शामिल नहीं',
    analyzeRiskBtn: 'भुगतान जोखिम की जाँच करें',
    backBtn: 'वापस',
    analyzingTitle: 'जोखिम संकेतों का विश्लेषण हो रहा है…',
    analyzingDesc: 'UPI प्रारूप, धोखाधड़ी के शब्द पैटर्न और उपलब्ध डेमो रिकॉर्ड की जाँच हो रही है।',
    errorTitle: 'जोखिम जाँच पूरी नहीं हो सकी',
    retryBtn: 'पुनः प्रयास करें',
    offlineBanner:
      'आप ऑफ़लाइन हैं या जोखिम सेवा उपलब्ध नहीं है। बिना सत्यापन जल्दबाज़ी में भुगतान न करें।',
    syntheticTag: 'सिंथेटिक डेमो डेटा — लाइव बैंकिंग जानकारी नहीं',
    reasonsHeading: 'FINOMAL ने ये संकेत क्यों दिखाए',
    checkedHeading: 'जाँचे गए संकेत',
    unavailableHeading: 'इस स्टैंडअलोन मोड में अनुपलब्ध',
    modelBaselineLabel: 'जोखिम इंजन आधार',
    decisionHeading: 'अपना अगला कदम चुनें',
    whatToDoLabel: 'सुझाया गया कदम',
    listenBtn: 'सुनें',
    stopListeningBtn: 'ऑडियो रोकें',
    cancelPaymentBtn: 'भुगतान रद्द करें',
    continueToUpiBtn: 'UPI ऐप पर जाएँ',
    cancelledSuccessMsg:
      'भुगतान सुरक्षित रूप से रद्द किया गया। कोई पैसा नहीं कटा और कोई UPI ऐप नहीं खुला।',
    handoffModalTitle: 'भुगतान करने से पहले अपने UPI ऐप में नाम जाँचें',
    handoffModalBody:
      'FINOMAL Shield प्राप्तकर्ता के विवरण के साथ आपका UPI ऐप खोलेगा। पूरा नियंत्रण आपके हाथ में है।',
    handoffChecklist1:
      'Google Pay, PhonePe, Paytm या BHIM में दिखने वाला सत्यापित बैंक खाता नाम ज़रूर देखें।',
    handoffChecklist2:
      'सुनिश्चित करें कि आप पैसे भेज रहे हैं—पैसे या रिफ़ंड पाने के लिए कभी UPI PIN न डालें।',
    handoffChecklist3:
      'FINOMAL कभी आपका PIN नहीं डालता, भुगतान मंज़ूर नहीं करता और न बैंक बैलेंस पढ़ता है।',
    confirmOpenUpiBtn: 'UPI भुगतान लिंक खोलें',
    generatedIntentLabel: 'मानक UPI इंटेंट लिंक',
    handoffPreparedMsg:
      'UPI लिंक तैयार है। Android फ़ोन पर UPI ऐप होने पर नीचे टैप करने से ऐप खुल जाएगा।',
    copyIntentBtn: 'UPI लिंक कॉपी करें',
    copiedLabel: 'कॉपी हुआ',
    closeBtn: 'बंद करें',
    settingsTitle: 'भाषा, पठनीयता और गोपनीयता',
    languageLabel: 'ऐप की भाषा (सभी भारतीय भाषाएँ)',
    languageSubtitle: 'अंग्रेज़ी और भारत की सभी 22 अनुसूचित भाषाओं में उपलब्ध।',
    textSizeLabel: 'अक्षरों का आकार',
    textSizeStandard: 'सामान्य',
    textSizeLarge: 'बड़ा (आसान पठन)',
    themeLabel: 'स्क्रीन थीम',
    themeLight: 'लाइट (उजला)',
    themeDark: 'डार्क (गहरा)',
    privacyControlsTitle: 'गोपनीयता और डेटा नियंत्रण',
    privacyPolicySummary:
      'FINOMAL Shield केवल न्यूनतम हालिया जाँच सारांश रखता है। UPI PIN, OTP और बैंक पासवर्ड पूरी तरह प्रतिबंधित हैं और कभी सहेजे नहीं जाते।',
    storedChecksLabel: 'सहेजी गई जाँचें',
    filterAllLabel: 'सभी',
    validationInvalidUpi: 'कृपया सही UPI ID लिखें (उदाहरण: shopname@okaxis)।',
    validationInvalidAmount: '₹1 से ₹10,00,000 के बीच राशि लिखें या खाली छोड़ दें।',
    validationNoQrInImage:
      'इस फ़ोटो में कोई QR कोड नहीं मिला। कृपया साफ़ फ़ोटो चुनें या QR टेक्स्ट पेस्ट करें।',
    validationInvalidQr: 'यह एक वैध UPI भुगतान QR कोड नहीं है।',
    decisionLabels: {
      pending: 'समीक्षित',
      cancelled: 'सुरक्षित रूप से रद्द',
      continued_to_upi: 'UPI ऐप पर आगे बढ़े',
    },
    categoryShortLabels: {
      LOW_RISK_INDICATORS: 'कम जोखिम संकेत',
      SUSPICIOUS: 'संदिग्ध',
      HIGH_RISK: 'उच्च जोखिम',
      UNKNOWN: 'अज्ञात / असत्यापित',
    },
    safetyGuides: [
      {
        id: 'receive-money-myth',
        title: 'पैसे लेने के लिए कभी UPI PIN नहीं डालना पड़ता',
        summary:
          'ठग रिफ़ंड या एडवांस देने का बहाना करके QR स्कैन करने और PIN डालने को कहते हैं।',
        rule: 'UPI PIN डालने से हमेशा आपके खाते से पैसे बाहर जाते हैं।',
      },
      {
        id: 'fake-kyc-support',
        title: 'जल्दबाज़ी वाले KYC या कस्टमर-केयर कॉल से सावधान रहें',
        summary:
          'धोखेबाज़ बैंक या सिम कंपनी बनकर खाता बंद होने की धमकी देते हैं।',
        rule: 'सत्यापन के नाम पर कोई राशि न भेजें और न स्क्रीन-शेयरिंग ऐप डालें।',
      },
      {
        id: 'verify-name-in-app',
        title: 'पैसे देने से पहले बैंक में दर्ज नाम मिलाएँ',
        summary:
          'दुकानों पर QR स्टिकर बदले जा सकते हैं या डिस्प्ले नाम भ्रामक हो सकता है।',
        rule: 'PIN डालने से पहले अपने UPI ऐप में दिखने वाला असली बैंक नाम ज़रूर पढ़ें।',
      },
    ],
    architectureTitle: 'FINOMAL Shield कैसे काम करता है और भविष्य का UPI एकीकरण',
    architectureDesc:
      'FINOMAL Shield उपयोगकर्ता इंटरफ़ेस को मॉड्यूलर फ़्रॉड-इंटेलिजेंस इंजन से अलग रखता है ताकि अधिकृत बैंक और साइबर अपराध डेटा बिना ऐप बदले जोड़ा जा सके।',
    roadmapSteps: [
      {
        title: '1. स्टैंडअलोन प्री-पेमेंट साथी (वर्तमान)',
        detail:
          'अन्य ऐप्स की स्क्रीन पढ़े बिना, सुरक्षित QR स्कैन और UPI ID जाँच के ज़रिए काम करता है।',
      },
      {
        title: '2. अधिकृत धोखाधड़ी सूचना कनेक्शन',
        detail:
          'आधिकारिक अनुमति के बाद I4C / साइबर अपराध फ़ीड और PSP जोखिम API से जुड़ने के लिए तैयार।',
      },
      {
        title: '3. लाइसेंस प्राप्त बैंक व UPI ऐप चेतावनियाँ',
        detail:
          'भुगतान स्क्रीन के अंदर रीयल-टाइम चेतावनी के लिए औपचारिक PSP बैंक साझेदारी और NPCI अनुमति आवश्यक होती है।',
      },
    ],
  },
  risk: {
    categories: {
      LOW_RISK_INDICATORS: {
        headline: 'कम जोखिम संकेत (सिंथेटिक डेमो)',
        guidance:
          'उपलब्ध डेमो डेटा में कोई चेतावनी संकेत नहीं मिला। फिर भी PIN डालने से पहले अपने UPI ऐप में दुकान या व्यक्ति का नाम ज़रूर मिलाएँ।',
        safetyReminder:
          'महत्वपूर्ण: कम जोखिम संकेत का अर्थ यह नहीं है कि खाता 100% सुरक्षित है।',
        whatToDo:
          'आप UPI ऐप पर आगे बढ़ सकते हैं, लेकिन PIN डालने से पहले बैंक खाता नाम ज़रूर जाँचें।',
      },
      SUSPICIOUS: {
        headline: 'संदिग्ध संकेत पाए गए',
        guidance:
          'इस भुगतान से पहले कुछ चेतावनी संकेत मिले हैं। पैसे भेजने से पहले किसी विश्वसनीय फ़ोन नंबर पर कॉल करके प्राप्तकर्ता की पुष्टि करें।',
        safetyReminder:
          'रिफ़ंड, लॉटरी इनाम या ख़रीदार का एडवांस पाने के लिए कभी पैसे न भेजें।',
        whatToDo:
          'रुकें और भुगतान करने से पहले आधिकारिक नंबर पर कॉल करके पुष्टि करें।',
      },
      HIGH_RISK: {
        headline: 'उच्च जोखिम चेतावनी — बिना जाँचे भुगतान न करें',
        guidance:
          'उपलब्ध डेटा में धोखाधड़ी के गंभीर संकेत मिले हैं। हम इस भुगतान को तुरंत रद्द करने की सख्त सलाह देते हैं।',
        safetyReminder:
          'कोई भी बैंक, सरकारी दफ़्तर या कस्टमर केयर KYC के लिए QR स्कैन या पैसे भेजने को नहीं कहता।',
        whatToDo:
          'अभी यह भुगतान रद्द करें। किसी भी हालत में PIN न डालें।',
      },
      UNKNOWN: {
        headline: 'अज्ञात / सत्यापन संभव नहीं',
        guidance:
          'उपलब्ध डेटासेट में इस प्राप्तकर्ता का कोई सत्यापित रिकॉर्ड नहीं मिला। बिना जाँचे किसी को सुरक्षित न मानें।',
        safetyReminder:
          'अज्ञात प्राप्तकर्ता को भुगतान करते समय विशेष सावधानी रखें और UPI ऐप में नाम जाँचें।',
        whatToDo:
          'पैसे भेजने से पहले व्यक्तिगत रूप से प्राप्तकर्ता की पहचान पक्की करें।',
      },
    },
    reasons: {
      LEXICAL_IMPERSONATION_PATTERN: {
        title: 'भुगतान विवरण में उच्च जोखिम धोखाधड़ी वाले शब्द मिले',
        detail:
          'UPI ID, नाम या नोट में ठगी के आम शब्दों ({terms}) का उपयोग पाया गया है।',
      },
      LEXICAL_SUSPICIOUS_INDUCEMENT: {
        title: 'भुगतान नोट या ID में रिफ़ंड, इनाम या जल्दबाज़ी का ज़िक्र है',
        detail:
          'याद रखें: रिफ़ंड, इनाम या कैशबैक पाने के लिए कभी QR स्कैन या भुगतान नहीं करना होता ({terms})।',
      },
      UNRECOGNIZED_PSP_HANDLE: {
        title: 'असामान्य या अपरिचित UPI ऐप हैंडल',
        detail:
          'हैंडल "{handle}" भारत के प्रमुख सामान्य UPI बैंक हैंडलों की सूची में नहीं है।',
      },
      HIGH_VALUE_TRANSFER: {
        title: 'बड़ी भुगतान राशि (₹{amount})',
        detail:
          'बड़ी राशि भेजने में जोखिम अधिक होता है। अनुमति देने से पहले भरोसेमंद फ़ोन कॉल पर पुष्टि करें।',
      },
      SYNTHETIC_DEMO_NORMAL_PROFILE: {
        title: 'सिंथेटिक डेमो सूची में सामान्य प्रोफ़ाइल',
        detail:
          'शून्य डेमो धोखाधड़ी शिकायतों वाले सामान्य मर्चेंट प्रोफ़ाइल से मेल खाता है।',
      },
      SYNTHETIC_DEMO_SUSPICIOUS_REPORTS: {
        title: 'डेमो सूची में {count} सिमुलेटेड धोखाधड़ी शिकायतें',
        detail:
          'सिंथेटिक डेमो डेटा में रिफ़ंड या एडवांस ठगी से जुड़ी {count} हालिया शिकायतें दर्ज हैं।',
      },
      SYNTHETIC_DEMO_HIGH_RISK_REPORTS: {
        title: 'डेमो सूची में {count} सिमुलेटेड धोखाधड़ी शिकायतें',
        detail:
          'सिंथेटिक फ़्रॉड सूची में उच्च जोखिम ठगी पैटर्न से जुड़ी {count} शिकायतें दर्ज हैं।',
      },
      RECIPIENT_NOT_IN_DATASET: {
        title: 'उपलब्ध डेमो डेटासेट में प्राप्तकर्ता नहीं मिला',
        detail:
          'इस UPI ID का कोई अधिकृत रिकॉर्ड नहीं मिला। चेतावनी न होने का अर्थ यह नहीं कि प्राप्तकर्ता सुरक्षित है।',
      },
    },
    indicators: {
      upi_syntax: {
        name: 'UPI ID प्रारूप व बैंक हैंडल जाँच',
        ok: 'मान्य UPI प्रारूप और परिचित बैंक हैंडल।',
        uncommon: 'मान्य प्रारूप, पर अपरिचित बैंक हैंडल।',
      },
      lexical_scam_rules: {
        name: 'नियम-आधारित धोखाधड़ी शब्द जाँच',
        flagged: 'धोखाधड़ी या झाँसा देने वाले शब्द पाए गए।',
        clean: 'कोई ज्ञात ठगी शब्द नहीं मिला।',
      },
      demo_registry: {
        name: 'सिंथेटिक डेमो शिकायत रजिस्ट्री',
        unavailable: 'डेमो रजिस्ट्री अस्थायी रूप से अनुपलब्ध।',
        matched: 'डेमो रिकॉर्ड मिला ({count} सिमुलेटेड शिकायतें)।',
        notListed: 'सिंथेटिक डेमो रजिस्ट्री में दर्ज नहीं।',
      },
      live_npci_name: {
        name: 'लाइव बैंक-सत्यापित खाताधारक का नाम',
        summary:
          'इसके लिए अधिकृत PSP/NPCI साझेदारी ज़रूरी है। कृपया अपने UPI ऐप में बैंक नाम जाँचें।',
      },
      live_i4c_telemetry: {
        name: 'रीयल-टाइम राष्ट्रीय साइबर अपराध व बैंक डेटा',
        summary:
          'यह डेमो केवल सिंथेटिक डेटा उपयोग करता है और लाइव बैंक डेटाबेस से जुड़ा नहीं है।',
      },
    },
    calibrationNotice:
      'ये संकेत सिंथेटिक डेमो नियमों पर आधारित हैं, लाइव बैंकिंग धोखाधड़ी दरों पर नहीं।',
    demoCases: {
      'demo-normal-tiffin': {
        label: 'सामान्य दुकान QR (डेमो)',
        description: 'अन्नपूर्णा टिफ़िन सेंटर — ₹120 नाश्ते का भुगतान',
      },
      'demo-suspicious-refund': {
        label: 'संदिग्ध रिफ़ंड QR (डेमो)',
        description: 'कस्टमर रिफ़ंड डेस्क — "रिफ़ंड जाँच" के लिए ₹1,999 माँगता है',
      },
      'demo-high-risk-kyc': {
        label: 'उच्च जोखिम KYC ठगी QR (डेमो)',
        description: 'तत्काल KYC अपडेट — ₹4,999 का खाता ब्लॉक जाल',
      },
      'demo-unknown-recipient': {
        label: 'अज्ञात / नया प्राप्तकर्ता (डेमो)',
        description: 'डेमो रजिस्ट्री में मौजूद नहीं — नया प्राप्तकर्ता',
      },
    },
  },
};

export const MR_LOCALE: FullLocalePack = {
  ui: {
    brandName: 'FINOMAL Shield',
    navHome: 'मुख्यपृष्ठ',
    navHistory: 'इतिहास',
    navSafety: 'सुरक्षा मार्गदर्शक',
    navSafetyShort: 'सुरक्षा',
    navSettings: 'सेटिंग्ज',
    scanQrCta: 'UPI QR स्कॅन करा',
    changeLanguageBtn: 'भाषा',
    languagePickerTitle: 'तुमची भाषा निवडा',
    languageSearchPlaceholder: 'भाषा शोधा (उदा. मराठी, हिन्दी, தமிழ்)...',
    popularLanguagesLabel: 'लोकप्रिय भाषा',
    allLanguagesLabel: 'भारतातील सर्व २२ अधिकृत भाषा आणि इंग्रजी',
    noLanguagesFound: 'जुळणारी भाषा सापडली नाही. कृपया दुसरे नाव शोधा.',
    heroTitle: 'पैसे पाठवण्यापूर्वी कोणताही UPI प्राप्तकर्ता तपासा',
    heroSubtitle:
      'दुकानाचा QR कोड स्कॅन करा किंवा UPI ID टाका. सोप्या भाषेत धोक्याचे संकेत पहा, फसवणूक ओळखा आणि सुरक्षित निर्णय घ्या.',
    privacyLine:
      'सुरक्षा हमी: FINOMAL Shield कधीही तुमचा UPI PIN, OTP, कार्ड CVV किंवा बँक पासवर्ड मागत नाही.',
    demoNoticeBanner:
      'डेमो मोड सुरू: सध्याची तपासणी केवळ नमुना डेमो डेटावर आधारित आहे; थेट बँक किंवा NPCI डेटा नाही.',
    howItWorksTitle: 'पैसे देण्यापूर्वी ३ सोप्या पायऱ्या',
    step1Short: '१. QR स्कॅन किंवा UPI ID',
    step2Short: '२. नाव व रक्कम तपासा',
    step3Short: '३. धोका पहा व निर्णय घ्या',
    manualCheckTitle: 'UPI ID थेट तपासा',
    manualUpiLabel: 'प्राप्तकर्त्याचा UPI ID',
    manualUpiPlaceholder: 'उदा. annapoorna.tiffin@okaxis',
    pasteUpiBtn: 'पेस्ट करा',
    pasteErrorMsg: 'क्लिपबोर्ड वाचता आला नाही. कृपया बॉक्समध्ये स्वतः लिहा.',
    manualAmountLabel: 'रक्कम (ऐच्छिक - INR)',
    manualAmountPlaceholder: 'उदा. 500',
    checkUpiBtn: 'UPI ID तपासा',
    quickDemoLabel: 'डेमो उदाहरणे वापरून पहा:',
    recentHistoryTitle: 'अलीकडील तपासण्या',
    viewAllHistory: 'सर्व इतिहास पहा',
    clearHistoryBtn: 'इतिहास पुसा',
    emptyHistoryTitle: 'अद्याप कोणतीही तपासणी नाही',
    emptyHistoryDesc:
      'वरील QR स्कॅनर किंवा UPI ID तपासणी वापरा. तुमचा इतिहास खासगी राहतो आणि कधीही पुसता येतो.',
    safetyHighlightsTitle: 'महत्त्वाच्या UPI सुरक्षा सवयी',
    scannerTitle: 'UPI QR कोड स्कॅन किंवा अपलोड करा',
    scannerTabCamera: 'कॅमेरा स्कॅन',
    scannerTabUpload: 'फोटो अपलोड / मजकूर',
    scannerTabDemo: 'डेमो QR प्रकरणे',
    cameraUnavailableMsg:
      'कॅमेरा उपलब्ध नाही किंवा परवानगी नाकारली आहे. तुम्ही QR फोटो अपलोड करू शकता किंवा डेमो QR वापरू शकता.',
    startCameraBtn: 'कॅमेरा स्कॅनर सुरू करा',
    stopCameraBtn: 'कॅमेरा बंद करा',
    uploadQrPrompt: 'QR कोडची प्रतिमा निवडा (PNG किंवा JPG)',
    uploadQrHint: 'QR तुमच्या फोनवरच वाचला जातो आणि फक्त प्राप्तकर्त्याची माहिती तपासली जाते.',
    pasteRawQrLabel: 'किंवा चाचणीसाठी UPI QR मजकूर पेस्ट करा',
    parseRawQrBtn: 'QR तपशील काढा',
    useDemoQrBtn: 'QR तपासा',
    downloadQrBtn: 'PNG जतन करा',
    reviewTitle: 'काढलेल्या पेमेंट तपशीलांची खात्री करा',
    reviewSubtitle:
      'धोका तपासणीपूर्वी QR कोडमधून मिळालेली प्राप्तकर्त्याची माहिती तपासा.',
    fieldUpiId: 'प्राप्तकर्ता UPI ID',
    fieldDisplayName: 'प्राप्तकर्त्याचे नाव',
    fieldAmount: 'पेमेंट रक्कम',
    fieldNote: 'पेमेंट टीप',
    fieldMerchantCode: 'व्यापारी कोड',
    notProvided: 'QR मध्ये नाही',
    analyzeRiskBtn: 'पेमेंट धोका तपासा',
    backBtn: 'मागे',
    analyzingTitle: 'धोक्याचे संकेत तपासले जात आहेत…',
    analyzingDesc: 'UPI स्वरूप, फसवणुकीचे शब्द आणि उपलब्ध डेमो नोंदी तपासल्या जात आहेत.',
    errorTitle: 'तपासणी पूर्ण होऊ शकली नाही',
    retryBtn: 'पुन्हा प्रयत्न करा',
    offlineBanner:
      'तुम्ही ऑफलाइन आहात किंवा सेवा उपलब्ध नाही. पडताळणीशिवाय घाईने पैसे पाठवू नका.',
    syntheticTag: 'नमुना डेमो डेटा — थेट बँकिंग माहिती नाही',
    reasonsHeading: 'FINOMAL ने हे संकेत का दाखवले',
    checkedHeading: 'तपासलेले संकेत',
    unavailableHeading: 'स्वतंत्र मोडमध्ये अनुपलब्ध',
    modelBaselineLabel: 'धोका विश्लेषण आधार',
    decisionHeading: 'पुढील पाऊल निवडा',
    whatToDoLabel: 'शिफारस केलेली कृती',
    listenBtn: 'ऐका',
    stopListeningBtn: 'आवाज थांबवा',
    cancelPaymentBtn: 'पेमेंट रद्द करा',
    continueToUpiBtn: 'UPI अ‍ॅपवर जा',
    cancelledSuccessMsg:
      'पेमेंट सुरक्षितपणे रद्द केले. कोणतेही पैसे कट झाले नाहीत आणि UPI अ‍ॅप उघडले नाही.',
    handoffModalTitle: 'पैसे देण्यापूर्वी तुमच्या UPI अ‍ॅपमध्ये नाव तपासा',
    handoffModalBody:
      'FINOMAL Shield प्राप्तकर्त्याच्या तपशीलांसह तुमचे UPI अ‍ॅप उघडेल. संपूर्ण नियंत्रण तुमच्याकडे आहे.',
    handoffChecklist1:
      'Google Pay, PhonePe, Paytm किंवा BHIM मध्ये दिसणारे अधिकृत बँक खाते नाव नक्की पहा.',
    handoffChecklist2:
      'तुम्ही पैसे पाठवत आहात याची खात्री करा—पैसे किंवा रिफंड मिळवण्यासाठी कधीही PIN टाकू नका.',
    handoffChecklist3:
      'FINOMAL कधीही तुमचा PIN टाकत नाही, पेमेंट मंजूर करत नाही किंवा बँक बॅलन्स वाचत नाही.',
    confirmOpenUpiBtn: 'UPI पेमेंट लिंक उघडा',
    generatedIntentLabel: 'मानक UPI लिंक',
    handoffPreparedMsg:
      'UPI लिंक तयार आहे. Android फोनवर UPI अ‍ॅप असल्यास खाली टॅप करून उघडता येईल.',
    copyIntentBtn: 'UPI लिंक कॉपी करा',
    copiedLabel: 'कॉपी झाले',
    closeBtn: 'बंद करा',
    settingsTitle: 'भाषा, वाचन व गोपनीयता',
    languageLabel: 'अ‍ॅपची भाषा (सर्व भारतीय भाषा)',
    languageSubtitle: 'इंग्रजी आणि भारतातील सर्व २२ अधिकृत भाषांमध्ये उपलब्ध.',
    textSizeLabel: 'मजकुराचा आकार',
    textSizeStandard: 'सामान्य',
    textSizeLarge: 'मोठा (सोपे वाचन)',
    themeLabel: 'थीम',
    themeLight: 'लाइट (उजेड)',
    themeDark: 'डार्क (गडद)',
    privacyControlsTitle: 'गोपनीयता व डेटा नियंत्रण',
    privacyPolicySummary:
      'FINOMAL Shield फक्त अलीकडील मोजका सारांश जतन करते. UPI PIN, OTP आणि बँक पासवर्ड पूर्णपणे प्रतिबंधित आहेत.',
    storedChecksLabel: 'जतन केलेल्या तपासण्या',
    filterAllLabel: 'सर्व',
    validationInvalidUpi: 'कृपया वैध UPI ID टाका (उदा. shopname@okaxis).',
    validationInvalidAmount: '₹1 ते ₹10,00,000 दरम्यान रक्कम टाका किंवा रिकामे ठेवा.',
    validationNoQrInImage:
      'या प्रतिमेत QR कोड सापडला नाही. कृपया स्पष्ट फोटो निवडा किंवा मजकूर पेस्ट करा.',
    validationInvalidQr: 'हा वैध UPI पेमेंट QR कोड नाही.',
    decisionLabels: {
      pending: 'तपासलेले',
      cancelled: 'सुरक्षित रद्द',
      continued_to_upi: 'UPI अ‍ॅपवर गेले',
    },
    categoryShortLabels: {
      LOW_RISK_INDICATORS: 'कमी धोक्याचे संकेत',
      SUSPICIOUS: 'संशयास्पद',
      HIGH_RISK: 'उच्च धोका',
      UNKNOWN: 'अज्ञात / असत्यापित',
    },
    safetyGuides: [
      {
        id: 'receive-money-myth',
        title: 'पैसे मिळवण्यासाठी कधीही UPI PIN टाकावा लागत नाही',
        summary:
          'फसवणूक करणारे रिफंड किंवा अॅडव्हान्स देतो सांगून QR स्कॅन करायला व PIN टाकायला लावतात.',
        rule: 'UPI PIN टाकल्यास नेहमी तुमच्या खात्यातून पैसे बाहेर जातात.',
      },
      {
        id: 'fake-kyc-support',
        title: 'तातडीच्या KYC किंवा कस्टमर-केअर कॉलपासून सावध रहा',
        summary:
          'बँक किंवा सिम अधिकारी असल्याचे सांगून खाते बंद होण्याची भीती घातली जाते.',
        rule: 'पडताळणीसाठी कधीही पैसे पाठवू नका किंवा स्क्रीन-शेअर अ‍ॅप इन्स्टॉल करू नका.',
      },
      {
        id: 'verify-name-in-app',
        title: 'पैसे देण्यापूर्वी बँकेत नोंदलेले नाव जुळवा',
        summary:
          'दुकानांवरील QR स्टिकर बदललेले असू शकतात किंवा नाव दिशाभूल करणारे असू शकते.',
        rule: 'PIN टाकण्यापूर्वी UPI अ‍ॅपमध्ये दिसणारे खरे बँक नाव नक्की वाचा.',
      },
    ],
    architectureTitle: 'FINOMAL Shield कार्यपद्धती व भविष्यातील UPI जोडणी',
    architectureDesc:
      'FINOMAL Shield वापरकर्ता इंटरफेस आणि धोका विश्लेषण इंजिन वेगळे ठेवते ज्यामुळे अधिकृत बँक डेटा सहज जोडता येतो.',
    roadmapSteps: [
      {
        title: '१. स्वतंत्र पूर्व-पेमेंट साथीदार (सध्याचा)',
        detail:
          'इतर अ‍ॅप्सची स्क्रीन न वाचता सुरक्षित QR स्कॅन आणि UPI ID तपासणीद्वारे कार्य करते.',
      },
      {
        title: '२. अधिकृत फसवणूक माहिती जोडणी',
        detail:
          'भागीदारीनंतर I4C / सायबर गुन्हे फीड व PSP API जोडण्यासाठी सज्ज रचना.',
      },
      {
        title: '३. परवानाधारक बँक व UPI अ‍ॅप सूचना',
        detail:
          'पेमेंट स्क्रीनमध्ये थेट इशाऱ्यासाठी अधिकृत बँक व NPCI परवानगी आवश्यक असते.',
      },
    ],
  },
  risk: {
    categories: {
      LOW_RISK_INDICATORS: {
        headline: 'कमी धोक्याचे संकेत (नमुना डेमो)',
        guidance:
          'उपलब्ध डेमो डेटामध्ये कोणताही धोक्याचा संकेत आढळला नाही. तरीही PIN टाकण्यापूर्वी UPI अ‍ॅपमधील नाव तपासा.',
        safetyReminder:
          'महत्त्वाचे: कमी धोक्याचे संकेत म्हणजे खाते १००% सुरक्षित असल्याची हमी नाही.',
        whatToDo:
          'तुम्ही UPI अ‍ॅपवर जाऊ शकता; PIN टाकण्यापूर्वी बँकेतील नाव नक्की तपासा.',
      },
      SUSPICIOUS: {
        headline: 'संशयास्पद संकेत आढळले',
        guidance:
          'या पेमेंटपूर्वी काही धोक्याची लक्षणे दिसली आहेत. पैसे पाठवण्यापूर्वी परिचित फोन नंबरवर संपर्क साधून खात्री करा.',
        safetyReminder:
          'रिफंड, बक्षीस किंवा आगाऊ रक्कम मिळवण्यासाठी कधीही पैसे पाठवू नका.',
        whatToDo:
          'थांबा आणि पैसे देण्यापूर्वी अधिकृत नंबरवर फोन करून खात्री करा.',
      },
      HIGH_RISK: {
        headline: 'उच्च धोका इशारा — विचार न करता पैसे देऊ नका',
        guidance:
          'उपलब्ध डेटामध्ये फसवणुकीचे तीव्र संकेत सापडले आहेत. हे पेमेंट तात्काळ रद्द करण्याची आमची जोरदार शिफारस आहे.',
        safetyReminder:
          'कोणतीही बँक किंवा सरकारी कार्यालय KYC साठी पैसे पाठवायला किंवा QR स्कॅन करायला सांगत नाही.',
        whatToDo:
          'हे पेमेंट आत्ताच रद्द करा. अजिबात PIN टाकू नका.',
      },
      UNKNOWN: {
        headline: 'अज्ञात / पडताळणी अशक्य',
        guidance:
          'उपलब्ध डेटासेटमध्ये या प्राप्तकर्त्याची नोंद सापडली नाही. पडताळणीशिवाय कोणालाही सुरक्षित मानू नका.',
        safetyReminder:
          'अज्ञात प्राप्तकर्त्याला पैसे पाठवताना विशेष काळजी घ्या आणि अ‍ॅपमधील बँक नाव तपासा.',
        whatToDo:
          'पैसे पाठवण्यापूर्वी समोरच्या व्यक्तीची खात्री स्वतः करा.',
      },
    },
    reasons: {
      LEXICAL_IMPERSONATION_PATTERN: {
        title: 'पेमेंट तपशीलात उच्च धोक्याचे फसवे शब्द आढळले',
        detail: 'UPI ID, नाव किंवा टीपमध्ये फसवणुकीशी संबंधित शब्द ({terms}) आढळले आहेत.',
      },
      LEXICAL_SUSPICIOUS_INDUCEMENT: {
        title: 'टीप किंवा ID मध्ये रिफंड, बक्षीस किंवा घाईचा उल्लेख आहे',
        detail:
          'लक्षात ठेवा: रिफंड किंवा बक्षीस मिळवण्यासाठी कधीही QR स्कॅन करून पैसे पाठवावे लागत नाहीत ({terms}).',
      },
      UNRECOGNIZED_PSP_HANDLE: {
        title: 'असामान्य किंवा अपरिचित UPI अ‍ॅप हँडल',
        detail: '"{handle}" हा हँडल नेहमीच्या भारतीय UPI बँक यादीत नाही.',
      },
      HIGH_VALUE_TRANSFER: {
        title: 'मोठी पेमेंट रक्कम (₹{amount})',
        detail: 'मोठ्या रकमेच्या व्यवहारात जोखीम जास्त असते. पैसे पाठवण्यापूर्वी फोनवर खात्री करा.',
      },
      SYNTHETIC_DEMO_NORMAL_PROFILE: {
        title: 'नमुना डेमो सूचीत सामान्य प्रोफाइल',
        detail: 'शून्य डेमो फसवणूक तक्रारी असलेल्या सामान्य प्रोफाइलशी जुळते.',
      },
      SYNTHETIC_DEMO_SUSPICIOUS_REPORTS: {
        title: 'डेमो सूचीत {count} नमुना फसवणूक तक्रारी',
        detail: 'डेमो डेटासेटमध्ये या पत्त्यावर {count} संशयास्पद तक्रारी नोंदवल्या आहेत.',
      },
      SYNTHETIC_DEMO_HIGH_RISK_REPORTS: {
        title: 'डेमो सूचीत {count} नमुना फसवणूक तक्रारी',
        detail: 'उच्च धोका फसवणुकीशी संबंधित {count} नमुना तक्रारी या पत्त्यावर आहेत.',
      },
      RECIPIENT_NOT_IN_DATASET: {
        title: 'उपलब्ध डेमो डेटासेटमध्ये प्राप्तकर्ता सापडला नाही',
        detail: 'या UPI ID ची अधिकृत नोंद नाही. इशारा नसणे म्हणजे सुरक्षित असल्याची हमी नाही.',
      },
    },
    indicators: {
      upi_syntax: {
        name: 'UPI ID रचना व बँक हँडल तपासणी',
        ok: 'वैध UPI रचना आणि परिचित बँक हँडल.',
        uncommon: 'वैध रचना, परंतु अपरिचित बँक हँडल.',
      },
      lexical_scam_rules: {
        name: 'नियम-आधारित फसवणूक शब्द तपासणी',
        flagged: 'फसवणूक किंवा आमिष दाखवणारे शब्द आढळले.',
        clean: 'कोणतेही ज्ञात फसवणूक शब्द आढळले नाहीत.',
      },
      demo_registry: {
        name: 'नमुना डेमो तक्रार नोंदवही',
        unavailable: 'डेमो नोंदवही तात्पुरती अनुपलब्ध.',
        matched: 'डेमो नोंद आढळली ({count} नमुना तक्रारी).',
        notListed: 'डेमो नोंदवहीत नोंद नाही.',
      },
      live_npci_name: {
        name: 'थेट बँक-सत्यापित खातेदाराचे नाव',
        summary: 'यासाठी अधिकृत PSP/NPCI जोडणी आवश्यक आहे. कृपया UPI अ‍ॅपमध्ये नाव तपासा.',
      },
      live_i4c_telemetry: {
        name: 'थेट राष्ट्रीय सायबर गुन्हे व बँक डेटा',
        summary: 'हा डेमो केवळ नमुना डेटा वापरतो; थेट बँक डेटाबेसशी जोडलेला नाही.',
      },
    },
    calibrationNotice: 'हे संकेत नमुना डेमो नियमांवर आधारित आहेत, थेट बँकिंग दरांवर नाहीत.',
    demoCases: {
      'demo-normal-tiffin': {
        label: 'सामान्य दुकान QR (डेमो)',
        description: 'अन्नपूर्णा टिफिन सेंटर — ₹120 नाश्ता पेमेंट',
      },
      'demo-suspicious-refund': {
        label: 'संशयास्पद रिफंड QR (डेमो)',
        description: 'कस्टमर रिफंड डेस्क — "रिफंड तपासणी" साठी ₹1,999 मागतो',
      },
      'demo-high-risk-kyc': {
        label: 'उच्च धोका KYC फसवणूक QR (डेमो)',
        description: 'तातडीचे KYC अपडेट — ₹4,999 चे सापळा प्रकरण',
      },
      'demo-unknown-recipient': {
        label: 'अज्ञात / नवीन प्राप्तकर्ता (डेमो)',
        description: 'डेमो नोंदवहीत नसलेला नवीन प्राप्तकर्ता',
      },
    },
  },
};

export const NE_LOCALE: FullLocalePack = {
  ui: {
    brandName: 'FINOMAL Shield',
    navHome: 'गृहपृष्ठ',
    navHistory: 'इतिहास',
    navSafety: 'सुरक्षा गाइड',
    navSafetyShort: 'सुरक्षा',
    navSettings: 'सेटिङहरू',
    scanQrCta: 'UPI QR स्क्यान गर्नुहोस्',
    changeLanguageBtn: 'भाषा',
    languagePickerTitle: 'आफ्नो भाषा छान्नुहोस्',
    languageSearchPlaceholder: 'भाषा खोज्नुहोस् (जस्तै नेपाली, हिन्दी, தமிழ்)...',
    popularLanguagesLabel: 'लोकप्रिय भाषाहरू',
    allLanguagesLabel: 'भारतका सबै २२ आधिकारिक भाषा र अङ्ग्रेजी',
    noLanguagesFound: 'मिल्दो भाषा भेटिएन। कृपया अर्को नाम टाइप गर्नुहोस्।',
    heroTitle: 'पैसा पठाउनुअघि कुनै पनि UPI प्राप्तकर्ता जाँच गर्नुहोस्',
    heroSubtitle:
      'पसलको QR कोड स्क्यान गर्नुहोस् वा UPI ID लेख्नुहोस्। सरल भाषामा जोखिम सङ्केत बुझ्नुहोस् र सुरक्षित निर्णय लिनुहोस्।',
    privacyLine:
      'सुरक्षा ग्यारेन्टी: FINOMAL Shield ले कहिल्यै तपाईंको UPI PIN, OTP, कार्ड CVV वा बैंक पासवर्ड माग्दैन।',
    demoNoticeBanner:
      'डेमो मोड सक्रिय: हालको जाँचमा स्पष्ट नमुना डेमो डेटा प्रयोग गरिएको छ, प्रत्यक्ष बैंक वा NPCI डेटा होइन।',
    howItWorksTitle: 'भुक्तानी गर्नुअघि ३ सरल चरणहरू',
    step1Short: '१. QR स्क्यान / UPI ID',
    step2Short: '२. नाम र रकम जाँच',
    step3Short: '३. जोखिम हेर्नुहोस्',
    manualCheckTitle: 'UPI ID सिधै जाँच गर्नुहोस्',
    manualUpiLabel: 'प्राप्तकर्ताको UPI ID',
    manualUpiPlaceholder: 'उदा. annapoorna.tiffin@okaxis',
    pasteUpiBtn: 'पेस्ट',
    pasteErrorMsg: 'क्लिपबोर्ड पढ्न सकिएन। कृपया बक्समा सिधै टाइप गर्नुहोस्।',
    manualAmountLabel: 'रकम (ऐच्छिक - INR)',
    manualAmountPlaceholder: 'उदा. 500',
    checkUpiBtn: 'UPI ID जाँच गर्नुहोस्',
    quickDemoLabel: 'डेमो उदाहरणहरू:',
    recentHistoryTitle: 'हालैका जाँचहरू',
    viewAllHistory: 'सबै इतिहास हेर्नुहोस्',
    clearHistoryBtn: 'इतिहास मेटाउनुहोस्',
    emptyHistoryTitle: 'अहिलेसम्म कुनै जाँच छैन',
    emptyHistoryDesc:
      'माथिको QR स्क्यानर वा UPI ID जाँच प्रयोग गर्नुहोस्। तपाईंको इतिहास निजी रहन्छ।',
    safetyHighlightsTitle: 'महत्त्वपूर्ण UPI सुरक्षा बानीहरू',
    scannerTitle: 'UPI QR कोड स्क्यान वा अपलोड गर्नुहोस्',
    scannerTabCamera: 'क्यामेरा स्क्यान',
    scannerTabUpload: 'तस्बिर अपलोड / पाठ',
    scannerTabDemo: 'डेमो QR केसहरू',
    cameraUnavailableMsg:
      'क्यामेरा उपलब्ध छैन वा अनुमति अस्वीकार गरियो। QR तस्बिर अपलोड गर्नुहोस् वा डेमो QR चलाउनुहोस्।',
    startCameraBtn: 'क्यामेरा सुरु गर्नुहोस्',
    stopCameraBtn: 'क्यामेरा रोक्नुहोस्',
    uploadQrPrompt: 'QR कोडको तस्बिर छान्नुहोस् (PNG / JPG)',
    uploadQrHint: 'QR तपाईंको यन्त्रमै पढिन्छ र प्राप्तकर्ताको विवरण मात्र जाँचका लागि पठाइन्छ।',
    pasteRawQrLabel: 'वा परीक्षणका लागि UPI QR पाठ पेस्ट गर्नुहोस्',
    parseRawQrBtn: 'QR विवरण निकाल्नुहोस्',
    useDemoQrBtn: 'QR जाँच गर्नुहोस्',
    downloadQrBtn: 'PNG सुरक्षित गर्नुहोस्',
    reviewTitle: 'निकालिएको भुक्तानी विवरण पुष्टि गर्नुहोस्',
    reviewSubtitle: 'जोखिम जाँच गर्नुअघि QR बाट प्राप्त विवरण ध्यानपूर्वक जाँच्नुहोस्।',
    fieldUpiId: 'प्राप्तकर्ता UPI ID',
    fieldDisplayName: 'प्राप्तकर्ताको नाम',
    fieldAmount: 'भुक्तानी रकम',
    fieldNote: 'भुक्तानी टिप्पणी',
    fieldMerchantCode: 'व्यापारी कोड',
    notProvided: 'QR मा छैन',
    analyzeRiskBtn: 'भुक्तानी जोखिम विश्लेषण गर्नुहोस्',
    backBtn: 'पछाडि',
    analyzingTitle: 'जोखिम सङ्केतहरू जाँच हुँदैछन्…',
    analyzingDesc: 'UPI ढाँचा, ठगी शब्दहरू र उपलब्ध डेमो रेकर्ड जाँच गरिँदैछ।',
    errorTitle: 'जोखिम जाँच पूरा हुन सकेन',
    retryBtn: 'फेरि प्रयास गर्नुहोस्',
    offlineBanner:
      'तपाईं अफलाइन हुनुहुन्छ वा सेवा उपलब्ध छैन। जाँच बिना हतारमा पैसा नपठाउनुहोस्।',
    syntheticTag: 'नमुना डेमो डेटा — प्रत्यक्ष बैंक जानकारी होइन',
    reasonsHeading: 'FINOMAL ले यी सङ्केत किन देखायो',
    checkedHeading: 'जाँच गरिएका सङ्केतहरू',
    unavailableHeading: 'स्ट्यान्डअलोन मोडमा अनुपलब्ध',
    modelBaselineLabel: 'जोखिम इन्जिन आधार',
    decisionHeading: 'अर्को कदम छान्नुहोस्',
    whatToDoLabel: 'सुझाव गरिएको कदम',
    listenBtn: 'सुन्नुहोस्',
    stopListeningBtn: 'अडियो रोक्नुहोस्',
    cancelPaymentBtn: 'भुक्तानी रद्द गर्नुहोस्',
    continueToUpiBtn: 'UPI एपमा जानुहोस्',
    cancelledSuccessMsg: 'भुक्तानी सुरक्षित रूपमा रद्द गरियो। कुनै पैसा काटिएन।',
    handoffModalTitle: 'भुक्तानी गर्नुअघि UPI एपमा नाम जाँच गर्नुहोस्',
    handoffModalBody:
      'FINOMAL Shield ले प्राप्तकर्ताको विवरणसहित तपाईंको UPI एप खोल्नेछ। पूर्ण नियन्त्रण तपाईंसँग छ।',
    handoffChecklist1:
      'Google Pay, PhonePe, Paytm वा BHIM मा देखिने प्रमाणित बैंक खाताको नाम हेर्नुहोस्।',
    handoffChecklist2:
      'पैसा पठाउँदै हुनुहुन्छ भनी निश्चित गर्नुहोस्—पैसा वा रिफन्ड पाउन कहिल्यै PIN नहाल्नुहोस्।',
    handoffChecklist3:
      'FINOMAL ले कहिल्यै PIN हाल्दैन, भुक्तानी स्वीकृत गर्दैन वा बैंक ब्यालेन्स हेर्दैन।',
    confirmOpenUpiBtn: 'UPI लिङ्क खोल्नुहोस्',
    generatedIntentLabel: 'मानक UPI लिङ्क',
    handoffPreparedMsg:
      'UPI लिङ्क तयार भयो। Android फोनमा UPI एप भएमा तल ट्याप गर्दा खुल्नेछ।',
    copyIntentBtn: 'लिङ्क प्रतिलिपि गर्नुहोस्',
    copiedLabel: 'प्रतिलिपि भयो',
    closeBtn: 'बन्द गर्नुहोस्',
    settingsTitle: 'भाषा, पढाइ र गोपनीयता',
    languageLabel: 'एप भाषा (सबै भारतीय भाषाहरू)',
    languageSubtitle: 'अङ्ग्रेजी र भारतका सबै २२ अनुसूचित भाषामा उपलब्ध।',
    textSizeLabel: 'अक्षरको आकार',
    textSizeStandard: 'सामान्य',
    textSizeLarge: 'ठूलो (सजिलो पढाइ)',
    themeLabel: 'स्क्रिन थिम',
    themeLight: 'उज्यालो (Light)',
    themeDark: 'अँध्यारो (Dark)',
    privacyControlsTitle: 'गोपनीयता र डेटा नियन्त्रण',
    privacyPolicySummary:
      'FINOMAL Shield ले हालैका न्यूनतम सारांश मात्र राख्छ। UPI PIN, OTP र पासवर्ड कहिल्यै भण्डारण गरिँदैन।',
    storedChecksLabel: 'सुरक्षित जाँचहरू',
    filterAllLabel: 'सबै',
    validationInvalidUpi: 'कृपया सही UPI ID लेख्नुहोस् (उदा. shopname@okaxis)।',
    validationInvalidAmount: '₹1 देखि ₹10,00,000 भित्र रकम लेख्नुहोस् वा खाली छोड्नुहोस्।',
    validationNoQrInImage: 'यस तस्बिरमा QR कोड भेटिएन। स्पष्ट तस्बिर छान्नुहोस्।',
    validationInvalidQr: 'यो मान्य UPI भुक्तानी QR कोड होइन।',
    decisionLabels: {
      pending: 'समीक्षित',
      cancelled: 'सुरक्षित रद्द',
      continued_to_upi: 'UPI एपमा गएको',
    },
    categoryShortLabels: {
      LOW_RISK_INDICATORS: 'कम जोखिम सङ्केत',
      SUSPICIOUS: 'शङ्कास्पद',
      HIGH_RISK: 'उच्च जोखिम',
      UNKNOWN: 'अज्ञात / असत्यापित',
    },
    safetyGuides: [
      {
        id: 'receive-money-myth',
        title: 'पैसा पाउन कहिल्यै UPI PIN हाल्नु पर्दैन',
        summary: 'ठगहरूले रिफंड पठाउने बहाना बनाई QR स्क्यान र PIN हाल्न लगाउँछन्।',
        rule: 'UPI PIN हाल्दा सधैँ तपाईंको खाताबाट पैसा बाहिर जान्छ।',
      },
      {
        id: 'fake-kyc-support',
        title: 'अति जरुरी KYC वा कस्टमर केयर कलबाट सावधान रहनुहोस्',
        summary: 'बैंक वा टेलिकम कर्मचारी बनेर खाता बन्द हुने डर देखाइन्छ।',
        rule: 'प्रमाणीकरणका लागि पैसा नपठाउनुहोस् र स्क्रिन-सेयरिङ एप नराख्नुहोस्।',
      },
      {
        id: 'verify-name-in-app',
        title: 'पैसा तिर्नुअघि बैंकमा दर्ता भएको नाम मिलाउनुहोस्',
        summary: 'पसलको QR स्टिकर बदलिएको वा नाम भ्रामक हुन सक्छ।',
        rule: 'PIN हाल्नुअघि UPI एपमा देखिने वास्तविक बैंक नाम पढ्नुहोस्।',
      },
    ],
    architectureTitle: 'FINOMAL Shield कार्यप्रणाली र भविष्यको UPI एकीकरण',
    architectureDesc:
      'UI र जोखिम इन्जिन अलग भएकाले आधिकारिक बैंक तथा साइबर सुरक्षा डेटा सजिलै जोड्न सकिन्छ।',
    roadmapSteps: [
      {
        title: '१. स्वतन्त्र पूर्व-भुक्तानी साथी (हाल)',
        detail: 'अन्य एप नपढी सुरक्षित QR स्क्यान र UPI ID जाँचमार्फत चल्छ।',
      },
      {
        title: '२. आधिकारिक ठगी सूचना एकीकरण',
        detail: 'साझेदारीपछि I4C र PSP API सँग जोडिन तयार संरचना।',
      },
      {
        title: '३. बैंक व UPI एप भित्र चेतावनी',
        detail: 'प्रत्यक्ष चेतावनीका लागि औपचारिक NPCI र बैंक अनुमति आवश्यक हुन्छ।',
      },
    ],
  },
  risk: {
    categories: {
      LOW_RISK_INDICATORS: {
        headline: 'कम जोखिम सङ्केत (नमुना डेमो)',
        guidance:
          'उपलब्ध डेमो डेटामा चेतावनी भेटिएन। तैपनि PIN हाल्नुअघि UPI एपमा नाम जाँच गर्नुहोस्।',
        safetyReminder: 'महत्त्वपूर्ण: कम जोखिम सङ्केतले खाता १००% सुरक्षित छ भन्ने ग्यारेन्टी दिँदैन।',
        whatToDo: 'UPI एपमा जान सक्नुहुन्छ, तर PIN हाल्नुअघि बैंकको नाम पक्का गर्नुहोस्।',
      },
      SUSPICIOUS: {
        headline: 'शङ्कास्पद सङ्केत फेला परे',
        guidance:
          'भुक्तानीअघि चेतावनीका लक्षण देखिएका छन्। पैसा पठाउनुअघि परिचित नम्बरमा फोन गरी पक्का गर्नुहोस्।',
        safetyReminder: 'रिफंड वा पुरस्कार पाउन कहिल्यै पैसा नतिर्नुहोस्।',
        whatToDo: 'रोकिनुहोस् र आधिकारिक फोन नम्बरमा सोधेर मात्र भुक्तानी गर्नुहोस्।',
      },
      HIGH_RISK: {
        headline: 'उच्च जोखिम चेतावनी — नजाँची पैसा नपठाउनुहोस्',
        guidance:
          'उपलब्ध डेटामा ठगीका कडा सङ्केत भेटिएका छन्। यो भुक्तानी तुरुन्त रद्द गर्न सिफारिस गरिन्छ।',
        safetyReminder: 'कुनै बैंक वा सरकारी कार्यालयले KYC का लागि पैसा माग्दैन।',
        whatToDo: 'अहिले नै भुक्तानी रद्द गर्नुहोस्। PIN नहाल्नुहोस्।',
      },
      UNKNOWN: {
        headline: 'अज्ञात / प्रमाणित गर्न सकिएन',
        guidance:
          'उपलब्ध डेटासेटमा प्राप्तकर्ताको रेकर्ड भेटिएन। प्रमाणित नभएकालाई सुरक्षित नमान्नुहोस्।',
        safetyReminder: 'नयाँ प्राप्तकर्तालाई पैसा पठाउँदा UPI एपमा नाम राम्ररी जाँच्नुहोस्।',
        whatToDo: 'पैसा पठाउनुअघि प्राप्तकर्ता को हो भनी व्यक्तिगत रूपमा पक्का गर्नुहोस्।',
      },
    },
    reasons: {
      LEXICAL_IMPERSONATION_PATTERN: {
        title: 'विवरणमा उच्च जोखिम ठगी शब्दहरू भेटिए',
        detail: 'UPI ID, नाम वा नोटमा ठगीका शब्दहरू ({terms}) पाइएका छन्।',
      },
      LEXICAL_SUSPICIOUS_INDUCEMENT: {
        title: 'नोट वा ID मा रिफंड, इनाम वा हतार उल्लेख छ',
        detail: 'सम्झनुहोस्: रिफंड वा पुरस्कार पाउन QR स्क्यान गरी पैसा पठाउनु पर्दैन ({terms})।',
      },
      UNRECOGNIZED_PSP_HANDLE: {
        title: 'असामान्य वा अपरिचित UPI ह्यान्डल',
        detail: '"{handle}" सामान्य भारतीय UPI बैंक ह्यान्डल सूचीमा छैन।',
      },
      HIGH_VALUE_TRANSFER: {
        title: 'ठूलो भुक्तानी रकम (₹{amount})',
        detail: 'ठूलो रकम पठाउनुअघि भरपर्दो फोन कलबाट पुष्टि गर्नुहोस्।',
      },
      SYNTHETIC_DEMO_NORMAL_PROFILE: {
        title: 'डेमो सूचीमा सामान्य प्रोफाइल',
        detail: 'शून्य डेमो ठगी उजुरी भएको सामान्य प्रोफाइलसँग मेल खान्छ।',
      },
      SYNTHETIC_DEMO_SUSPICIOUS_REPORTS: {
        title: 'डेमो सूचीमा {count} नमुना ठगी उजुरीहरू',
        detail: 'डेमो डेटासेटमा यस ठेगानाविरुद्ध {count} शङ्कास्पद उजुरी छन्।',
      },
      SYNTHETIC_DEMO_HIGH_RISK_REPORTS: {
        title: 'डेमो सूचीमा {count} नमुना ठगी उजुरीहरू',
        detail: 'उच्च जोखिम ठगीसँग सम्बन्धित {count} नमुना उजुरीहरू दर्ता छन्।',
      },
      RECIPIENT_NOT_IN_DATASET: {
        title: 'डेमो डेटासेटमा प्राप्तकर्ता भेटिएन',
        detail: 'यो UPI ID को रेकर्ड छैन। चेतावनी नहुनुको अर्थ सुरक्षित हुनु होइन।',
      },
    },
    indicators: {
      upi_syntax: {
        name: 'UPI ID ढाँचा र बैंक ह्यान्डल जाँच',
        ok: 'मान्य UPI ढाँचा र परिचित बैंक ह्यान्डल।',
        uncommon: 'मान्य ढाँचा, तर अपरिचित बैंक ह्यान्डल।',
      },
      lexical_scam_rules: {
        name: 'नियम-आधारित ठगी शब्द जाँच',
        flagged: 'ठगी वा प्रलोभन देखाउने शब्द भेटिए।',
        clean: 'कुनै ज्ञात ठगी शब्द भेटिएन।',
      },
      demo_registry: {
        name: 'नमुना डेमो उजुरी दर्ता',
        unavailable: 'डेमो दर्ता अस्थायी रूपमा अनुपलब्ध।',
        matched: 'डेमो रेकर्ड भेटियो ({count} उजुरी)।',
        notListed: 'डेमो दर्तामा सूचीकृत छैन।',
      },
      live_npci_name: {
        name: 'प्रत्यक्ष बैंक-प्रमाणित खातावालाको नाम',
        summary: 'यसका लागि अधिकृत PSP/NPCI साझेदारी चाहिन्छ। कृपया UPI एपमा नाम हेर्नुहोस्।',
      },
      live_i4c_telemetry: {
        name: 'प्रत्यक्ष साइबर अपराध र बैंक डेटा',
        summary: 'यो डेमोले नमुना डेटा मात्र प्रयोग गर्छ; प्रत्यक्ष बैंक डेटाबेससँग जोडिएको छैन।',
      },
    },
    calibrationNotice: 'यी सङ्केतहरू नमुना डेमो नियममा आधारित छन्, प्रत्यक्ष बैंक दरमा होइनन्।',
    demoCases: {
      'demo-normal-tiffin': {
        label: 'सामान्य पसल QR (डेमो)',
        description: 'अन्नपूर्णा टिफिन सेन्टर — ₹120 खाजा भुक्तानी',
      },
      'demo-suspicious-refund': {
        label: 'शङ्कास्पद रिफंड QR (डेमो)',
        description: 'कस्टमर रिफंड डेस्क — रिफंड जाँचका लागि ₹1,999 माग्छ',
      },
      'demo-high-risk-kyc': {
        label: 'उच्च जोखिम KYC ठगी QR (डेमो)',
        description: 'अति जरुरी KYC अपडेट — ₹4,999 को ठगी जाल',
      },
      'demo-unknown-recipient': {
        label: 'अज्ञात / नयाँ प्राप्तकर्ता (डेमो)',
        description: 'डेमो दर्तामा नभएको नयाँ प्राप्तकर्ता',
      },
    },
  },
};

export const SA_LOCALE: FullLocalePack = {
  ui: {
    brandName: 'FINOMAL Shield',
    navHome: 'मुख्यम्',
    navHistory: 'इतिहासः',
    navSafety: 'सुरक्षा-निर्देशः',
    navSafetyShort: 'सुरक्षा',
    navSettings: 'विन्यासः',
    scanQrCta: 'UPI QR वीक्षणम्',
    changeLanguageBtn: 'भाषा',
    languagePickerTitle: 'स्वभाषां चिनुत',
    languageSearchPlaceholder: 'भाषाम् अन्विषतु (यथा संस्कृतम्, हिन्दी, தமிழ்)...',
    popularLanguagesLabel: 'प्रमुख-भाषाः',
    allLanguagesLabel: 'सर्वाः २२ भारतीय-राजभाषाः आङ्ग्लभाषा च',
    noLanguagesFound: 'सदृशी भाषा न प्राप्ता। कृपया अन्यन् नाम लिखतु।',
    heroTitle: 'धनप्रेषणात् पूर्वं UPI प्रापकं परीक्षताम्',
    heroSubtitle:
      'आपणस्य QR संकेतं पठतु अथवा UPI संकेतपतं लिखतु। सरलभाषया अपायसूचनाः ज्ञात्वा सुरक्षितं निर्णयं कुरुत।',
    privacyLine:
      'सुरक्षा-प्रतिज्ञा: FINOMAL Shield कदापि भवतः UPI PIN, OTP, पत्र-CVV वा बैंक-गुप्तशब्दं न पृच्छति।',
    demoNoticeBanner:
      'प्रदर्शन-विधिः सक्रियः: अधुना परीक्षणाय केवलं कृत्रिम-नमुनादत्तांशः उपयुज्यते, न तु प्रत्यक्ष-बैंकदत्तांशः।',
    howItWorksTitle: 'दानात् पूर्वं ३ सरल-सोपानानि',
    step1Short: '१. QR पठनं वा UPI पत्ता',
    step2Short: '२. नाम-धनराशि-परीक्षणम्',
    step3Short: '३. अपाय-सूचना-निर्णयः',
    manualCheckTitle: 'UPI पत्तां साक्षात् परीक्षताम्',
    manualUpiLabel: 'प्रापकस्य UPI पत्ता',
    manualUpiPlaceholder: 'उदा. annapoorna.tiffin@okaxis',
    pasteUpiBtn: 'स्थापयतु',
    pasteErrorMsg: 'स्मृतिपटलं पठितुं न शक्यते। कृपया साक्षात् लिखतु।',
    manualAmountLabel: 'धनराशिः (ऐच्छिकः - INR)',
    manualAmountPlaceholder: 'उदा. 500',
    checkUpiBtn: 'UPI पत्तां परीक्षताम्',
    quickDemoLabel: 'नमुना-परीक्षणानि:',
    recentHistoryTitle: 'नूतन-परीक्षणानि',
    viewAllHistory: 'सर्वम् इतिहासम्',
    clearHistoryBtn: 'इतिहासं मार्जयतु',
    emptyHistoryTitle: 'अद्यावधि न किमपि परीक्षणम्',
    emptyHistoryDesc:
      'उपरि QR पठनं वा UPI परीक्षणम् उपयुङ्क्ष्व। भवतः इतिहासः गोपनीयः तिष्ठति।',
    safetyHighlightsTitle: 'मुख्य-UPI-सुरक्षा-नियमाः',
    scannerTitle: 'UPI QR संकेतं पठतु वा आरोपयतु',
    scannerTabCamera: 'कैमरा-पठनम्',
    scannerTabUpload: 'चित्रम् / पाठः',
    scannerTabDemo: 'नमुना-QR-प्रकरणानि',
    cameraUnavailableMsg:
      'कैमरा न लभ्यते वा अनुमतिः निषिद्धा। QR चित्रम् आरोपयतु अथवा नमुना-QR उपयुङ्क्ष्व।',
    startCameraBtn: 'कैमरां आरभताम्',
    stopCameraBtn: 'कैमरां स्थगयतु',
    uploadQrPrompt: 'QR चित्रं चिनुत (PNG / JPG)',
    uploadQrHint: 'भवतः यन्त्रे एव QR पठ्यते, केवलं प्रापकविवरणं परीक्षायै प्रेष्यते।',
    pasteRawQrLabel: 'अथवा परीक्षणाय UPI QR पाठं स्थापयतु',
    parseRawQrBtn: 'QR विवरणं निष्कासयतु',
    useDemoQrBtn: 'QR परीक्षताम्',
    downloadQrBtn: 'PNG रक्षतु',
    reviewTitle: 'निष्कासित-भुगतान-विवरणं पश्यतु',
    reviewSubtitle: 'अपायपरीक्षणात् पूर्वं QR संकेतात् प्राप्तं विवरणं सुनिश्चितं कुरुत।',
    fieldUpiId: 'प्रापक-UPI-पत्ता',
    fieldDisplayName: 'प्रापक-नाम',
    fieldAmount: 'धनराशिः',
    fieldNote: 'टिप्पणी',
    fieldMerchantCode: 'वणिक्-संकेतः',
    notProvided: 'QR मध्ये नास्ति',
    analyzeRiskBtn: 'अपाय-लक्षणानि परीक्षताम्',
    backBtn: 'पृष्ठतः',
    analyzingTitle: 'अपाय-लक्षणानि विश्लिष्यन्ते…',
    analyzingDesc: 'UPI स्वरूपं, वञ्चना-शब्दाः, नमुना-दत्तांशः च परीक्ष्यन्ते।',
    errorTitle: 'परीक्षणं पूर्णं कर्तुं न शक्यते',
    retryBtn: 'पुनः प्रयतताम्',
    offlineBanner:
      'अन्तर्जाल-सम्पर्कः नास्ति वा सेवा अनुपलब्धा। सत्यापनं विना त्वरया धनं मा प्रेषयतु।',
    syntheticTag: 'कृत्रिम-नमुना-दत्तांशः — प्रत्यक्ष-बैंकसूचना न',
    reasonsHeading: 'एते संकेताः किमर्थं दर्शिताः',
    checkedHeading: 'परीक्षित-संकेताः',
    unavailableHeading: 'अस्मिन् विधौ अनुपलब्धम्',
    modelBaselineLabel: 'परीक्षण-आधारः',
    decisionHeading: 'अग्रिमं सोपानं चिनुत',
    whatToDoLabel: 'परामृष्टं कार्यम्',
    listenBtn: 'शृणुत',
    stopListeningBtn: 'ध्वनिं स्थगयतु',
    cancelPaymentBtn: 'भुगतानं निरस्यतु',
    continueToUpiBtn: 'UPI तन्त्रांशं गच्छतु',
    cancelledSuccessMsg: 'भुगतानं सुरक्षिततया निरस्तम्। न किमपि धनं प्रेषितम्।',
    handoffModalTitle: 'दानात् पूर्वं स्व-UPI-तन्त्रांशे नाम परीक्षताम्',
    handoffModalBody:
      'FINOMAL Shield प्रापकविवरणेन सह भवतः UPI तन्त्रांशं उद्घाटयिष्यति। पूर्णं नियन्त्रणं भवतः हस्ते अस्ति।',
    handoffChecklist1:
      'Google Pay, PhonePe, Paytm वा BHIM मध्ये दर्शितं प्रमाणितं बैंकनाम पश्यतु।',
    handoffChecklist2:
      'भवान् धनं प्रेषयति इति निश्चितं कुरुत—धनप्राप्तये कदापि PIN मा लिखतु।',
    handoffChecklist3:
      'FINOMAL कदापि भवतः PIN न लिखति, धनं न प्रेषयति वा बैंकशेषं न पठति।',
    confirmOpenUpiBtn: 'UPI-शृङ्खलाम् उद्घाटयतु',
    generatedIntentLabel: 'मानक-UPI-शृङ्खला',
    handoffPreparedMsg:
      'UPI शृङ्खला सज्जा। Android यन्त्रे UPI तन्त्रांशे सति अधः स्पर्शेन उद्घाट्यते।',
    copyIntentBtn: 'शृङ्खलां प्रतिलिप्यताम्',
    copiedLabel: 'प्रतिलिपितम्',
    closeBtn: 'पिदधातु',
    settingsTitle: 'भाषा, पठनं गोपनीयता च',
    languageLabel: 'तन्त्रांश-भाषा (सर्वाः भारतीय-भाषाः)',
    languageSubtitle: 'आङ्ग्लभाषायां भारतस्य सर्वासु २२ राजभाषासु च उपलब्धम्।',
    textSizeLabel: 'अक्षर-परिमाणम्',
    textSizeStandard: 'सामान्यम्',
    textSizeLarge: 'बृहत् (सरल-पठनम्)',
    themeLabel: 'दृश्य-शैली',
    themeLight: 'प्रकाशा (Light)',
    themeDark: 'तमाः (Dark)',
    privacyControlsTitle: 'गोपनीयता-नियन्त्रणम्',
    privacyPolicySummary:
      'FINOMAL Shield केवलं लघु-सारांशं रक्षति। UPI PIN, OTP, गुप्तशब्दाः च कदापि न संगृह्यन्ते।',
    storedChecksLabel: 'रक्षित-परीक्षणानि',
    filterAllLabel: 'सर्वाणि',
    validationInvalidUpi: 'कृपया समीचीनां UPI पत्तां लिखतु (उदा. shopname@okaxis)।',
    validationInvalidAmount: '₹1 तः ₹10,00,000 मध्ये राशिं लिखतु वा रिक्तं त्यजतु।',
    validationNoQrInImage: 'अस्मिन् चित्रे QR संकेतः न लब्धः। स्पष्टं चित्रं चिनुत।',
    validationInvalidQr: 'एषः मान्यः UPI QR संकेतः नास्ति।',
    decisionLabels: {
      pending: 'समीक्षितम्',
      cancelled: 'सुरक्षित-निरस्तम्',
      continued_to_upi: 'UPI तन्त्रांशं गतम्',
    },
    categoryShortLabels: {
      LOW_RISK_INDICATORS: 'न्यून-अपाय-संकेताः',
      SUSPICIOUS: 'सन्दिग्धम्',
      HIGH_RISK: 'अत्यन्त-अपायः',
      UNKNOWN: 'अज्ञातम् / असत्यापितम्',
    },
    safetyGuides: [
      {
        id: 'receive-money-myth',
        title: 'धनप्राप्तये कदापि UPI PIN न आवश्यकः',
        summary: 'वञ्चकाः प्रतिदानस्य नाम्ना QR पठितुं PIN लेखितुं च वदन्ति।',
        rule: 'UPI PIN लेखनेन सर्वदा भवतः कोषात् धनं निर्गच्छति।',
      },
      {
        id: 'fake-kyc-support',
        title: 'त्वरित-KYC-आह्वानेभ्यः सावधानाः भवन्तु',
        summary: 'प्रतारकाः बैंक-अधिकारिणः इव भाषमाणाः कोष-अवरोधस्य भयं जनयन्ति।',
        rule: 'सत्यापनाय धनं मा प्रेषयतु, पटल-सहभागि-तन्त्रांशं मा स्थापयतु।',
      },
      {
        id: 'verify-name-in-app',
        title: 'दानात् पूर्वं बैंक-पञ्जीकृतं नाम पश्यतु',
        summary: 'आपणेषु QR पत्राणि परिवर्तितानि भवितुम् अर्हन्ति।',
        rule: 'PIN लेखनात् पूर्वं स्व-UPI-तन्त्रांशे सत्यं बैंकनाम पठतु।',
      },
    ],
    architectureTitle: 'FINOMAL Shield कार्यपद्धतिः भविष्यत्-संयोजनं च',
    architectureDesc:
      'अत्र दृश्यभागः अपाय-विश्लेषण-यन्त्रात् पृथक् रचितः येन अधिकृत-बैंक-दत्तांशः सरलतया योजयितुं शक्यते।',
    roadmapSteps: [
      {
        title: '१. स्वतन्त्र-सहायकः (वर्तमानः)',
        detail: 'अन्य-तन्त्रांशानां अतिक्रमणं विना QR पठनेन UPI परीक्षणेन च कार्यं करोति।',
      },
      {
        title: '२. अधिकृत-वञ्चना-सूचना-संयोजनम्',
        detail: 'सहमतेः अनन्तरं I4C तथा बैंक-API संयोजनाय सज्जम्।',
      },
      {
        title: '३. बैंक-UPI-तन्त्रांश-अन्तःसूचना',
        detail: 'प्रत्यक्ष-चेतावनायै औपचारिक-NPCI-बैंक-अनुमतिः आवश्यकी।',
      },
    ],
  },
  risk: {
    categories: {
      LOW_RISK_INDICATORS: {
        headline: 'न्यून-अपाय-संकेताः (नमुना-दत्तांशः)',
        guidance:
          'उपलब्ध-दत्तांशे कोऽपि अपायसंकेतः न लब्धः। तथापि PIN लेखनात् पूर्वं स्व-UPI-तन्त्रांशे नाम परीक्षताम्।',
        safetyReminder:
          'महत्त्वपूर्णम्: न्यून-अपाय-संकेतः खातेः १००% सुरक्षायाः प्रतिभूतिः नास्ति।',
        whatToDo: 'UPI तन्त्रांशं गन्तुं शक्नुथ, किन्तु PIN लेखनात् पूर्वं नाम पश्यतु।',
      },
      SUSPICIOUS: {
        headline: 'सन्दिग्ध-संकेताः दृष्टाः',
        guidance:
          'दानात् पूर्वं सावधानता-संकेताः प्राप्ताः। धनप्रेषणात् पूर्वं परिचित-दूरभाषया पुष्टिं कुरुत।',
        safetyReminder: 'प्रतिदानं वा पुरस्कारं प्राप्तुं कदापि धनं मा ददातु।',
        whatToDo: 'विराम्य आधिकारिक-दूरभाषया पुष्टिं कृत्वा एव प्रेषयतु।',
      },
      HIGH_RISK: {
        headline: 'उच्च-अपाय-चेतावनी — अविचार्य मा प्रेषयतु',
        guidance:
          'उपलब्ध-दत्तांशे प्रबल-वञ्चना-संकेताः प्राप्ताः। इदं भुगतानं त्वरितं निरस्यतु इति दृढं परामृशामः।',
        safetyReminder: 'कोऽपि बैंकः वा शासनं KYC कृते धनं न याचते।',
        whatToDo: 'अधुना एव भुगतानं निरस्यतु। PIN मा लिखतु।',
      },
      UNKNOWN: {
        headline: 'अज्ञातम् / सत्यापयितुम् अशक्यम्',
        guidance:
          'उपलब्ध-दत्तांशे अस्य प्रापकस्य अभिलेखः न लब्धः। असत्यापितं सुरक्षितं मा मन्यताम्।',
        safetyReminder: 'नूतन-प्रापकाय सावधानतया UPI तन्त्रांशे नाम परीक्षताम्।',
        whatToDo: 'धनप्रेषणात् पूर्वं प्रापकस्य परिचयं साक्षात् निश्चितं कुरुत।',
      },
    },
    reasons: {
      LEXICAL_IMPERSONATION_PATTERN: {
        title: 'विवरणे उच्च-अपाय-वञ्चना-शब्दाः लब्धाः',
        detail: 'UPI पत्तायां नाम्नि वा वञ्चना-सम्बद्धाः शब्दाः ({terms}) दृश्यन्ते।',
      },
      LEXICAL_SUSPICIOUS_INDUCEMENT: {
        title: 'टिप्पण्यां प्रतिदानस्य पुरस्कारस्य वा उल्लेखः',
        detail: 'स्मरतु: प्रतिदानं वा पुरस्कारं प्राप्तुं QR पठित्वा धनं न देयम् ({terms})।',
      },
      UNRECOGNIZED_PSP_HANDLE: {
        title: 'असामान्यं वा अपरिचितं UPI उपपदम्',
        detail: '"{handle}" सामान्य-भारतीय-UPI-सूच्यां नास्ति।',
      },
      HIGH_VALUE_TRANSFER: {
        title: 'बृहत्-धनराशि-व्यवहाराः (₹{amount})',
        detail: 'बृहत्-राशि-प्रेषणात् पूर्वं विश्वस्त-दूरभाषया पुष्टिं कुरुत।',
      },
      SYNTHETIC_DEMO_NORMAL_PROFILE: {
        title: 'नमुना-सूच्यां सामान्य-प्रोफाइल्',
        detail: 'शून्य-वञ्चना-अभियोगेन सामान्य-वणिक्-विवरणेन सह मिलति।',
      },
      SYNTHETIC_DEMO_SUSPICIOUS_REPORTS: {
        title: 'नमुना-सूच्यां {count} कृत्रिम-अभियोगाः',
        detail: 'नमुना-दत्तांशे अस्मिन् विषये {count} सन्दिग्ध-अभियोगाः लिखिताः।',
      },
      SYNTHETIC_DEMO_HIGH_RISK_REPORTS: {
        title: 'नमुना-सूच्यां {count} कृत्रिम-अभियोगाः',
        detail: 'उच्च-अपाय-वञ्चना-सम्बद्धाः {count} नमुना-अभियोगाः अत्र सन्ति।',
      },
      RECIPIENT_NOT_IN_DATASET: {
        title: 'नमुना-दत्तांशे प्रापकः न लब्धः',
        detail: 'अस्याः UPI पत्तायाः कोऽपि अभिलेखः नास्ति। चेतावनी-अभावः सुरक्षायाः प्रमाणं नास्ति।',
      },
    },
    indicators: {
      upi_syntax: {
        name: 'UPI स्वरूप-बैंक-उपपद-परीक्षणम्',
        ok: 'मान्यं UPI स्वरूपं परिचितं बैंक-उपपदं च।',
        uncommon: 'मान्यं स्वरूपं, किन्तु अपरिचितं उपपदम्।',
      },
      lexical_scam_rules: {
        name: 'नियम-आधारित-वञ्चना-शब्द-परीक्षणम्',
        flagged: 'वञ्चना-प्रलोभन-शब्दाः चिह्निताः।',
        clean: 'ज्ञाताः वञ्चना-शब्दाः न लब्धाः।',
      },
      demo_registry: {
        name: 'कृत्रिम-नमुना-अभियोग-कोषः',
        unavailable: 'नमुना-कोषः अस्थायिकतया अनुपलब्धः।',
        matched: 'नमुना-अभिलेखः लब्धः ({count} अभियोगाः)।',
        notListed: 'नमुना-कोषे न पञ्जीकृतः।',
      },
      live_npci_name: {
        name: 'प्रत्यक्ष-बैंक-प्रमाणित-नाम',
        summary: 'एतदर्थम् अधिकृत-PSP/NPCI-सम्पर्कः आवश्यकः। UPI तन्त्रांशे नाम पश्यतु।',
      },
      live_i4c_telemetry: {
        name: 'प्रत्यक्ष-साइबर-अपराध-बैंक-दत्तांशः',
        summary: 'इदं प्रदर्शनं केवलं नमुना-दत्तांशं प्रयुङ्क्ते, प्रत्यक्ष-बैंकदत्तांशेन न युज्यते।',
      },
    },
    calibrationNotice: 'एते संकेताः नमुना-नियमेषु आधारिताः, न तु प्रत्यक्ष-बैंक-आकलनेषु।',
    demoCases: {
      'demo-normal-tiffin': {
        label: 'सामान्य-आपण-QR (नमुना)',
        description: 'अन्नपूर्णा टिफिन केन्द्रम् — ₹120 प्रातराश-दानम्',
      },
      'demo-suspicious-refund': {
        label: 'सन्दिग्ध-प्रतिदान-QR (नमुना)',
        description: 'प्रतिदान-सत्यापनाय ₹1,999 याचमानः संकेतः',
      },
      'demo-high-risk-kyc': {
        label: 'उच्च-अपाय-KYC-वञ्चना-QR (नमुना)',
        description: 'त्वरित-KYC-नवीकरणम् — ₹4,999 वञ्चना-जालम्',
      },
      'demo-unknown-recipient': {
        label: 'अज्ञातः / नूतनः प्रापकः (नमुना)',
        description: 'नमुना-कोषे अविद्यमानः नूतनः प्रापकः',
      },
    },
  },
};
