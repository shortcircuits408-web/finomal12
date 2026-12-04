import type {
  DemoQrTestCase,
  IndicatorCheckItem,
  Language,
  RiskEvaluationResult,
  RiskReason,
} from '../shared/types';
import { RISK_LOCALES } from './translations';

function interpolate(template: string, values?: Record<string, string | number | boolean>): string {
  if (!values) return template;
  return template.replace(/\{(\w+)\}/g, (_match, key: string) => {
    const val = values[key];
    return val !== undefined ? String(val) : '';
  });
}

export function getLocalizedRiskVerdict(result: RiskEvaluationResult, language: Language) {
  const pack = RISK_LOCALES[language] ?? RISK_LOCALES.en;
  const cat = pack.categories[result.category];
  return {
    headline: cat?.headline ?? result.headlineEn,
    guidance: cat?.guidance ?? result.guidanceEn,
    safetyReminder: cat?.safetyReminder ?? result.safetyReminderEn,
    whatToDo: cat?.whatToDo ?? '',
    calibrationNotice: pack.calibrationNotice,
  };
}

export function getLocalizedRiskReason(reason: RiskReason, language: Language) {
  const pack = RISK_LOCALES[language] ?? RISK_LOCALES.en;
  const known = pack.reasons[reason.code as keyof typeof pack.reasons];
  if (!known) {
    return {
      title: language === 'ta' ? reason.titleTa : reason.titleEn,
      detail: language === 'ta' ? reason.detailTa : reason.detailEn,
    };
  }
  return {
    title: interpolate(known.title, reason.meta),
    detail: interpolate(known.detail, reason.meta),
  };
}

export function getLocalizedIndicator(item: IndicatorCheckItem, language: Language) {
  const pack = RISK_LOCALES[language] ?? RISK_LOCALES.en;

  if (item.id === 'upi_syntax') {
    const recognized =
      typeof item.meta?.recognizedHandle === 'boolean'
        ? item.meta.recognizedHandle
        : !item.summaryEn.toLowerCase().includes('uncommon');
    return {
      name: pack.indicators.upi_syntax.name,
      summary: recognized ? pack.indicators.upi_syntax.ok : pack.indicators.upi_syntax.uncommon,
    };
  }

  if (item.id === 'lexical_scam_rules') {
    const flagged =
      typeof item.meta?.flagged === 'boolean'
        ? item.meta.flagged
        : item.summaryEn.toLowerCase().includes('flagged');
    return {
      name: pack.indicators.lexical_scam_rules.name,
      summary: flagged
        ? pack.indicators.lexical_scam_rules.flagged
        : pack.indicators.lexical_scam_rules.clean,
    };
  }

  if (item.id === 'demo_registry') {
    const count =
      typeof item.meta?.count === 'number'
        ? item.meta.count
        : Number(item.summaryEn.match(/\((\d+)/)?.[1] ?? 0);
    const matched =
      typeof item.meta?.matched === 'boolean'
        ? item.meta.matched
        : item.summaryEn.toLowerCase().includes('matched');
    return {
      name: pack.indicators.demo_registry.name,
      summary:
        item.status === 'unavailable'
          ? pack.indicators.demo_registry.unavailable
          : matched
            ? interpolate(pack.indicators.demo_registry.matched, { count })
            : pack.indicators.demo_registry.notListed,
    };
  }

  if (item.id === 'live_npci_name') {
    return {
      name: pack.indicators.live_npci_name.name,
      summary: pack.indicators.live_npci_name.summary,
    };
  }

  if (item.id === 'live_i4c_telemetry') {
    return {
      name: pack.indicators.live_i4c_telemetry.name,
      summary: pack.indicators.live_i4c_telemetry.summary,
    };
  }

  return {
    name: language === 'ta' ? item.nameTa : item.nameEn,
    summary: language === 'ta' ? item.summaryTa : item.summaryEn,
  };
}

export function getLocalizedDemoCase(demo: DemoQrTestCase, language: Language) {
  const pack = RISK_LOCALES[language] ?? RISK_LOCALES.en;
  const localized = pack.demoCases[demo.id as keyof typeof pack.demoCases];
  if (localized) {
    return localized;
  }
  return {
    label: language === 'ta' ? demo.labelTa : demo.labelEn,
    description: language === 'ta' ? demo.descriptionTa : demo.descriptionEn,
  };
}
