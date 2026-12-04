import type { EcosystemCopy } from './types';

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends Record<string, unknown> ? DeepPartial<T[K]> : T[K];
};

export function extendEco(base: EcosystemCopy, patch: DeepPartial<EcosystemCopy>): EcosystemCopy {
  const mergeGroup = <K extends keyof EcosystemCopy>(key: K): EcosystemCopy[K] => {
    const baseVal = base[key];
    const patchVal = patch[key];
    if (
      typeof baseVal === 'object' &&
      baseVal !== null &&
      typeof patchVal === 'object' &&
      patchVal !== null
    ) {
      return { ...(baseVal as object), ...(patchVal as object) } as EcosystemCopy[K];
    }
    return (patchVal ?? baseVal) as EcosystemCopy[K];
  };

  const cleanRecord = (
    baseRec: Record<string, string>,
    patchRec?: Record<string, string | undefined>
  ): Record<string, string> => {
    const out: Record<string, string> = { ...baseRec };
    if (patchRec) {
      for (const [k, v] of Object.entries(patchRec)) {
        if (typeof v === 'string') out[k] = v;
      }
    }
    return out;
  };

  return {
    feedsLanguagePrefix: patch.feedsLanguagePrefix ?? base.feedsLanguagePrefix,
    common: mergeGroup('common'),
    portal: mergeGroup('portal'),
    auth: mergeGroup('auth'),
    consumerTabs: mergeGroup('consumerTabs'),
    bankTabs: mergeGroup('bankTabs'),
    bankShell: mergeGroup('bankShell'),
    consumerShell: mergeGroup('consumerShell'),
    consumerDashboard: mergeGroup('consumerDashboard'),
    consumerCheck: {
      ...base.consumerCheck,
      ...(patch.consumerCheck ?? {}),
    },
    consumerBeneficiary: mergeGroup('consumerBeneficiary'),
    consumerHistory: mergeGroup('consumerHistory'),
    consumerReports: {
      ...base.consumerReports,
      ...(patch.consumerReports ?? {}),
      fraudTypes: {
        ...base.consumerReports.fraudTypes,
        ...(patch.consumerReports?.fraudTypes ?? {}),
      },
    },
    consumerProfile: mergeGroup('consumerProfile'),
    bankDashboard: mergeGroup('bankDashboard'),
    bankMonitoring: mergeGroup('bankMonitoring'),
    bankIntelligence: mergeGroup('bankIntelligence'),
    bankNetwork: mergeGroup('bankNetwork'),
    bankInvestigations: mergeGroup('bankInvestigations'),
    bankReports: mergeGroup('bankReports'),
    bankRoles: mergeGroup('bankRoles'),
    workspace: {
      ...base.workspace,
      ...(patch.workspace ?? {}),
      datasetTitles: cleanRecord(base.workspace.datasetTitles, patch.workspace?.datasetTitles),
      datasetDescriptions: cleanRecord(
        base.workspace.datasetDescriptions,
        patch.workspace?.datasetDescriptions
      ),
    },
    riskTiers: mergeGroup('riskTiers'),
    triageStatuses: mergeGroup('triageStatuses'),
    reportStatuses: mergeGroup('reportStatuses'),
    investigationStatuses: mergeGroup('investigationStatuses'),
    decisions: mergeGroup('decisions'),
  };
}
