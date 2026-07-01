import { siteCopy } from '@/content/site-copy';
import type { Locale } from '@/lib/i18n';

export function AboutPage({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale];

  return (
    <section className="centred container px-6">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
        <h1 className="text-3xl font-bold md:text-4xl">{copy.about.title}</h1>
        <div className="quoted">
          <p className="text-xl italic md:text-2xl">{copy.about.summary}</p>
        </div>
        <h1 className="text-3xl font-bold md:text-4xl">
          {copy.about.experienceTitle}
        </h1>
      </div>
    </section>
  );
}
