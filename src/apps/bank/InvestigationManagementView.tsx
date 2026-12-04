import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, FileText, FolderPlus, Lock, MessageSquarePlus } from 'lucide-react';
import { getEcosystemCopy } from '../../i18n/ecosystemLocalization';
import { apiRequest } from '../../lib/apiClient';
import {
  syncFraudReportStatusToFirestore,
  syncInvestigationCaseToFirestore,
  syncInvestigationNoteToFirestore,
} from '../../lib/firebase';
import type {
  AuditLogRecord,
  BankRole,
  FraudReportRecord,
  FraudReportStatus,
  InvestigationCaseRecord,
  InvestigationNoteRecord,
  InvestigationStatus,
  Language,
} from '../../shared/types';
import { validateUpiId } from '../../shared/upiParser';

interface InvestigationManagementViewProps {
  role: BankRole;
  language: Language;
  cases: InvestigationCaseRecord[];
  reports: FraudReportRecord[];
  auditLogs: AuditLogRecord[];
  onRefresh: () => void;
}

export function InvestigationManagementView({
  role,
  language,
  cases,
  reports,
  auditLogs,
  onRefresh,
}: InvestigationManagementViewProps) {
  const eco = getEcosystemCopy(language);
  const [subTab, setSubTab] = useState<'cases' | 'reports' | 'audit'>('cases');
  const [selectedCase, setSelectedCase] = useState<InvestigationCaseRecord | null>(
    cases[0] ?? null
  );
  const [notes, setNotes] = useState<InvestigationNoteRecord[]>([]);
  const [noteInput, setNoteInput] = useState('');

  // New Case form
  const [newTitle, setNewTitle] = useState('');
  const [newTargetUpi, setNewTargetUpi] = useState('');
  const [newSeverity, setNewSeverity] = useState<'MEDIUM' | 'HIGH' | 'CRITICAL'>('HIGH');
  const [newSummary, setNewSummary] = useState('');
  const [actionMsg, setActionMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const canModify = role === 'admin' || role === 'investigator';

  useEffect(() => {
    if (cases.length === 0) {
      setSelectedCase(null);
      return;
    }
    setSelectedCase((prev) => {
      if (!prev) return cases[0];
      return cases.find((c) => c.caseId === prev.caseId) ?? cases[0];
    });
  }, [cases]);

  useEffect(() => {
    if (!selectedCase) {
      setNotes([]);
      return;
    }
    void apiRequest<{ notes: InvestigationNoteRecord[] }>(
      `/api/v1/bank/investigations/${selectedCase.caseId}/notes`,
      { requireAuth: true }
    )
      .then((res) => setNotes(res.notes))
      .catch(() => setNotes([]));
  }, [selectedCase]);

  const handleCreateCase = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setActionMsg(null);
    const check = validateUpiId(newTargetUpi);
    if (!check.valid) {
      setErrorMsg(check.errorMessage ?? 'Invalid target UPI ID.');
      return;
    }
    try {
      const res = await apiRequest<{ caseRecord: InvestigationCaseRecord }>(
        '/api/v1/bank/investigations',
        {
          method: 'POST',
          requireAuth: true,
          body: {
            title: newTitle.trim(),
            targetUpiId: check.normalized,
            severity: newSeverity,
            findingsSummary: newSummary.trim() || undefined,
          },
        }
      );
      void syncInvestigationCaseToFirestore(res.caseRecord).catch(() => {});
      setActionMsg(`Created case ${res.caseRecord.caseId}.`);
      setNewTitle('');
      setNewTargetUpi('');
      setNewSummary('');
      setSelectedCase(res.caseRecord);
      onRefresh();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to create case.');
    }
  };

  const handleUpdateCaseStatus = async (caseId: string, status: InvestigationStatus) => {
    setErrorMsg(null);
    setActionMsg(null);
    try {
      const res = await apiRequest<{ caseRecord: InvestigationCaseRecord }>(
        `/api/v1/bank/investigations/${caseId}`,
        {
          method: 'PATCH',
          requireAuth: true,
          body: { status },
        }
      );
      void syncInvestigationCaseToFirestore(res.caseRecord).catch(() => {});
      setSelectedCase(res.caseRecord);
      setActionMsg(`Updated case ${caseId} status to ${eco.investigationStatuses[status]}.`);
      onRefresh();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to update case status.');
    }
  };

  const handleAddNote = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedCase || noteInput.trim().length < 2) return;
    setErrorMsg(null);
    try {
      const res = await apiRequest<{ note: InvestigationNoteRecord }>(
        `/api/v1/bank/investigations/${selectedCase.caseId}/notes`,
        {
          method: 'POST',
          requireAuth: true,
          body: { content: noteInput.trim() },
        }
      );
      void syncInvestigationNoteToFirestore(res.note).catch(() => {});
      setNotes((prev) => [res.note, ...prev]);
      setNoteInput('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to add findings note.');
    }
  };

  const handleTriageReport = async (
    reportId: string,
    status: FraudReportStatus,
    resolutionSummary: string
  ) => {
    setErrorMsg(null);
    setActionMsg(null);
    try {
      await apiRequest(`/api/v1/bank/reports-queue/${reportId}`, {
        method: 'PATCH',
        requireAuth: true,
        body: { status, resolutionSummary },
      });
      void syncFraudReportStatusToFirestore(reportId, status, resolutionSummary).catch(() => {});
      setActionMsg(`Report ${reportId} updated to ${eco.reportStatuses[status]}.`);
      onRefresh();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to update report status.');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            {eco.bankInvestigations.title}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
            {eco.bankInvestigations.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 self-start">
          <button
            type="button"
            onClick={() => setSubTab('cases')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              subTab === 'cases'
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {eco.bankInvestigations.tabCases} ({cases.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('reports')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              subTab === 'reports'
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {eco.bankInvestigations.tabReports} ({reports.length})
          </button>
          {canModify && (
            <button
              type="button"
              onClick={() => setSubTab('audit')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                subTab === 'audit'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {eco.bankInvestigations.tabAudit} ({auditLogs.length})
            </button>
          )}
        </div>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200"
        >
          {errorMsg}
        </div>
      )}
      {actionMsg && (
        <div
          role="status"
          className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{actionMsg}</span>
        </div>
      )}

      {subTab === 'cases' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Case List & Create Form */}
          <div className="space-y-4">
            <form
              onSubmit={(e) => void handleCreateCase(e)}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3"
            >
              <div className="flex items-center gap-2">
                <FolderPlus className="w-4 h-4 text-indigo-600" aria-hidden="true" />
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  {eco.bankInvestigations.openNewCase}
                </h2>
              </div>
              <input
                type="text"
                required
                minLength={4}
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder={eco.bankInvestigations.titlePlaceholder}
                className="w-full min-h-[38px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 text-xs"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  required
                  value={newTargetUpi}
                  onChange={(e) => setNewTargetUpi(e.target.value)}
                  placeholder={eco.bankInvestigations.targetUpiPlaceholder}
                  className="w-full min-h-[38px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 text-xs font-mono"
                />
                <select
                  value={newSeverity}
                  onChange={(e) =>
                    setNewSeverity(e.target.value as 'MEDIUM' | 'HIGH' | 'CRITICAL')
                  }
                  className="w-full min-h-[38px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2 text-xs"
                >
                  <option value="MEDIUM">{eco.riskTiers.MEDIUM}</option>
                  <option value="HIGH">{eco.riskTiers.HIGH}</option>
                  <option value="CRITICAL">{eco.riskTiers.CRITICAL}</option>
                </select>
              </div>
              <input
                type="text"
                value={newSummary}
                onChange={(e) => setNewSummary(e.target.value)}
                placeholder={eco.bankInvestigations.summaryPlaceholder}
                className="w-full min-h-[38px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 text-xs"
              />
              <button
                type="submit"
                className="w-full min-h-[38px] rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
              >
                {eco.bankInvestigations.createCaseBtn}
              </button>
            </form>

            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
              {cases.map((c) => (
                <button
                  key={c.caseId}
                  type="button"
                  onClick={() => setSelectedCase(c)}
                  className={`w-full p-4 text-start transition-colors cursor-pointer ${
                    selectedCase?.caseId === c.caseId
                      ? 'bg-indigo-50/70 dark:bg-indigo-950/40'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {c.title}
                    </span>
                    <span className="text-[11px] font-bold uppercase text-indigo-600 dark:text-indigo-400">
                      {eco.investigationStatuses[c.status]}
                    </span>
                  </div>
                  <p className="text-[11px] font-mono text-slate-500 mt-1 truncate">
                    {c.targetUpiId} · {eco.riskTiers[c.severity]}
                  </p>
                </button>
              ))}
              {cases.length === 0 && (
                <p className="p-6 text-center text-xs text-slate-500">
                  {eco.bankInvestigations.noCases}
                </p>
              )}
            </div>
          </div>

          {/* Right: Case Details & Notes */}
          <div className="lg:col-span-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-5 self-start">
            {!selectedCase ? (
              <p className="py-12 text-center text-xs text-slate-500">
                {eco.bankInvestigations.selectCaseHint}
              </p>
            ) : (
              <>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div>
                    <p className="text-[11px] font-mono text-slate-500">{selectedCase.caseId}</p>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                      {selectedCase.title}
                    </h2>
                    <p className="text-xs font-mono text-slate-600 dark:text-slate-300 mt-1">
                      {eco.bankInvestigations.targetLabel}: {selectedCase.targetUpiId} ·{' '}
                      {eco.bankInvestigations.severityLabel}: {eco.riskTiers[selectedCase.severity]}
                    </p>
                    {selectedCase.findingsSummary && (
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-2">
                        {selectedCase.findingsSummary}
                      </p>
                    )}
                  </div>

                  {canModify && (
                    <div className="flex flex-wrap gap-1.5 shrink-0">
                      {(['open', 'investigating', 'escalated', 'closed'] as InvestigationStatus[]).map(
                        (st) => {
                          const locked = selectedCase.status === 'closed' && role !== 'admin';
                          return (
                            <button
                              key={st}
                              type="button"
                              disabled={locked}
                              onClick={() => void handleUpdateCaseStatus(selectedCase.caseId, st)}
                              className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold border cursor-pointer disabled:opacity-40 ${
                                selectedCase.status === st
                                  ? 'border-indigo-600 bg-indigo-600 text-white'
                                  : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                              }`}
                            >
                              {eco.investigationStatuses[st]}
                            </button>
                          );
                        }
                      )}
                    </div>
                  )}
                </div>

                {selectedCase.status === 'closed' && (
                  <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs text-slate-600 dark:text-slate-300 flex items-center gap-2">
                    <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{eco.bankInvestigations.closedLockMsg}</span>
                  </div>
                )}

                {canModify && selectedCase.status !== 'closed' && (
                  <form onSubmit={(e) => void handleAddNote(e)} className="flex gap-2">
                    <input
                      type="text"
                      required
                      minLength={2}
                      value={noteInput}
                      onChange={(e) => setNoteInput(e.target.value)}
                      placeholder={eco.bankInvestigations.addNotePlaceholder}
                      className="flex-1 min-h-[42px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 text-xs"
                    />
                    <button
                      type="submit"
                      className="min-h-[42px] px-4 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <MessageSquarePlus className="w-4 h-4" aria-hidden="true" />
                      <span>{eco.bankInvestigations.addNoteBtn}</span>
                    </button>
                  </form>
                )}

                <div className="space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {eco.bankInvestigations.caseNotesTitle} ({notes.length})
                  </h3>
                  {notes.length === 0 ? (
                    <p className="text-xs text-slate-500">{eco.bankInvestigations.noNotesYet}</p>
                  ) : (
                    <div className="space-y-2">
                      {notes.map((n) => (
                        <div
                          key={n.noteId}
                          className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 text-xs space-y-1"
                        >
                          <div className="flex items-center justify-between text-[11px] text-slate-500">
                            <span className="font-semibold text-slate-700 dark:text-slate-300">
                              {n.authorEmail}
                            </span>
                            <span className="tabular-nums">
                              {new Date(n.createdAt).toLocaleString('en-IN', {
                                dateStyle: 'medium',
                                timeStyle: 'short',
                              })}
                            </span>
                          </div>
                          <p className="text-slate-800 dark:text-slate-200">{n.content}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {subTab === 'reports' && (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
          {reports.map((rep) => (
            <div key={rep.reportId} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold font-mono text-slate-900 dark:text-white">
                    {rep.suspectUpiId}
                  </span>
                  <span className="text-[11px] font-bold uppercase text-indigo-600 dark:text-indigo-400">
                    {eco.reportStatuses[rep.status]}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">{rep.description}</p>
                <p className="text-[11px] text-slate-400">
                  {eco.bankInvestigations.reporterLabel}: {rep.reporterEmail} ·{' '}
                  {eco.bankInvestigations.categoryLabel}:{' '}
                  {eco.consumerReports.fraudTypes[rep.fraudType] ?? rep.fraudType}
                </p>
              </div>
              {canModify && (
                <div className="flex flex-wrap gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      void handleTriageReport(
                        rep.reportId,
                        'under_review',
                        'Assigned to Bank Fraud Investigator for cluster verification.'
                      )
                    }
                    className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                  >
                    {eco.bankInvestigations.markUnderReviewBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      void handleTriageReport(
                        rep.reportId,
                        'confirmed_fraud',
                        'Confirmed scam account; added to Central AI Engine high-risk registry.'
                      )
                    }
                    className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold cursor-pointer"
                  >
                    {eco.bankInvestigations.confirmFraudBtn}
                  </button>
                </div>
              )}
            </div>
          ))}
          {reports.length === 0 && (
            <p className="p-8 text-center text-xs text-slate-500">
              {eco.bankInvestigations.noReportsYet}
            </p>
          )}
        </div>
      )}

      {subTab === 'audit' && canModify && (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
          {auditLogs.map((log) => (
            <div key={log.logId} className="p-4 flex items-start justify-between gap-3 text-xs">
              <div className="flex items-start gap-2.5">
                <FileText className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {log.action} · <span className="font-mono">{log.targetId}</span>
                  </p>
                  <p className="text-slate-600 dark:text-slate-300 mt-0.5">{log.summary}</p>
                </div>
              </div>
              <div className="text-end shrink-0 text-[11px] text-slate-400">
                <p className="uppercase font-semibold">{log.actorRole}</p>
                <p className="tabular-nums">
                  {new Date(log.createdAt).toLocaleString('en-IN', {
                    dateStyle: 'short',
                    timeStyle: 'short',
                  })}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
