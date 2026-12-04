import type { FullLocalePack, RiskLocalePack, TranslationStrings } from '../types';
import { EN_LOCALE } from './en';
import { HI_LOCALE } from './hi_mr_ne_sa';
import { KN_LOCALE } from './te_kn_ml';

function makeRegionalPack(
  base: FullLocalePack,
  uiOverrides: Partial<TranslationStrings>,
  riskOverrides?: {
    categories?: Partial<RiskLocalePack['categories']>;
  }
): FullLocalePack {
  return {
    ui: {
      ...base.ui,
      allLanguagesLabel: 'All Indian Languages',
      ...uiOverrides,
    },
    risk: {
      ...base.risk,
      categories: {
        ...base.risk.categories,
        ...(riskOverrides?.categories ?? {}),
      },
    },
  };
}

export const BHO_LOCALE = makeRegionalPack(
  HI_LOCALE,
  {
    navHome: 'होम',
    navHistory: 'इतिहास',
    navSafety: 'सुरक्षा गाइड',
    navSettings: 'सेटिंग्स',
    changeLanguageBtn: 'भासा',
    languagePickerTitle: 'अपना भासा चुनीं',
    heroTitle: 'पइसा भेजे से पहिले कवनो UPI पावे वाला के जाँच करीं',
    analyzeRiskBtn: 'पेमेंट के खतरा जाँचीं',
    cancelPaymentBtn: 'पेमेंट रद्द करीं',
    continueToUpiBtn: 'UPI ऐप पर जाईं',
  },
  {
    categories: {
      LOW_RISK_INDICATORS: {
        ...HI_LOCALE.risk.categories.LOW_RISK_INDICATORS,
        headline: 'कम जोखिम के संकेत (डेमो)',
      },
      SUSPICIOUS: {
        ...HI_LOCALE.risk.categories.SUSPICIOUS,
        headline: 'संदिग्ध संकेत मिलल बा',
      },
      HIGH_RISK: {
        ...HI_LOCALE.risk.categories.HIGH_RISK,
        headline: 'बड़ खतरा चेतावनी — बिना जाँच के पइसा मत भेजीं',
      },
      UNKNOWN: {
        ...HI_LOCALE.risk.categories.UNKNOWN,
        headline: 'अनजान / प्रमाणित नइखे',
      },
    },
  }
);

export const RAJ_LOCALE = makeRegionalPack(HI_LOCALE, {
  changeLanguageBtn: 'भासा',
  languagePickerTitle: 'आपरी भासा चुणो',
  heroTitle: 'पइसा भेजण सूं पेली UPI प्राप्तकर्ता री जाँच करो',
  analyzeRiskBtn: 'जोखिम री जाँच करो',
  cancelPaymentBtn: 'पेमेंट रद्द करो',
  continueToUpiBtn: 'UPI ऐप माथै जावो',
});

export const HNE_LOCALE = makeRegionalPack(HI_LOCALE, {
  changeLanguageBtn: 'भाखा',
  languagePickerTitle: 'अपन भाखा चुनव',
  heroTitle: 'पइसा भेजे ले पहिली UPI लेवइया के जांच करव',
  analyzeRiskBtn: 'भुगतान खतरा जांचव',
  cancelPaymentBtn: 'भुगतान रद्द करव',
  continueToUpiBtn: 'UPI ऐप म जाव',
});

export const BGC_LOCALE = makeRegionalPack(HI_LOCALE, {
  changeLanguageBtn: 'बोली',
  languagePickerTitle: 'अपणी बोली चुणो',
  heroTitle: 'पीसे भेजण ते पहले UPI पाण आले की जाँच करो',
  analyzeRiskBtn: 'खतरे की जाँच करो',
  cancelPaymentBtn: 'पेमेंट रोक दो',
  continueToUpiBtn: 'UPI ऐप पै जाओ',
});

export const TCY_LOCALE = makeRegionalPack(KN_LOCALE, {
  changeLanguageBtn: 'ಬಾಸೆ',
  languagePickerTitle: 'ಈರೆನ ಬಾಸೆನ್ ಆಯ್ಕೆ ಮಲ್ಪುಲೆ',
  heroTitle: 'ದುಡ್ಡು ಕಡಪುನೆಕ್ ದುಂಬು UPI ಪಡೆಯುನಾರೆನ್ ಪರಿಶೀಲನೆ ಮಲ್ಪುಲೆ',
  analyzeRiskBtn: 'ಅಪಾಯ ಪರಿಶೀಲನೆ ಮಲ್ಪುಲೆ',
  cancelPaymentBtn: 'ಪಾವತಿ ರದ್ದು ಮಲ್ಪುಲೆ',
  continueToUpiBtn: 'UPI ಆ್ಯಪ್‌ಗ್ ಪೋಲೆ',
});

export const MAG_LOCALE = makeRegionalPack(HI_LOCALE, {
  changeLanguageBtn: 'भासा',
  languagePickerTitle: 'अपन भासा चुनीं',
  heroTitle: 'पइसा भेजे से पहिले UPI पावे वाला के जाँच करीं',
  analyzeRiskBtn: 'जोखिम जाँच करीं',
  cancelPaymentBtn: 'पेमेंट रद्द करीं',
  continueToUpiBtn: 'UPI ऐप में जाईं',
});

export const AWA_LOCALE = makeRegionalPack(HI_LOCALE, {
  changeLanguageBtn: 'भाखा',
  languagePickerTitle: 'अपन भाखा चुनौ',
  heroTitle: 'पइसा भेजै से पहिले UPI पावै वाले कै जाँच करौ',
  analyzeRiskBtn: 'जोखिम जाँच करौ',
  cancelPaymentBtn: 'पेमेंट रद्द करौ',
  continueToUpiBtn: 'UPI ऐप पर जाव',
});

export const MWR_LOCALE = makeRegionalPack(HI_LOCALE, {
  changeLanguageBtn: 'भासा',
  languagePickerTitle: 'आपरी मारवाड़ी भासा चुणो',
  heroTitle: 'पइसा भेजण सूं पेली UPI खातो तपासो',
  analyzeRiskBtn: 'जोखम तपासो',
  cancelPaymentBtn: 'भुगतान बंद करो',
  continueToUpiBtn: 'UPI ऐप खोलो',
});

export const LUS_LOCALE = makeRegionalPack(EN_LOCALE, {
  changeLanguageBtn: 'Ṭawng',
  languagePickerTitle: 'I ṭawng thlang rawh',
  heroTitle: 'Pawisa thawn hmain UPI dawngtu enfiah hmasa rawh',
  analyzeRiskBtn: 'Hlauhawm Enfiah Rawh',
  cancelPaymentBtn: 'Thawn Leh Suh',
  continueToUpiBtn: 'UPI App-ah Kal Rawh',
});

export const KHA_LOCALE = makeRegionalPack(EN_LOCALE, {
  changeLanguageBtn: 'Ktien',
  languagePickerTitle: 'Jied ia ka ktien jong phi',
  heroTitle: 'Peit bniah ia u nongioh UPI shuwa ban phah pisa',
  analyzeRiskBtn: 'Bishar ia ka Jingma',
  cancelPaymentBtn: 'Pyndam ia ka jingsiew',
  continueToUpiBtn: 'Leit sha ka UPI App',
});

export const GRT_LOCALE = makeRegionalPack(EN_LOCALE, {
  changeLanguageBtn: 'Ku·sik',
  languagePickerTitle: 'Nang·ni ku·sikko sebo',
  heroTitle: 'Tangka watna skang UPI man·gipako nirokbo',
  analyzeRiskBtn: 'Kengni Nambegijako Niboa',
  cancelPaymentBtn: 'Tangka Watako Donatbo',
  continueToUpiBtn: 'UPI App-ona Re·angbo',
});

export const TRP_LOCALE = makeRegionalPack(EN_LOCALE, {
  changeLanguageBtn: 'Kok',
  languagePickerTitle: 'Nini kok sai di',
  heroTitle: 'Rang rwna swkang UPI mannairokno naitugwi nai di',
  analyzeRiskBtn: 'Risk Nai Di',
  cancelPaymentBtn: 'Pay Khwlaina Baadi',
  continueToUpiBtn: 'UPI App-o Thang Di',
});

export const LBJ_LOCALE = makeRegionalPack(EN_LOCALE, {
  changeLanguageBtn: 'སྐད།',
  languagePickerTitle: 'རང་གི་སྐད་ཡིག་འདེམས།',
  heroTitle: 'དངུལ་མ་གཏོང་གོང་ UPI ལེན་མཁན་ལ་ཞིབ་དཔྱད་བྱོས།',
  analyzeRiskBtn: 'ཉེན་ཁ་ཞིབ་དཔྱད་བྱོས།',
  cancelPaymentBtn: 'དངུལ་སྤྲོད་མཚམས་འཇོག',
  continueToUpiBtn: 'UPI མཉེན་ཆས་སུ་སོང་།',
});

export const GON_LOCALE = makeRegionalPack(HI_LOCALE, {
  changeLanguageBtn: 'भासा',
  languagePickerTitle: 'नीवा भासा चुनाव कीम',
  heroTitle: 'पइसा रोहना मुन्ने UPI पाना वालेना जांच कीम',
  analyzeRiskBtn: 'खतरा जांच कीम',
  cancelPaymentBtn: 'पेमेंट बंद कीम',
  continueToUpiBtn: 'UPI ऐप ते हनम',
});

export const BHB_LOCALE = makeRegionalPack(HI_LOCALE, {
  changeLanguageBtn: 'बोली',
  languagePickerTitle: 'तमारो भासा चुणो',
  heroTitle: 'पइसा मेलवा पेला UPI लेणा वाला ने तपासो',
  analyzeRiskBtn: 'जोखम तपासो',
  cancelPaymentBtn: 'पेमेंट रद्द करो',
  continueToUpiBtn: 'UPI ऐप मा जावो',
});

export const KRU_LOCALE = makeRegionalPack(HI_LOCALE, {
  changeLanguageBtn: 'कथ',
  languagePickerTitle: 'निंघै कथान बछआ',
  heroTitle: 'ढेबा तैना मुंद UPI ख़क्खू की जांच नना',
  analyzeRiskBtn: 'खतरा जांच नना',
  cancelPaymentBtn: 'भुगतान रद्द नना',
  continueToUpiBtn: 'UPI ऐप नु काला',
});

export const SIP_LOCALE = makeRegionalPack(EN_LOCALE, {
  changeLanguageBtn: 'སྐད།',
  languagePickerTitle: 'ཁྱེད་ཀྱི་སྐད་ཡིག་འདེམས་རོགས།',
  heroTitle: 'དངུལ་མ་བཏང་གོང་ UPI ལེན་མཁན་ཞིབ་བཤེར་བྱོས།',
  analyzeRiskBtn: 'ཉེན་ཁ་བརྟག་དཔྱད།',
  cancelPaymentBtn: 'དངུལ་སྤྲོད་ཕྱིར་འཐེན།',
  continueToUpiBtn: 'UPI སྤྱོད་མཉེན་ལ་འཇུག',
});

export const UNR_LOCALE = makeRegionalPack(HI_LOCALE, {
  changeLanguageBtn: 'जगर',
  languagePickerTitle: 'अमः जगर सलाएमे',
  heroTitle: 'टांका कुल ते पहिले UPI नामेनी जांच मे',
  analyzeRiskBtn: 'खतरा जांच मे',
  cancelPaymentBtn: 'भुगतान रद्द मे',
  continueToUpiBtn: 'UPI ऐप रे सेनोमे',
});

export const HOC_LOCALE = makeRegionalPack(HI_LOCALE, {
  changeLanguageBtn: 'कजि',
  languagePickerTitle: 'अमः कजि सलामे',
  heroTitle: 'ढेबा कुल ते पहिले UPI नामेनी चिनामे',
  analyzeRiskBtn: 'खतरा चिनामे',
  cancelPaymentBtn: 'भुगतान बगिमे',
  continueToUpiBtn: 'UPI ऐप ते सेनोमे',
});

export const KFA_LOCALE = makeRegionalPack(KN_LOCALE, {
  changeLanguageBtn: 'ಬಾಸೆ',
  languagePickerTitle: 'ನಿಂಗಡ ಬಾಸೆನ ಆಯ್ಕೆ ಮಾಡು',
  heroTitle: 'ದುಡ್ಡ್ ಕಳ್‌ಚುವ ದುಂಬು UPI ಎಡ್‌ಪವನ ಪರೀಕ್ಷೆ ಮಾಡು',
  analyzeRiskBtn: 'ಅಪಾಯ ಪರೀಕ್ಷೆ ಮಾಡು',
  cancelPaymentBtn: 'ಪಾವತಿ ನಿಲ್ಲ್‌ಸು',
  continueToUpiBtn: 'UPI ಆ್ಯಪ್‌ಕ್ ಪೋ',
});

export const NAG_LOCALE = makeRegionalPack(EN_LOCALE, {
  changeLanguageBtn: 'Kotha',
  languagePickerTitle: 'Apnar Kotha Select Koribi',
  heroTitle: 'Poisa pathabole age UPI receiver check koribi',
  analyzeRiskBtn: 'Risk Check Koribi',
  cancelPaymentBtn: 'Payment Cancel Koribi',
  continueToUpiBtn: 'UPI App te Jabi',
});
