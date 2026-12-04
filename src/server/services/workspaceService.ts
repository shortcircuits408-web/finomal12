import { GoogleGenAI } from '@google/genai';
import { LANGUAGE_BY_CODE } from '../../i18n/languages';
import type { Language } from '../../shared/types';
import type { AuthenticatedCaller } from '../authMiddleware';
import type { FinomalDatabase } from '../db';
import { SYNTHETIC_DEMO_QR_CASES } from '../syntheticDataset';

export type WorkspaceDatasetId =
  | 'monitoring_stream'
  | 'beneficiary_registry'
  | 'fraud_reports_queue'
  | 'investigation_cases'
  | 'my_safety_checks'
  | 'my_fraud_reports'
  | 'demo_transactions';

export interface WorkspaceDatasetInfo {
  id: WorkspaceDatasetId;
  title: string;
  description: string;
  recordCount: number;
  scope: 'bank' | 'consumer' | 'public';
  sampleQuestions: string[];
}

export interface WorkspaceMatchedRow {
  id: string;
  primaryLabel: string;
  secondaryLabel: string;
  riskTag: string;
  amountInr?: number | null;
}

export interface WorkspaceAskResult {
  datasetId: WorkspaceDatasetId;
  datasetTitle: string;
  language: Language;
  languageName: string;
  engine: 'gemini-4-hydrogen' | 'finomal-sql-analytics';
  answer: string;
  highlights: string[];
  matchedRows: WorkspaceMatchedRow[];
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

export class WorkspaceService {
  constructor(private readonly db: FinomalDatabase) {}

  listDatasets(caller?: AuthenticatedCaller, scopePreference?: 'bank' | 'consumer' | 'auto'): WorkspaceDatasetInfo[] {
    const isBank = Boolean(caller?.bankRole);
    const useBank = scopePreference === 'bank' ? isBank : scopePreference === 'consumer' ? false : isBank;

    if (useBank && caller?.bankRole) {
      const monitoring = this.db.listMonitoringEvents({ limit: 200 });
      const beneficiaries = this.db.listBeneficiaryIntel();
      const reports = this.db.listFraudReports();
      const cases = this.db.listInvestigationCases();

      return [
        {
          id: 'monitoring_stream',
          title: 'Transaction Monitoring Stream',
          description: 'Live consented consumer alerts and simulated bank payment risk feeds.',
          recordCount: monitoring.length,
          scope: 'bank',
          sampleQuestions: [
            'Which transactions have CRITICAL risk scores?',
            'Summarize the top fraud indicators across recent monitoring events.',
            'What is the total INR exposure in HIGH and CRITICAL alerts?',
          ],
        },
        {
          id: 'beneficiary_registry',
          title: 'Beneficiary Risk Registry',
          description: 'Flagged UPI beneficiaries, report counts, and linked mule cluster IDs.',
          recordCount: beneficiaries.length,
          scope: 'bank',
          sampleQuestions: [
            'Which beneficiaries belong to active mule clusters?',
            'List the highest-risk flagged UPI IDs and their report counts.',
            'Which beneficiaries are verified legitimate merchants?',
          ],
        },
        {
          id: 'fraud_reports_queue',
          title: 'Consumer Fraud Reports',
          description: 'Citizen-submitted scam complaints, fraud categories, and review status.',
          recordCount: reports.length,
          scope: 'bank',
          sampleQuestions: [
            'How many fraud complaints are currently pending review?',
            'What are the most common scam categories reported by consumers?',
            'Show recently confirmed fraud UPI IDs.',
          ],
        },
        {
          id: 'investigation_cases',
          title: 'Investigation Cases',
          description: 'Escalated bank security investigations, severity levels, and case outcomes.',
          recordCount: cases.length,
          scope: 'bank',
          sampleQuestions: [
            'Which critical investigation cases remain open?',
            'Summarize findings across escalated investigation cases.',
            'Show investigation cases linked to KYC or refund scams.',
          ],
        },
      ];
    }

    if (caller) {
      const myHistory = this.db.listHistory(100, caller.uid);
      const beneficiaries = this.db.listBeneficiaryIntel();
      const myReports = this.db.listFraudReports(caller.uid);

      return [
        {
          id: 'my_safety_checks',
          title: 'My UPI Safety Checks',
          description: 'Your personal analysed UPI payments, 0–100 risk scores, and alert history.',
          recordCount: myHistory.length,
          scope: 'consumer',
          sampleQuestions: [
            'Which of my recent UPI checks had suspicious or high-risk alerts?',
            'How many payments did I safely cancel?',
            'Summarize my personal risk check history.',
          ],
        },
        {
          id: 'beneficiary_registry',
          title: 'Beneficiary Risk Registry',
          description: 'Synthetic & community-reported UPI risk profiles and merchant verification records.',
          recordCount: beneficiaries.length,
          scope: 'public',
          sampleQuestions: [
            'Which sample UPI IDs are flagged for KYC or refund scams?',
            'Show verified low-risk demo merchants.',
            'Which recipients have the highest synthetic report counts?',
          ],
        },
        {
          id: 'my_fraud_reports',
          title: 'My Fraud Complaints',
          description: 'Fraud reports you submitted to FINOMAL Bank Intelligence and their status.',
          recordCount: myReports.length,
          scope: 'consumer',
          sampleQuestions: [
            'What is the current review status of my fraud reports?',
            'Summarize the suspect UPI IDs I reported.',
            'Have any of my complaints been resolved or confirmed?',
          ],
        },
      ];
    }

    const beneficiaries = this.db.listBeneficiaryIntel();
    return [
      {
        id: 'beneficiary_registry',
        title: 'Synthetic Beneficiary Registry',
        description: 'Public synthetic UPI risk profiles, scam categories, and merchant verification status.',
        recordCount: beneficiaries.length,
        scope: 'public',
        sampleQuestions: [
          'Which synthetic UPI IDs carry critical KYC or refund scam risk?',
          'List verified low-risk demo merchants.',
          'Which recipients belong to mule clusters?',
        ],
      },
      {
        id: 'demo_transactions',
        title: 'Synthetic UPI Check Scenarios',
        description: 'Pre-configured UPI QR & payment risk scenarios from the Central AI Fraud Engine.',
        recordCount: SYNTHETIC_DEMO_QR_CASES.length,
        scope: 'public',
        sampleQuestions: [
          'Compare all 4 synthetic UPI risk scenarios.',
          'Which demo QR case demonstrates a high-risk KYC scam?',
          'Explain why unknown recipients are not marked safe.',
        ],
      },
    ];
  }

  async askDataset(params: {
    datasetId: WorkspaceDatasetId;
    question: string;
    language: Language;
    caller?: AuthenticatedCaller;
  }): Promise<{ ok: true; data: WorkspaceAskResult } | { ok: false; status: number; error: string; message: string }> {
    const { datasetId, question, language, caller } = params;
    const langMeta = LANGUAGE_BY_CODE[language] ?? LANGUAGE_BY_CODE.en;

    const isBankDataset =
      datasetId === 'monitoring_stream' ||
      datasetId === 'fraud_reports_queue' ||
      datasetId === 'investigation_cases';

    if (isBankDataset && (!caller || !caller.bankRole)) {
      return {
        ok: false,
        status: caller ? 403 : 401,
        error: caller ? 'FORBIDDEN' : 'UNAUTHORIZED',
        message: 'FINOMAL Bank Intelligence role is required to query enterprise datasets.',
      };
    }

    const isConsumerPrivate = datasetId === 'my_safety_checks' || datasetId === 'my_fraud_reports';
    if (isConsumerPrivate && !caller) {
      return {
        ok: false,
        status: 401,
        error: 'UNAUTHORIZED',
        message: 'Sign in to query your personal FINOMAL Consumer dataset.',
      };
    }

    let datasetTitle = '';
    let snapshotRows: Array<Record<string, unknown>> = [];
    let matchedRows: WorkspaceMatchedRow[] = [];
    let deterministicSummary = '';
    let highlights: string[] = [];

    const qLower = question.toLowerCase();

    if (datasetId === 'monitoring_stream') {
      datasetTitle = 'Transaction Monitoring Stream';
      const events = this.db.listMonitoringEvents({ limit: 80 });
      const critical = events.filter((e) => e.riskTier === 'CRITICAL');
      const high = events.filter((e) => e.riskTier === 'HIGH');
      const exposure = events
        .filter((e) => e.riskTier === 'HIGH' || e.riskTier === 'CRITICAL')
        .reduce((s, e) => s + e.amount, 0);

      const keywordFiltered = events.filter(
        (e) =>
          e.beneficiaryUpiId.toLowerCase().includes(qLower) ||
          e.riskTier.toLowerCase().includes(qLower) ||
          e.topReason.toLowerCase().includes(qLower) ||
          e.triageStatus.toLowerCase().includes(qLower)
      );
      const displaySet = (keywordFiltered.length > 0 ? keywordFiltered : [...critical, ...high, ...events]).slice(0, 6);

      snapshotRows = events.slice(0, 25).map((e) => ({
        upiId: e.beneficiaryUpiId,
        amountInr: e.amount,
        riskScore: e.riskScore,
        riskTier: e.riskTier,
        channel: e.channel,
        triageStatus: e.triageStatus,
        topReason: e.topReason,
      }));
      matchedRows = displaySet.map((e) => ({
        id: e.eventId,
        primaryLabel: e.beneficiaryUpiId,
        secondaryLabel: e.topReason,
        riskTag: `${e.riskTier} · ${e.riskScore}/100`,
        amountInr: e.amount,
      }));
      highlights = [
        `Total events analysed: ${events.length}`,
        `Critical alerts: ${critical.length} · High-risk alerts: ${high.length}`,
        `High/Critical exposure: ₹${exposure.toLocaleString('en-IN')}`,
      ];
      deterministicSummary = `Across ${events.length} monitoring stream events, there are ${critical.length} CRITICAL and ${high.length} HIGH risk transactions totalling ₹${exposure.toLocaleString('en-IN')} in elevated-risk exposure.${critical[0] ? ` Highest active alert: ${critical[0].beneficiaryUpiId} (${critical[0].riskScore}/100 — ${critical[0].topReason}).` : ''}`;
    } else if (datasetId === 'beneficiary_registry') {
      datasetTitle = 'Beneficiary Risk Registry';
      const items = this.db.listBeneficiaryIntel();
      const flagged = items.filter((b) => b.riskTier === 'HIGH' || b.riskTier === 'CRITICAL');
      const verified = items.filter((b) => b.verifiedMerchant);
      const clustered = items.filter((b) => Boolean(b.clusterId));

      const filtered = items.filter(
        (b) =>
          b.upiId.toLowerCase().includes(qLower) ||
          b.label.toLowerCase().includes(qLower) ||
          (b.clusterId && b.clusterId.toLowerCase().includes(qLower)) ||
          b.riskTier.toLowerCase().includes(qLower)
      );
      const displaySet = (filtered.length > 0 ? filtered : items).slice(0, 6);

      snapshotRows = items.slice(0, 25).map((b) => ({
        upiId: b.upiId,
        label: b.label,
        riskTier: b.riskTier,
        riskScore: b.riskScore,
        reportCount: b.reportCount,
        verifiedMerchant: b.verifiedMerchant,
        clusterId: b.clusterId ?? null,
      }));
      matchedRows = displaySet.map((b) => ({
        id: b.beneficiaryKey,
        primaryLabel: b.upiId,
        secondaryLabel: `${b.label}${b.clusterId ? ` · Cluster ${b.clusterId}` : ''}`,
        riskTag: `${b.riskTier} · ${b.reportCount} reports`,
      }));
      highlights = [
        `Total beneficiary records: ${items.length}`,
        `High/Critical flagged accounts: ${flagged.length}`,
        `Linked to mule clusters: ${clustered.length} · Verified merchants: ${verified.length}`,
      ];
      deterministicSummary = `The Beneficiary Risk Registry holds ${items.length} records: ${flagged.length} HIGH/CRITICAL accounts, ${clustered.length} linked to mule clusters, and ${verified.length} verified merchants.`;
    } else if (datasetId === 'fraud_reports_queue') {
      datasetTitle = 'Consumer Fraud Reports';
      const reports = this.db.listFraudReports();
      const pending = reports.filter((r) => r.status === 'submitted' || r.status === 'under_review');
      const confirmed = reports.filter((r) => r.status === 'confirmed_fraud');

      snapshotRows = reports.slice(0, 25).map((r) => ({
        reportId: r.reportId,
        suspectUpiId: r.suspectUpiId,
        fraudType: r.fraudType,
        status: r.status,
        amountLost: r.amountLost ?? null,
      }));
      matchedRows = reports.slice(0, 6).map((r) => ({
        id: r.reportId,
        primaryLabel: r.suspectUpiId,
        secondaryLabel: `${r.fraudType.replace(/_/g, ' ')} — ${r.description}`,
        riskTag: r.status.replace(/_/g, ' ').toUpperCase(),
        amountInr: r.amountLost ?? null,
      }));
      highlights = [
        `Total consumer complaints: ${reports.length}`,
        `Pending / under review: ${pending.length}`,
        `Confirmed fraud: ${confirmed.length}`,
      ];
      deterministicSummary = `There are ${reports.length} consumer fraud complaints (${pending.length} pending triage and ${confirmed.length} confirmed fraud).`;
    } else if (datasetId === 'investigation_cases') {
      datasetTitle = 'Investigation Cases';
      const cases = this.db.listInvestigationCases();
      const openCases = cases.filter((c) => c.status !== 'closed');
      const criticalCases = cases.filter((c) => c.severity === 'CRITICAL');

      snapshotRows = cases.slice(0, 25).map((c) => ({
        caseId: c.caseId,
        title: c.title,
        targetUpiId: c.targetUpiId,
        severity: c.severity,
        status: c.status,
      }));
      matchedRows = cases.slice(0, 6).map((c) => ({
        id: c.caseId,
        primaryLabel: `${c.title} (${c.targetUpiId})`,
        secondaryLabel: c.findingsSummary ?? 'Active investigation record',
        riskTag: `${c.severity} · ${c.status.toUpperCase()}`,
      }));
      highlights = [
        `Total investigation cases: ${cases.length}`,
        `Active / open cases: ${openCases.length}`,
        `Critical severity: ${criticalCases.length}`,
      ];
      deterministicSummary = `There are ${cases.length} investigation cases (${openCases.length} currently active/open, ${criticalCases.length} marked CRITICAL).`;
    } else if (datasetId === 'my_safety_checks' && caller) {
      datasetTitle = 'My UPI Safety Checks';
      const history = this.db.listHistory(50, caller.uid);
      const flagged = history.filter((h) => h.riskTier && h.riskTier !== 'LOW');
      const cancelled = history.filter((h) => h.decision === 'cancelled');

      snapshotRows = history.slice(0, 25).map((h) => ({
        upiId: h.upiId,
        amountInr: h.amount,
        riskScore: h.riskScore ?? 0,
        riskTier: h.riskTier ?? 'LOW',
        decision: h.decision,
        headline: h.headlineEn,
      }));
      matchedRows = history.slice(0, 6).map((h) => ({
        id: h.evaluationId,
        primaryLabel: h.upiId,
        secondaryLabel: h.headlineEn,
        riskTag: `${h.riskTier ?? 'LOW'} · ${h.riskScore ?? 0}/100`,
        amountInr: h.amount,
      }));
      highlights = [
        `Your analysed checks: ${history.length}`,
        `Medium / High / Critical alerts: ${flagged.length}`,
        `Payments safely cancelled: ${cancelled.length}`,
      ];
      deterministicSummary = `You have analysed ${history.length} UPI transactions: ${flagged.length} triggered elevated alerts and ${cancelled.length} were safely cancelled.`;
    } else if (datasetId === 'my_fraud_reports' && caller) {
      datasetTitle = 'My Fraud Complaints';
      const reports = this.db.listFraudReports(caller.uid);
      snapshotRows = reports.map((r) => ({
        reportId: r.reportId,
        suspectUpiId: r.suspectUpiId,
        fraudType: r.fraudType,
        status: r.status,
      }));
      matchedRows = reports.slice(0, 6).map((r) => ({
        id: r.reportId,
        primaryLabel: r.suspectUpiId,
        secondaryLabel: r.description,
        riskTag: r.status.replace(/_/g, ' ').toUpperCase(),
        amountInr: r.amountLost ?? null,
      }));
      highlights = [`Submitted reports: ${reports.length}`];
      deterministicSummary =
        reports.length === 0
          ? 'You have not submitted any fraud complaints yet.'
          : `You have ${reports.length} submitted fraud complaint(s); latest target is ${reports[0].suspectUpiId} (${reports[0].status.replace(/_/g, ' ')}).`;
    } else {
      datasetTitle = 'Synthetic UPI Check Scenarios';
      snapshotRows = SYNTHETIC_DEMO_QR_CASES.map((d) => ({
        id: d.id,
        label: d.labelEn,
        upiId: d.upiId,
        amountInr: d.amount,
        expectedCategory: d.expectedCategory,
        description: d.descriptionEn,
      }));
      matchedRows = SYNTHETIC_DEMO_QR_CASES.map((d) => ({
        id: d.id,
        primaryLabel: d.upiId,
        secondaryLabel: d.descriptionEn,
        riskTag: d.expectedCategory,
        amountInr: d.amount,
      }));
      highlights = [
        `Available synthetic scenarios: ${SYNTHETIC_DEMO_QR_CASES.length}`,
        'Covers Normal, Suspicious Refund, High-Risk KYC, and Unknown Recipient',
      ];
      deterministicSummary = `There are ${SYNTHETIC_DEMO_QR_CASES.length} synthetic UPI QR scenarios covering Normal Retail, Suspicious Refund Trap, High-Risk KYC Scam, and Unknown Recipient.`;
    }

    const ai = getGeminiClient();
    if (ai) {
      try {
        const prompt = `You are FINOMAL Workspace AI Data Analyst. Answer the user's question concisely (2-4 sentences) strictly grounded in the provided JSON dataset rows.
Respond exclusively in ${langMeta.englishName} (${langMeta.nativeName}, BCP-47 ${langMeta.bcp47}).
Never invent fake records or ask for PINs/OTPs/API keys.

Dataset: ${datasetTitle}
Total Records: ${snapshotRows.length}
Question: ${question}
Dataset Snapshot JSON:
${JSON.stringify(snapshotRows.slice(0, 20))}`;

        const response = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: prompt,
        });

        const aiText = response.text?.trim();
        if (!aiText) {
          return {
            ok: false,
            status: 502,
            error: 'AI_EMPTY_RESPONSE',
            message: 'Gemini returned an empty response for this dataset query.',
          };
        }

        return {
          ok: true,
          data: {
            datasetId,
            datasetTitle,
            language,
            languageName: `${langMeta.nativeName} (${langMeta.englishName})`,
            engine: 'gemini-4-hydrogen',
            answer: aiText,
            highlights,
            matchedRows,
          },
        };
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Unable to complete Gemini Workspace query.';
        return {
          ok: false,
          status: 502,
          error: 'GEMINI_QUERY_FAILED',
          message,
        };
      }
    }

    const langPrefix =
      language === 'en'
        ? ''
        : `[${langMeta.nativeName} (${langMeta.englishName})] `;

    return {
      ok: true,
      data: {
        datasetId,
        datasetTitle,
        language,
        languageName: `${langMeta.nativeName} (${langMeta.englishName})`,
        engine: 'finomal-sql-analytics',
        answer: `${langPrefix}${deterministicSummary}`,
        highlights,
        matchedRows,
      },
    };
  }
}
