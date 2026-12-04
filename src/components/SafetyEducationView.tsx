import { useState } from 'react';
import { BookOpen, Layers, ShieldCheck } from 'lucide-react';
import type { TranslationStrings } from '../i18n/translations';

interface SafetyEducationViewProps {
  t: TranslationStrings;
}

export function SafetyEducationView({ t }: SafetyEducationViewProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="space-y-8">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 md:p-8 items-stretch">
        <div className="lg:col-span-7 space-y-5">
          <div className="flex items-center gap-2.5 text-blue-700 dark:text-blue-400">
            <BookOpen className="w-5 h-5" aria-hidden="true" />
            <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
              {t.safetyHighlightsTitle}
            </h1>
          </div>

          <div className="space-y-5 pt-2">
            {t.safetyGuides.map((guide, idx) => (
              <article
                key={guide.id}
                className="pb-5 last:pb-0 border-b last:border-b-0 border-slate-200 dark:border-slate-800"
              >
                <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                  0{idx + 1}. {guide.title}
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {guide.summary}
                </p>
                <p className="mt-2 text-sm font-medium text-blue-800 dark:text-blue-300">
                  {guide.rule}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          {!imgFailed ? (
            <img
              src="/src/assets/images/upi_safety_guide_1796412901050.jpg"
              alt="Shopkeeper counter and customer verifying a payment QR code safely"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-64 lg:h-full object-cover rounded-xl border border-slate-200 dark:border-slate-800"
            />
          ) : (
            <div className="w-full h-64 lg:h-full rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
              <ShieldCheck className="w-12 h-12 text-blue-700 dark:text-blue-400" />
            </div>
          )}
        </div>
      </section>

      <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 md:p-8">
        <div className="flex items-center gap-2.5">
          <Layers className="w-5 h-5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
          <h2 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white">
            {t.architectureTitle}
          </h2>
        </div>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          {t.architectureDesc}
        </p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
          {t.roadmapSteps.map((step) => (
            <div
              key={step.title}
              className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800"
            >
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{step.title}</h3>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
