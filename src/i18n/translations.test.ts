import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_INDIAN_LANGUAGES, LANGUAGE_BY_CODE, isSupportedLanguage } from './languages';
import { FULL_LOCALES } from './translations';
import { ECOSYSTEM_LOCALES } from './ecosystemLocalization';
import { getLocalizedRiskReason, getLocalizedRiskVerdict } from './riskLocalization';

test('supports English, all 22 official Eighth Schedule languages, and regional Indian languages (44 total)', () => {
  assert.equal(ALL_INDIAN_LANGUAGES.length, 44);
  const codes = new Set(ALL_INDIAN_LANGUAGES.map((l) => l.code));
  assert.equal(codes.size, 44);

  const expectedCodes = [
    'en', 'hi', 'ta', 'te', 'kn', 'ml', 'bn', 'mr', 'gu', 'pa', 'or', 'as',
    'ur', 'kok', 'mni', 'ne', 'ks', 'sd', 'mai', 'doi', 'brx', 'sat', 'sa',
    'bho', 'raj', 'hne', 'bgc', 'tcy', 'mag', 'awa', 'mwr', 'lus', 'kha',
    'grt', 'trp', 'lbj', 'gon', 'bhb', 'kru', 'sip', 'unr', 'hoc', 'kfa', 'nag',
  ];
  for (const code of expectedCodes) {
    assert.equal(isSupportedLanguage(code), true, `Missing language code: ${code}`);
  }
});

test('every language has complete non-empty UI strings, 3 safety guides, 3 roadmap steps, and 4 risk categories', () => {
  const enKeys = Object.keys(FULL_LOCALES.en.ui);

  for (const lang of ALL_INDIAN_LANGUAGES) {
    const pack = FULL_LOCALES[lang.code];
    assert.ok(pack, `Missing locale pack for ${lang.code}`);

    for (const key of enKeys) {
      const value = pack.ui[key as keyof typeof pack.ui];
      if (typeof value === 'string') {
        assert.ok(value.trim().length > 0, `Empty UI key "${key}" for ${lang.code}`);
      }
    }

    assert.equal(pack.ui.safetyGuides.length, 3, `Expected 3 safety guides for ${lang.code}`);
    assert.equal(pack.ui.roadmapSteps.length, 3, `Expected 3 roadmap steps for ${lang.code}`);

    for (const cat of ['LOW_RISK_INDICATORS', 'SUSPICIOUS', 'HIGH_RISK', 'UNKNOWN'] as const) {
      const catCopy = pack.risk.categories[cat];
      assert.ok(catCopy.headline.trim().length > 0, `Empty headline for ${lang.code}.${cat}`);
      assert.ok(catCopy.guidance.trim().length > 0, `Empty guidance for ${lang.code}.${cat}`);
      assert.ok(catCopy.safetyReminder.trim().length > 0, `Empty reminder for ${lang.code}.${cat}`);
      assert.ok(catCopy.whatToDo.trim().length > 0, `Empty whatToDo for ${lang.code}.${cat}`);
    }
  }
});

test('marks Urdu, Kashmiri, and Sindhi as RTL and Indic scripts as LTR', () => {
  assert.equal(LANGUAGE_BY_CODE.ur.dir, 'rtl');
  assert.equal(LANGUAGE_BY_CODE.ks.dir, 'rtl');
  assert.equal(LANGUAGE_BY_CODE.sd.dir, 'rtl');
  assert.equal(LANGUAGE_BY_CODE.hi.dir, 'ltr');
  assert.equal(LANGUAGE_BY_CODE.ta.dir, 'ltr');
  assert.equal(LANGUAGE_BY_CODE.sat.dir, 'ltr');
  assert.equal(LANGUAGE_BY_CODE.mni.dir, 'ltr');
});

test('interpolates metadata cleanly into localized risk reasons without leftover placeholders', () => {
  const verdict = getLocalizedRiskVerdict(
    {
      evaluationId: 'eval_1',
      requestId: 'req_1',
      upiId: 'kyc.verify@paytm',
      displayName: null,
      amount: 4999,
      currency: 'INR',
      category: 'HIGH_RISK',
      riskScore: 88,
      riskTier: 'CRITICAL',
      scoreBreakdown: {
        ruleScore: 30,
        beneficiaryScore: 35,
        behaviouralScore: 13,
        networkScore: 10,
        totalScore: 88,
        mlFeatureVector: {
          amountNormalized: 0.05,
          velocity24h: 8,
          isNewBeneficiary: true,
          unrecognizedHandle: false,
          lexicalHitCount: 2,
          beneficiaryReportCount: 28,
          graphHopDistance: 1,
          modelArchitecture: 'finomal-weighted-explainable-v2 (ml-ready)',
        },
      },
      recommendationsEn: ['Cancel payment safely.'],
      networkSummary: {
        connectedFlaggedCount: 2,
        shortestFlaggedHops: 1,
        potentialMuleChain: true,
        clusterId: 'cluster_kyc_01',
        connectedAccounts: [],
        nodes: [],
        edges: [],
      },
      behaviouralSummary: {
        velocity24h: 8,
        isNewBeneficiary: true,
        amountAnomalyFlag: false,
        patternSummary: 'High burst activity',
      },
      isSyntheticDemo: true,
      providerName: 'Demo',
      analyzedAt: new Date().toISOString(),
      headlineEn: '',
      headlineTa: '',
      guidanceEn: '',
      guidanceTa: '',
      safetyReminderEn: '',
      safetyReminderTa: '',
      reasons: [],
      indicatorsChecked: [],
      indicatorsUnavailable: [],
      recommendedAction: 'cancel_recommended',
      mlFeaturesSummary: {
        modelVersion: 'v1',
        calibrationNoticeEn: '',
        calibrationNoticeTa: '',
        signalTier: 'elevated',
      },
    },
    'hi'
  );
  assert.ok(verdict.headline.includes('उच्च जोखिम'));

  const reason = getLocalizedRiskReason(
    {
      code: 'SYNTHETIC_DEMO_HIGH_RISK_REPORTS',
      severity: 'critical',
      titleEn: '',
      titleTa: '',
      detailEn: '',
      detailTa: '',
      meta: { count: 28 },
    },
    'te'
  );
  assert.ok(reason.title.includes('28'));
  assert.equal(reason.title.includes('{count}'), false);
});

test('every Indian language has complete global FINOMAL ecosystem localization (Portal, Auth, Consumer, Bank, Workspace)', () => {
  for (const lang of ALL_INDIAN_LANGUAGES) {
    const eco = ECOSYSTEM_LOCALES[lang.code];
    assert.ok(eco, `Missing ecosystem locale pack for ${lang.code}`);
    assert.ok(eco.feedsLanguagePrefix.trim().length > 0, `Empty feedsLanguagePrefix for ${lang.code}`);
    assert.ok(eco.portal.title.trim().length > 0, `Empty portal.title for ${lang.code}`);
    assert.ok(eco.auth.signInBank.trim().length > 0, `Empty auth.signInBank for ${lang.code}`);
    assert.ok(eco.bankTabs.dashboard.trim().length > 0, `Empty bankTabs.dashboard for ${lang.code}`);
    assert.ok(eco.consumerTabs.dashboard.trim().length > 0, `Empty consumerTabs.dashboard for ${lang.code}`);
    assert.ok(eco.bankDashboard.title.trim().length > 0, `Empty bankDashboard.title for ${lang.code}`);
    assert.ok(eco.consumerCheck.title.trim().length > 0, `Empty consumerCheck.title for ${lang.code}`);
    assert.ok(eco.workspace.headingLine1.trim().length > 0, `Empty workspace.headingLine1 for ${lang.code}`);
    assert.ok(eco.workspace.chooseDataset.trim().length > 0, `Empty workspace.chooseDataset for ${lang.code}`);
    assert.ok(eco.riskTiers.CRITICAL.trim().length > 0, `Empty riskTiers.CRITICAL for ${lang.code}`);
  }
});
