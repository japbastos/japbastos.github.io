'use client';

import { useState } from 'react';
import { Briefcase, Download } from 'lucide-react';
import { cvFiles, experienceEntries } from '@/content/experience';
import { siteCopy } from '@/content/site-copy';
import type { Locale } from '@/lib/i18n';

export function ExperiencePage({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale];
  const [cvLang, setCvLang] = useState<Locale>(locale);

  return (
    <section className="container mx-auto h-full overflow-auto px-4 text-justify md:px-6">
      <div className="relative mx-auto max-w-4xl py-12">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-semibold md:text-4xl">
              {copy.experience.title}
            </h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 md:text-base">
              {copy.experience.subtitle}
            </p>
          </div>

          <div className="flex flex-col items-center gap-3 md:items-end">
            <div className="flex rounded-full bg-zinc-100 p-1 shadow-inner ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-white/10">
              <button
                onClick={() => setCvLang('en')}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300 ${
                  cvLang === 'en'
                    ? 'bg-purple-600 text-white shadow-[0_0_10px_rgba(147,51,234,0.3)]'
                    : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                }`}
              >
                {copy.experience.cvLabels.en}
              </button>
              <button
                onClick={() => setCvLang('pt')}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300 ${
                  cvLang === 'pt'
                    ? 'bg-purple-600 text-white shadow-[0_0_10px_rgba(147,51,234,0.3)]'
                    : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                }`}
              >
                {copy.experience.cvLabels.pt}
              </button>
            </div>

            <a
              href={cvFiles[cvLang]}
              download
              className="group flex items-center gap-2 rounded-xl border border-purple-500/30 bg-white px-5 py-2.5 text-sm font-medium text-purple-600 shadow-md transition-all hover:border-purple-500/60 hover:bg-purple-500/10 active:scale-95 dark:bg-zinc-900 dark:text-purple-300 dark:shadow-[0_4px_10px_rgba(0,0,0,0.3)]"
            >
              <Download className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
              {copy.experience.downloadCv}
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute bottom-4 left-4 top-4 w-px bg-gradient-to-b from-purple-500/60 via-purple-500/30 to-transparent" />

          <div className="space-y-12">
            {experienceEntries.map((exp, idx) => (
              <div key={idx} className="relative flex gap-6 md:gap-8">
                <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white ring-2 ring-purple-500 shadow-md dark:bg-zinc-900 dark:shadow-[0_0_15px_rgba(168,85,247,0.4)]">
                  <Briefcase className="h-4 w-4 text-purple-500 dark:text-purple-400" />
                </div>

                <div className="w-full rounded-2xl border border-purple-500/30 bg-white/80 p-5 shadow-lg backdrop-blur transition-all hover:border-purple-500/50 dark:bg-zinc-900/60 md:p-6">
                  <div className="flex flex-col justify-between gap-2 text-left md:flex-row md:items-center">
                    <h3 className="text-lg font-semibold leading-tight">
                      {exp.company} —{' '}
                      <span className="text-purple-400">{exp.role[locale]}</span>
                    </h3>
                    <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 md:text-sm">
                      {exp.period[locale]} • {exp.location[locale]}
                    </span>
                  </div>

                  <p className="mt-3 text-left text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {exp.context[locale]}
                  </p>

                  <ul className="mt-4 list-disc space-y-2 pl-5 text-left text-sm text-zinc-600 dark:text-zinc-300">
                    {exp.bullets[locale].map((bullet, bulletIndex) => (
                      <li key={bulletIndex}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap justify-start gap-2">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-1 text-[10px] font-medium text-purple-300 md:text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
