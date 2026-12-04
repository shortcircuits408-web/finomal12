import type { Language, RiskTier } from '../shared/types';
import { EN_ECO } from './ecosystem/en';
import {
  AS_ECO,
  BN_ECO,
  GU_ECO,
  HI_ECO,
  KFA_ECO,
  KN_ECO,
  ML_ECO,
  MR_ECO,
  OR_ECO,
  OTHER_INDIAN_ECOS,
  PA_ECO,
  TA_ECO,
  TCY_ECO,
  TE_ECO,
  UR_ECO,
} from './ecosystem/otherIndianPacks';
import type { EcosystemCopy } from './ecosystem/types';
import { RISK_LOCALES } from './translations';

export type { EcosystemCopy };

export const ECOSYSTEM_LOCALES: Record<Language, EcosystemCopy> = {
  en: EN_ECO,
  hi: HI_ECO,
  ta: TA_ECO,
  te: TE_ECO,
  kn: KN_ECO,
  ml: ML_ECO,
  bn: BN_ECO,
  mr: MR_ECO,
  gu: GU_ECO,
  pa: PA_ECO,
  or: OR_ECO,
  as: AS_ECO,
  ur: UR_ECO,
  tcy: TCY_ECO,
  kfa: KFA_ECO,
  ...OTHER_INDIAN_ECOS,
};

export function getEcosystemCopy(language: Language): EcosystemCopy {
  return ECOSYSTEM_LOCALES[language] ?? ECOSYSTEM_LOCALES.en;
}

/**
 * Localizes feed alert headlines / top reasons dynamically into any of the 44 Indian languages.
 */
export function localizeFeedMessage(
  rawEnglishMessage: string,
  language: Language,
  fallbackTier?: RiskTier
): string {
  if (!rawEnglishMessage) return '';
  if (language === 'en') return rawEnglishMessage;

  const pack = RISK_LOCALES[language] ?? RISK_LOCALES.en;
  const lower = rawEnglishMessage.toLowerCase();

  if (lower.includes('kyc') || lower.includes('reactivation') || lower.includes('impersonation')) {
    return `${pack.reasons.LEXICAL_IMPERSONATION_PATTERN.title} — ${pack.categories.HIGH_RISK.headline}`;
  }
  if (
    lower.includes('refund') ||
    lower.includes('prize') ||
    lower.includes('lottery') ||
    lower.includes('cashback') ||
    lower.includes('inducement')
  ) {
    return `${pack.reasons.LEXICAL_SUSPICIOUS_INDUCEMENT.title} — ${pack.categories.SUSPICIOUS.headline}`;
  }
  if (lower.includes('simulated fraud reports') || lower.includes('mule') || lower.includes('cluster')) {
    return pack.reasons.SYNTHETIC_DEMO_HIGH_RISK_REPORTS.detail.replace('{count}', '12+');
  }
  if (lower.includes('uncommon') || lower.includes('unrecognized')) {
    return pack.indicators.upi_syntax.uncommon;
  }
  if (lower.includes('normal profile') || lower.includes('low risk')) {
    return pack.categories.LOW_RISK_INDICATORS.headline;
  }
  if (lower.includes('not found in') || lower.includes('unknown')) {
    return pack.categories.UNKNOWN.headline;
  }

  if (fallbackTier) {
    switch (fallbackTier) {
      case 'CRITICAL':
      case 'HIGH':
        return `${pack.categories.HIGH_RISK.headline} (${rawEnglishMessage})`;
      case 'MEDIUM':
        return `${pack.categories.SUSPICIOUS.headline} (${rawEnglishMessage})`;
      default:
        return `${pack.categories.LOW_RISK_INDICATORS.headline} (${rawEnglishMessage})`;
    }
  }

  return rawEnglishMessage;
}
