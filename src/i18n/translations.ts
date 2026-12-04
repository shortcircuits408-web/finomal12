import type { Language } from '../shared/types';
import { ALL_INDIAN_LANGUAGES } from './languages';
import { AS_LOCALE, BN_LOCALE, GU_LOCALE, OR_LOCALE, PA_LOCALE } from './locales/bn_as_or_gu_pa';
import { EN_LOCALE } from './locales/en';
import { HI_LOCALE, MR_LOCALE, NE_LOCALE, SA_LOCALE } from './locales/hi_mr_ne_sa';
import {
  BRX_LOCALE,
  DOI_LOCALE,
  KOK_LOCALE,
  MAI_LOCALE,
  MNI_LOCALE,
  SAT_LOCALE,
} from './locales/kok_mai_doi_brx_mni_sat';
import { TA_LOCALE } from './locales/ta';
import { KN_LOCALE, ML_LOCALE, TE_LOCALE } from './locales/te_kn_ml';
import { KS_LOCALE, SD_LOCALE, UR_LOCALE } from './locales/ur_ks_sd';
import type { FullLocalePack, RiskLocalePack, TranslationStrings } from './types';

export type { FullLocalePack, RiskLocalePack, TranslationStrings };

export const FULL_LOCALES: Record<Language, FullLocalePack> = {
  en: EN_LOCALE,
  hi: HI_LOCALE,
  ta: TA_LOCALE,
  te: TE_LOCALE,
  kn: KN_LOCALE,
  ml: ML_LOCALE,
  bn: BN_LOCALE,
  mr: MR_LOCALE,
  gu: GU_LOCALE,
  pa: PA_LOCALE,
  or: OR_LOCALE,
  as: AS_LOCALE,
  ur: UR_LOCALE,
  kok: KOK_LOCALE,
  mni: MNI_LOCALE,
  ne: NE_LOCALE,
  ks: KS_LOCALE,
  sd: SD_LOCALE,
  mai: MAI_LOCALE,
  doi: DOI_LOCALE,
  brx: BRX_LOCALE,
  sat: SAT_LOCALE,
  sa: SA_LOCALE,
};

export const TRANSLATIONS: Record<Language, TranslationStrings> = Object.fromEntries(
  Object.entries(FULL_LOCALES).map(([code, pack]) => [code, pack.ui])
) as Record<Language, TranslationStrings>;

export const RISK_LOCALES: Record<Language, RiskLocalePack> = Object.fromEntries(
  Object.entries(FULL_LOCALES).map(([code, pack]) => [code, pack.risk])
) as Record<Language, RiskLocalePack>;

export const SUPPORTED_LANGUAGES = ALL_INDIAN_LANGUAGES;
