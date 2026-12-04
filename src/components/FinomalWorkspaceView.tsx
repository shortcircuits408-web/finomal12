import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { getEcosystemCopy, localizeFeedMessage } from '../i18n/ecosystemLocalization';
import { LANGUAGE_BY_CODE } from '../i18n/languages';
import { apiRequest } from '../lib/apiClient';
import type { Language } from '../shared/types';
import type { WorkspaceAskResult, WorkspaceDatasetId, WorkspaceDatasetInfo } from '../server/services/workspaceService';
import { FeedsLanguageButton } from './FeedsLanguageButton';

interface FinomalWorkspaceViewProps {
  scope: 'bank' | 'consumer' | 'auto';
  language: Language;
  requireAuth: boolean;
  onOpenLanguagePicker: () => void;
  onBackToPortal?: () => void;
}

export function FinomalWorkspaceView({
  scope,
  language,
  requireAuth,
  onOpenLanguagePicker,
  onBackToPortal,
}: FinomalWorkspaceViewProps) {
  const [datasets, setDatasets] = useState<WorkspaceDatasetInfo[]>([]);
  const [selectedId, setSelectedId] = useState<WorkspaceDatasetId | null>(null);
  const [question, setQuestion] = useState('');
  const [loadingDatasets, setLoadingDatasets] = useState(true);
  const [asking, setAsking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<WorkspaceAskResult | null>(null);

  const eco = getEcosystemCopy(language);
  const langMeta = LANGUAGE_BY_CODE[language] ?? LANGUAGE_BY_CODE.en;

  const loadDatasets = useCallback(async () => {
    setLoadingDatasets(true);
    setError(null);
    try {
      const res = await apiRequest<{ datasets: WorkspaceDatasetInfo[] }>(
        `/api/v1/workspace/datasets?scope=${scope}`,
        { requireAuth }
      );
      setDatasets(res.datasets);
      setSelectedId((prev) =>
        prev && res.datasets.some((d) => d.id === prev)
          ? prev
          : res.datasets[0]?.id ?? null
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load datasets.');
    } finally {
      setLoadingDatasets(false);
    }
  }, [scope, requireAuth]);

  useEffect(() => {
    void loadDatasets();
  }, [loadDatasets]);

  const selectedDataset = datasets.find((d) => d.id === selectedId) ?? null;

  const runAsk = async (promptText: string, datasetId: WorkspaceDatasetId | null) => {
    if (!datasetId) {
      setError('Please choose a dataset first.');
      return;
    }
    const clean = promptText.trim();
    if (clean.length < 3) {
      setError('Enter a question about the selected dataset.');
      return;
    }
    setAsking(true);
    setError(null);
    try {
      const res = await apiRequest<WorkspaceAskResult>('/api/v1/workspace/ask', {
        method: 'POST',
        requireAuth,
        body: {
          datasetId,
          question: clean,
          language,
        },
      });
      setResult(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to answer workspace query.');
    } finally {
      setAsking(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void runAsk(question, selectedId);
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      {onBackToPortal && (
        <div className="mb-4 flex items-center justify-between">
          <button
            type="button"
            onClick={onBackToPortal}
            className="min-h-[38px] px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{eco.common.ecosystemPortal}</span>
          </button>
        </div>
      )}

      {/* Minimalist White SaaS Workspace Shell */}
      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-[0_12px_40px_rgba(15,23,42,0.06)] overflow-hidden text-slate-950">
        {/* 1. Top Gradient Header */}
        <div
          aria-hidden="true"
          className="h-3 w-full rounded-t-3xl"
          style={{
            background:
              'linear-gradient(90deg, #F97316 0%, #EF4444 28%, #9333EA 66%, #2563EB 100%)',
          }}
        />

        <div className="px-6 sm:px-12 pt-8 sm:pt-11 pb-10 sm:pb-12 space-y-8">
          {/* 2. Workspace Label + Language Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2.5">
              <span
                className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block shrink-0"
                aria-hidden="true"
              />
              <span className="text-xs font-semibold tracking-[0.16em] text-slate-800 uppercase">
                FINOMAL WORKSPACE
              </span>
            </div>

            <FeedsLanguageButton
              language={language}
              onClick={onOpenLanguagePicker}
              prefixLabel={eco.feedsLanguagePrefix}
              variant="minimal"
            />
          </div>

          {/* 3. Main Two-Line Heading (Left) + 4. Description (Right) */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-950 leading-[1.08]">
              {eco.workspace.headingLine1}
              <br />
              {eco.workspace.headingLine2}
            </h1>

            <p className="text-sm text-slate-500 max-w-sm leading-relaxed md:text-right">
              {eco.workspace.description}
            </p>
          </div>

          {/* 5. Dataset Selection Card */}
          <section
            aria-labelledby="workspace-step-1-title"
            className="rounded-2xl bg-white border border-slate-200/80 shadow-[0_6px_28px_rgba(15,23,42,0.06)] p-6 sm:p-8 space-y-6"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="w-7 h-7 rounded-full bg-slate-950 text-white text-xs font-bold inline-flex items-center justify-center shrink-0 tabular-nums"
                >
                  1
                </span>
                <h2
                  id="workspace-step-1-title"
                  className="text-lg font-semibold text-slate-950"
                >
                  {eco.workspace.chooseDataset}
                </h2>
              </div>

              <span className="text-xs text-slate-500">
                {langMeta.nativeName}
              </span>
            </div>

            {loadingDatasets ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[0, 1].map((idx) => (
                  <div
                    key={idx}
                    className="h-24 rounded-xl bg-slate-50 animate-pulse"
                  />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {datasets.map((ds) => {
                  const active = ds.id === selectedId;
                  return (
                    <button
                      key={ds.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(ds.id);
                        setError(null);
                      }}
                      aria-pressed={active}
                      className={`rounded-xl p-4 sm:p-5 text-start transition-all border cursor-pointer ${
                        active
                          ? 'bg-white border-slate-950 shadow-sm'
                          : 'bg-slate-50 border-transparent hover:bg-slate-100/90'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-sm font-semibold text-slate-950">
                          {eco.workspace.datasetTitles[ds.id] ?? ds.title}
                        </span>
                        <span className="text-xs font-mono text-slate-500 tabular-nums shrink-0">
                          {ds.recordCount} {eco.common.rowsSuffix}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                        {eco.workspace.datasetDescriptions[ds.id] ?? ds.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Clean Question Input Bar */}
            {selectedDataset && (
              <div className="pt-5 border-t border-slate-100 space-y-4">
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder={eco.workspace.askPlaceholder}
                    aria-label="Ask anything about the selected dataset"
                    className="flex-1 min-h-[46px] rounded-xl bg-slate-50 border border-slate-200/80 px-4 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-950"
                  />
                  <button
                    type="submit"
                    disabled={asking}
                    className="min-h-[46px] px-5 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 disabled:opacity-60 text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{asking ? eco.workspace.askingButton : eco.workspace.askButton}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </form>

                {/* Suggested Quick Queries */}
                <div className="flex flex-wrap gap-2">
                  {selectedDataset.sampleQuestions.map((sample) => (
                    <button
                      key={sample}
                      type="button"
                      disabled={asking}
                      onClick={() => {
                        setQuestion(sample);
                        void runAsk(sample, selectedDataset.id);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-xs text-slate-600 hover:text-slate-950 transition-colors text-start cursor-pointer"
                    >
                      {sample}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800"
              >
                {error}
              </div>
            )}

            {/* Answer & Matched Records */}
            {result && (
              <div className="pt-5 border-t border-slate-100 space-y-4">
                <div className="rounded-xl bg-slate-50 p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-slate-900">
                      {eco.workspace.answerHeading}
                    </span>
                    <span>
                      {result.datasetTitle} · {result.languageName}
                    </span>
                  </div>
                  <p className="text-sm text-slate-900 leading-relaxed whitespace-pre-line">
                    {result.answer}
                  </p>
                  {result.highlights.length > 0 && (
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 pt-1">
                      {result.highlights.map((h) => (
                        <span key={h} className="tabular-nums">
                          · {h}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {result.matchedRows.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-slate-600">
                      {eco.workspace.matchingRecordsHeading} ({result.matchedRows.length})
                    </p>
                    <div className="divide-y divide-slate-100 rounded-xl border border-slate-200/70 bg-white overflow-hidden">
                      {result.matchedRows.map((row) => (
                        <div
                          key={row.id}
                          className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                        >
                          <div className="min-w-0">
                            <p className="font-mono font-semibold text-slate-950 truncate">
                              {row.primaryLabel}
                            </p>
                            <p className="text-slate-500 truncate mt-0.5">
                              {localizeFeedMessage(row.secondaryLabel, language)}
                            </p>
                          </div>
                          <div className="flex items-center gap-3 shrink-0 font-mono tabular-nums text-slate-700">
                            {typeof row.amountInr === 'number' && (
                              <span>₹{row.amountInr.toLocaleString('en-IN')}</span>
                            )}
                            <span className="font-semibold text-slate-950">{row.riskTag}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
