import type { Language } from '../../shared/types';
import { AS_ECO, BN_ECO, GU_ECO, MR_ECO, OR_ECO, PA_ECO, UR_ECO } from './bnMrGuPaPack';
import { HI_ECO } from './hiPack';
import { extendEco } from './merge';
import { TA_ECO } from './taPack';
import { KFA_ECO, KN_ECO, ML_ECO, TCY_ECO, TE_ECO } from './teKnMlPack';
import type { EcosystemCopy } from './types';

export const OTHER_INDIAN_ECOS: Record<
  Exclude<
    Language,
    'en' | 'hi' | 'ta' | 'te' | 'kn' | 'ml' | 'bn' | 'mr' | 'gu' | 'pa' | 'or' | 'as' | 'ur' | 'tcy' | 'kfa'
  >,
  EcosystemCopy
> = {
  ne: extendEco(HI_ECO, {
    feedsLanguagePrefix: 'भाषा',
    common: { backToPortal: 'पोर्टलमा फर्कनुहोस्', signOut: 'साइन आउट' },
    portal: {
      launchConsumer: 'FINOMAL कन्ज्युमर खोल्नुहोस्',
      launchBank: 'FINOMAL बैंक इन्टेलिजेन्स खोल्नुहोस्',
      workspaceTitle: 'तपाईंको डेटा बारे जे पनि सोध्नुहोस्',
    },
    workspace: {
      headingLine1: 'तपाईंको डेटा बारे',
      headingLine2: 'जे पनि सोध्नुहोस्',
      chooseDataset: 'डेटासेट छान्नुहोस्',
      askButton: 'AI लाई सोध्नुहोस्',
    },
  }),
  kok: extendEco(MR_ECO, {
    feedsLanguagePrefix: 'भास',
    portal: {
      launchConsumer: 'FINOMAL कंझ्युमर उगडात',
      launchBank: 'FINOMAL बँक इंटेलिजन्स उगडात',
    },
    workspace: {
      headingLine1: 'तुमच्या डेटा विशीं',
      headingLine2: 'कसलेंय विचारात',
      chooseDataset: 'डेटासेट निवडात',
    },
  }),
  mai: extendEco(HI_ECO, {
    feedsLanguagePrefix: 'भाषा',
    portal: {
      launchConsumer: 'FINOMAL कंज्यूमर खोलू',
      launchBank: 'FINOMAL बैंक इंटेलिजेंस खोलू',
    },
    workspace: {
      headingLine1: 'अपन डेटा के बारे मे',
      headingLine2: 'किछु पूछू',
      chooseDataset: 'डेटासेट चुनू',
    },
  }),
  doi: extendEco(HI_ECO, {
    feedsLanguagePrefix: 'भाखा',
    portal: {
      launchConsumer: 'FINOMAL कंज्यूमर खोल्लो',
      launchBank: 'FINOMAL बैंक इंटेलिजेंस खोल्लो',
    },
    workspace: {
      headingLine1: 'अपने डेटा बारे',
      headingLine2: 'कुछ बी पुच्छो',
      chooseDataset: 'डेटासेट चुनो',
    },
  }),
  brx: extendEco(AS_ECO, {
    feedsLanguagePrefix: 'राव',
    portal: {
      launchConsumer: 'FINOMAL कन्जिउमार खेव',
      launchBank: 'FINOMAL बेंक इन्टेलिजेन्स खेव',
    },
    workspace: {
      headingLine1: 'नोंथांनि डेटा सोमोन्दै',
      headingLine2: 'जायखिजाया सों',
      chooseDataset: 'डेटासेट सायख',
    },
  }),
  sat: extendEco(BN_ECO, {
    feedsLanguagePrefix: 'ᱯᱟᱹᱨᱥᱤ',
    portal: {
      launchConsumer: 'FINOMAL ᱠᱚᱱᱡᱩᱢᱟᱨ ᱡᱷᱤᱡᱽ ᱢᱮ',
      launchBank: 'FINOMAL ᱵᱮᱸᱠ ᱤᱱᱴᱮᱞᱤᱡᱮᱱᱥ ᱡᱷᱤᱡᱽ ᱢᱮ',
    },
    workspace: {
      headingLine1: 'ᱟᱢᱟᱜ ᱰᱮᱴᱟ ᱵᱟᱵᱚᱛ',
      headingLine2: 'ᱡᱟᱦᱟᱸᱱᱟᱜ ᱠᱩᱞᱤ ᱢᱮ',
      chooseDataset: 'ᱰᱮᱴᱟᱥᱮᱴ ᱵᱟᱪᱷᱟᱣ ᱢᱮ',
    },
  }),
  mni: extendEco(BN_ECO, {
    feedsLanguagePrefix: 'ꯂꯣꯟ',
    portal: {
      launchConsumer: 'FINOMAL ꯀꯟꯖꯨꯃꯔ ꯍꯥꯡꯗꯣꯛꯎ',
      launchBank: 'FINOMAL ꯕꯦꯡꯛ ꯏꯟꯇꯦꯂꯤꯖꯦꯟꯁ ꯍꯥꯡꯗꯣꯛꯎ',
    },
    workspace: {
      headingLine1: 'ꯑꯗꯣꯝꯒꯤ ꯗꯦꯇꯥꯒꯤ ꯃꯇꯥꯡꯗ',
      headingLine2: 'ꯀꯔꯤꯒꯨꯝꯕ ꯍꯪꯕꯤꯌꯨ',
      chooseDataset: 'ꯗꯦꯇꯥꯁꯦꯠ ꯈꯟꯕꯤꯌꯨ',
    },
  }),
  sa: extendEco(HI_ECO, {
    feedsLanguagePrefix: 'भाषा',
    common: { backToPortal: 'द्वारे प्रतिगच्छतु', language: 'भाषा' },
    portal: {
      launchConsumer: 'FINOMAL उपभोक्तृ-ऐप उद्घाटयतु',
      launchBank: 'FINOMAL अधिकोष-बुद्धिमत्तां उद्घाटयतु',
    },
    workspace: {
      headingLine1: 'स्वदत्तांशं विषये',
      headingLine2: 'किमपि पृच्छतु',
      chooseDataset: 'दत्तांशसमुच्चयं चिनोतु',
    },
  }),
  ks: extendEco(UR_ECO, {
    feedsLanguagePrefix: 'زَبان',
    portal: {
      launchConsumer: 'FINOMAL کنزیومر کھولیو',
      launchBank: 'FINOMAL بینک انٹیلیجنس کھولیو',
    },
    workspace: {
      headingLine1: 'پَننہِ ڈیٹا مُتعلق',
      headingLine2: 'کینہہ تہِ پُژھیو',
      chooseDataset: 'ڈیٹا سیٹ ژاریو',
    },
  }),
  sd: extendEco(UR_ECO, {
    feedsLanguagePrefix: 'ٻولي',
    portal: {
      launchConsumer: 'FINOMAL ڪنزيومر کوليو',
      launchBank: 'FINOMAL بئنڪ انٽيليجنس کوليو',
    },
    workspace: {
      headingLine1: 'پنهنجي ڊيٽا بابت',
      headingLine2: 'ڪجهه به پڇو',
      chooseDataset: 'ڊيٽا سيٽ چونڊيو',
    },
  }),
  bho: extendEco(HI_ECO, {
    feedsLanguagePrefix: 'भासा',
    portal: {
      launchConsumer: 'FINOMAL कंज्यूमर खोलीं',
      launchBank: 'FINOMAL बैंक इंटेलिजेंस खोलीं',
    },
    workspace: {
      headingLine1: 'अपना डेटा के बारे में',
      headingLine2: 'कुछु पूछीं',
      chooseDataset: 'डेटासेट चुनीं',
    },
  }),
  raj: extendEco(HI_ECO, {
    feedsLanguagePrefix: 'भासा',
    portal: {
      launchConsumer: 'FINOMAL कंज्यूमर खोलो',
      launchBank: 'FINOMAL बैंक इंटेलिजेंस खोलो',
    },
    workspace: {
      headingLine1: 'आपरे डेटा रै बारै में',
      headingLine2: 'काईं भी पूछो',
      chooseDataset: 'डेटासेट चुणो',
    },
  }),
  hne: extendEco(HI_ECO, {
    feedsLanguagePrefix: 'भाखा',
    portal: {
      launchConsumer: 'FINOMAL कंज्यूमर खोलव',
      launchBank: 'FINOMAL बैंक इंटेलिजेंस खोलव',
    },
    workspace: {
      headingLine1: 'अपन डेटा के बारे म',
      headingLine2: 'कुछू पूछव',
      chooseDataset: 'डेटासेट चुनव',
    },
  }),
  bgc: extendEco(HI_ECO, {
    feedsLanguagePrefix: 'बोली',
    portal: {
      launchConsumer: 'FINOMAL कंज्यूमर खोलो',
      launchBank: 'FINOMAL बैंक इंटेलिजेंस खोलो',
    },
    workspace: {
      headingLine1: 'अपने डेटा के बारे म्हं',
      headingLine2: 'किमें भी पूछो',
      chooseDataset: 'डेटासेट चुणो',
    },
  }),
  mag: extendEco(HI_ECO, {
    feedsLanguagePrefix: 'भासा',
    workspace: {
      headingLine1: 'अपन डेटा बारे',
      headingLine2: 'कुछु पूछीं',
      chooseDataset: 'डेटासेट चुनीं',
    },
  }),
  awa: extendEco(HI_ECO, {
    feedsLanguagePrefix: 'भाखा',
    workspace: {
      headingLine1: 'अपन डेटा कै बारे म',
      headingLine2: 'कुछु पूछौ',
      chooseDataset: 'डेटासेट चुनौ',
    },
  }),
  mwr: extendEco(HI_ECO, {
    feedsLanguagePrefix: 'भासा',
    workspace: {
      headingLine1: 'आपरे डेटा रै बारे में',
      headingLine2: 'काईं भी पूछो',
      chooseDataset: 'डेटासेट चुणो',
    },
  }),
  lus: extendEco(AS_ECO, {
    feedsLanguagePrefix: 'Ṭawng',
    common: { backToPortal: 'Portal-ah kir leh rawh', language: 'Ṭawng', signOut: 'Chhuak rawh' },
    portal: {
      launchConsumer: 'FINOMAL Consumer Hawng Rawh',
      launchBank: 'FINOMAL Bank Intelligence Hawng Rawh',
      workspaceTitle: 'I data chungchang engpawh zawt rawh',
    },
    consumerTabs: {
      dashboard: 'Dashboard',
      check: 'Himna Enchhinna',
      beneficiary: 'Dawngtu',
      history: 'Chanchin',
      reports: 'Report Rawh',
      workspace: 'AI Workspace',
    },
    workspace: {
      headingLine1: 'I data chungchang',
      headingLine2: 'engpawh zawt rawh',
      chooseDataset: 'Dataset thlang rawh',
      askButton: 'AI Zawt Rawh',
    },
  }),
  kha: extendEco(AS_ECO, {
    feedsLanguagePrefix: 'Ktien',
    common: { backToPortal: 'Phai sha Portal', language: 'Ktien' },
    portal: {
      launchConsumer: 'Plie ïa FINOMAL Consumer',
      launchBank: 'Plie ïa FINOMAL Bank Intelligence',
      workspaceTitle: 'Kylli kano kano shaphang ka data jong phi',
    },
    workspace: {
      headingLine1: 'Kylli kano kano',
      headingLine2: 'shaphang ka data',
      chooseDataset: 'Jied ïa ka dataset',
      askButton: 'Kylli AI',
    },
  }),
  grt: extendEco(AS_ECO, {
    feedsLanguagePrefix: 'Ku·sik',
    portal: {
      launchConsumer: 'FINOMAL Consumer-ko O·bo',
      launchBank: 'FINOMAL Bank Intelligence-ko O·bo',
    },
    workspace: {
      headingLine1: 'Nang·ni data-ni gimin',
      headingLine2: 'ma·ba sing·bo',
      chooseDataset: 'Dataset-ko seokbo',
    },
  }),
  trp: extendEco(BN_ECO, {
    feedsLanguagePrefix: 'Kok',
    portal: {
      launchConsumer: 'FINOMAL Consumer Phiyokdi',
      launchBank: 'FINOMAL Bank Intelligence Phiyokdi',
    },
    workspace: {
      headingLine1: 'Nini data ni bisingo',
      headingLine2: 'tamoba sadi',
      chooseDataset: 'Dataset saiwi nadi',
    },
  }),
  lbj: extendEco(HI_ECO, {
    feedsLanguagePrefix: 'སྐད',
    portal: {
      launchConsumer: 'FINOMAL སྤྱོད་མཁན་ཁ་ཕྱེ།',
      launchBank: 'FINOMAL དངུལ་ཁང་རིག་ནུས་ཁ་ཕྱེ།',
    },
    workspace: {
      headingLine1: 'ཁྱེད་ཀྱི་གཞི་གྲངས་སྐོར',
      headingLine2: 'གང་ཡང་འདྲི་བར་བྱོས།',
      chooseDataset: 'གཞི་གྲངས་འདེམས།',
    },
  }),
  gon: extendEco(HI_ECO, {
    feedsLanguagePrefix: 'भासा',
    workspace: {
      headingLine1: 'मी डेटा बारे ते',
      headingLine2: 'बत्ता पुछीट',
      chooseDataset: 'डेटासेट निवडाट',
    },
  }),
  bhb: extendEco(GU_ECO, {
    feedsLanguagePrefix: 'भासा',
    workspace: {
      headingLine1: 'तमार डेटा बारे मां',
      headingLine2: 'कांई बी पूछो',
      chooseDataset: 'डेटासेट चुनो',
    },
  }),
  kru: extendEco(HI_ECO, {
    feedsLanguagePrefix: 'कथ्था',
    workspace: {
      headingLine1: 'निम्हय डेटा बारे नू',
      headingLine2: 'एंदरा आं मनेआ',
      chooseDataset: 'डेटासेट निंदआ',
    },
  }),
  sip: extendEco(HI_ECO, {
    feedsLanguagePrefix: 'སྐད',
    workspace: {
      headingLine1: 'ཁྱོད་ཀྱི་གཞི་གྲངས་སྐོར',
      headingLine2: 'ག་ཅི་ཡང་འདྲི་གནང་།',
      chooseDataset: 'གཞི་གྲངས་གདམ་ཁ་རྐྱབས།',
    },
  }),
  unr: extendEco(HI_ECO, {
    feedsLanguagePrefix: 'काजी',
    workspace: {
      headingLine1: 'अमः डेटा रेयअ',
      headingLine2: 'जहानअ कुलिय',
      chooseDataset: 'डेटासेट सलाय',
    },
  }),
  hoc: extendEco(HI_ECO, {
    feedsLanguagePrefix: 'काजी',
    workspace: {
      headingLine1: 'अमाः डेटा रेयअ',
      headingLine2: 'जहनः कुलिय',
      chooseDataset: 'डेटासेट सलाय',
    },
  }),
  nag: extendEco(AS_ECO, {
    feedsLanguagePrefix: 'Kotha',
    portal: {
      launchConsumer: 'FINOMAL Consumer Khulibi',
      launchBank: 'FINOMAL Bank Intelligence Khulibi',
      workspaceTitle: 'Apnar data upor kiba bhi hudhibi',
    },
    workspace: {
      headingLine1: 'Apnar data upor',
      headingLine2: 'kiba bhi hudhibi',
      chooseDataset: 'Dataset chuni lobi',
    },
  }),
};

export {
  AS_ECO,
  BN_ECO,
  GU_ECO,
  HI_ECO,
  KFA_ECO,
  KN_ECO,
  ML_ECO,
  MR_ECO,
  OR_ECO,
  PA_ECO,
  TA_ECO,
  TCY_ECO,
  TE_ECO,
  UR_ECO,
};
