import {
  AlertTriangle,
  ArrowRight,
  Flag,
  QrCode,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { getEcosystemCopy, localizeFeedMessage } from '../../i18n/ecosystemLocalization';
import { getLocalizedDemoCase } from '../../i18n/riskLocalization';
import type { DemoQrTestCase, Language, RiskTier } from '../../shared/types';
import type { ConsumerDashboardResponse, ConsumerTab } from './types';
import safetyGuideImg from '../../assets/images/upi_safety_guide_1796412901050.jpg';

interface ConsumerDashboardViewProps {
  dashboard: ConsumerDashboardResponse | null;
  demoCases: DemoQrTestCase[];
  language: Language;
  consentEnabled: boolean;
  onNavigate: (tab: ConsumerTab) => void;
  onOpenScanner: () => void;
  onQuickSimulate: (demo: DemoQrTestCase) => void;
}

function tierColorClasses(tier?: RiskTier): string {
  switch (tier) {
    case 'CRITICAL':
      return 'text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800';
    case 'HIGH':
      return 'text-orange-700 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/50 border-orange-200 dark:border-orange-800';
    case 'MEDIUM':
      return 'text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800';
    default:
      return 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800';
  }
}

export function ConsumerDashboardView({
  dashboard,
  demoCases,
  language,
  consentEnabled,
  onNavigate,
  onOpenScanner,
  onQuickSimulate,
}: ConsumerDashboardViewProps) {
  const eco = getEcosystemCopy(language);
  const stats = dashboard?.stats ?? {
    totalAnalysed: 0,
    suspiciousCount: 0,
    criticalOrHighCount: 0,
    cancelledSafeCount: 0,
    reportsSubmitted: 0,
  };

  const recentAlerts = dashboard?.recentAlerts ?? [];

  return (
    <div className="space-y-6">
      {/* Primary Action Banner */}
      <section className="rounded-2xl bg-slate-900 dark:bg-slate-900 border border-slate-800 p-5 sm:p-6 text-white">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-300">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              {eco.consumerDashboard.shieldKicker}
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
              {eco.consumerDashboard.heroTitle}
            </h1>
            <p className="text-sm text-slate-300 max-w-xl">
              {eco.consumerDashboard.heroDesc}
            </p>
          </div>
          <div className="flex flex-wrap sm:flex-col gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('check')}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>{eco.consumerDashboard.checkCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenScanner}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <QrCode className="w-4 h-4" aria-hidden="true" />
              <span>{eco.consumerDashboard.scanCta}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Personal Security KPIs */}
      <section aria-label="Security Metrics" className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {eco.consumerDashboard.kpiAnalysed}
          </p>
          <p className="mt-1.5 text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {stats.totalAnalysed}
          </p>
        </div>
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {eco.consumerDashboard.kpiSuspicious}
          </p>
          <p className="mt-1.5 text-2xl font-bold text-amber-600 dark:text-amber-400 tabular-nums">
            {stats.suspiciousCount}
          </p>
        </div>
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {eco.consumerDashboard.kpiAlerts}
          </p>
          <p className="mt-1.5 text-2xl font-bold text-rose-600 dark:text-rose-400 tabular-nums">
            {stats.criticalOrHighCount}
          </p>
        </div>
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {eco.consumerDashboard.kpiCancelled}
          </p>
          <p className="mt-1.5 text-2xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
            {stats.cancelledSafeCount}
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Security Alerts */}
        <section className="lg:col-span-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-rose-600 dark:text-rose-400" aria-hidden="true" />
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                {eco.consumerDashboard.recentAlertsTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('history')}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
            >
              {eco.consumerDashboard.viewHistory}
            </button>
          </div>

          {recentAlerts.length === 0 ? (
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-dashed border-slate-200 dark:border-slate-800 p-6 text-center space-y-2">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                {eco.consumerDashboard.emptyAlertsTitle}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {eco.consumerDashboard.emptyAlertsDesc}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {recentAlerts.map((item) => {
                const tier = item.riskTier ?? 'MEDIUM';
                return (
                  <div
                    key={item.evaluationId}
                    className="py-3 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold font-mono text-slate-900 dark:text-white truncate">
                        {item.upiId}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {localizeFeedMessage(item.headlineEn, language, tier)} ·{' '}
                        {item.amount
                          ? `₹${item.amount.toLocaleString('en-IN')}`
                          : eco.common.noFixedAmount}
                      </p>
                    </div>
                    <div className="flex items-center gap-2.5 shrink-0">
                      <span
                        className={`px-2.5 py-1 rounded-lg border text-xs font-bold tabular-nums ${tierColorClasses(
                          item.riskTier
                        )}`}
                      >
                        {eco.riskTiers[tier]} · {item.riskScore ?? 0}/100
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* One-Tap Transaction Simulation Bar */}
          {demoCases.length > 0 && (
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
                <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                <span>{eco.consumerDashboard.simulateHeading}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {demoCases.map((demo) => {
                  const localizedDemo = getLocalizedDemoCase(demo, language);
                  return (
                    <button
                      key={demo.id}
                      type="button"
                      onClick={() => onQuickSimulate(demo)}
                      className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 hover:border-blue-500 text-start transition-colors cursor-pointer"
                    >
                      <p className="text-xs font-semibold text-slate-900 dark:text-white">
                        {localizedDemo.label}
                      </p>
                      <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {demo.upiId} · ₹{demo.amount}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* Personal Risk Insights & Fraud Reporting Shortcut */}
        <aside className="space-y-4">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                {eco.consumerDashboard.insightsTitle}
              </h2>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {eco.consumerDashboard.consentLabel}{' '}
              <strong className="text-slate-900 dark:text-white">
                {consentEnabled
                  ? eco.consumerDashboard.consentEnabled
                  : eco.consumerDashboard.consentPrivate}
              </strong>
              . {eco.consumerDashboard.consentDesc}
            </p>
            <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 h-28">
              <img
                src={safetyGuideImg}
                alt={eco.consumerDashboard.safetyReminder}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {eco.consumerDashboard.safetyReminder}
            </p>
            <div className="flex flex-col gap-2 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('beneficiary')}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
              >
                {eco.consumerDashboard.inspectBeneficiaryBtn}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('reports')}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {eco.consumerDashboard.reportFraudBtn} ({stats.reportsSubmitted}{' '}
                  {eco.consumerDashboard.submittedCountSuffix})
                </span>
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
