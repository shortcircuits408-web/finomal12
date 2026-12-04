import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_INDIAN_LANGUAGES, LANGUAGE_BY_CODE, isSupportedLanguage } from './languages';
import { FULL_LOCALES } from './translations';
import { getLocalizedRiskReason, getLocalizedRiskVerdict } from './riskLocalization';

test('supports English and all 22 official Eighth Schedule languages of India (23 total)', () => {
  assert.equal(ALL_INDIAN_LANGUAGES.length, 23);
  const codes = new Set(ALL_INDIAN_LANGUAGES.map((l) => l.code));
  assert.equal(codes.size, 23);

  const expectedCodes = [
    'en', 'hi', 'ta', 'te', 'kn', 'ml', 'bn', 'mr', 'gu', 'pa', 'or', 'as',
    'ur', 'kok', 'mni', 'ne', 'ks', 'sd', 'mai', 'doi', 'brx', 'sat', 'sa',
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
