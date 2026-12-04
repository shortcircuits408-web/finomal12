import { AlertTriangle, HelpCircle, ShieldAlert, ShieldCheck } from 'lucide-react';
import type { RiskCategory } from '../shared/types';

export function getRiskVisualMeta(category: RiskCategory) {
  switch (category) {
    case 'LOW_RISK_INDICATORS':
      return {
        Icon: ShieldCheck,
        textClass: 'text-emerald-700 dark:text-emerald-400',
        surfaceClass:
          'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800',
        iconWrapClass: 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300',
      };
    case 'SUSPICIOUS':
      return {
        Icon: AlertTriangle,
        textClass: 'text-amber-700 dark:text-amber-400',
        surfaceClass:
          'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800',
        iconWrapClass: 'bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300',
      };
    case 'HIGH_RISK':
      return {
        Icon: ShieldAlert,
        textClass: 'text-rose-700 dark:text-rose-400',
        surfaceClass:
          'bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800',
        iconWrapClass: 'bg-rose-100 dark:bg-rose-900/60 text-rose-700 dark:text-rose-300',
      };
    case 'UNKNOWN':
    default:
      return {
        Icon: HelpCircle,
        textClass: 'text-slate-700 dark:text-slate-300',
        surfaceClass:
          'bg-slate-100 dark:bg-slate-800/70 border-slate-300 dark:border-slate-700',
        iconWrapClass: 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200',
      };
  }
}
