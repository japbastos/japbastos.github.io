/* eslint-disable @next/next/no-img-element */
import Image from 'next/image';
import Link from 'next/link';
import { localizePath, type Locale } from '@/lib/i18n';
import { siteCopy } from '@/content/site-copy';

const techIcons = [
  {
    alt: 'typescript',
    path: '/logo/TypeScript.svg'
  },
  {
    alt: 'node',
    path: '/logo/Node.svg'
  },
  {
    alt: 'nest',
    path: '/logo/Nest.svg'
  },
  {
    alt: 'react',
    path: '/logo/React.svg'
  },
  {
    alt: 'next',
    path: '/logo/Next.svg'
  }
];

export function HomePage({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale];

  return (
    <section className="centred container mt-10 px-6 text-center">
      <div className="flex flex-col items-center justify-between gap-8 text-center md:flex-row md:gap-12 md:text-left">
        <div className="flex justify-center">
          <img
            className="border-brand-secondary/20 w-40 rounded-full border-4 shadow-xl md:w-72"
            src="https://avatars.githubusercontent.com/u/7764204?v=4"
            alt="japbastos"
          />
        </div>
        <div className="max-w-2xl">
          <h1 className="section-title mb-4 md:mb-6">{copy.home.greeting}</h1>
          <p className="paragraph mx-auto md:mx-0">{copy.home.summary}</p>
          <p className="text-muted-foreground text-base md:text-lg">
            {copy.home.focus}
          </p>
        </div>
      </div>
      <div className="mt-8">
        <Link
          className="bg-brand-secondary hover:bg-brand-primary inline-block transform rounded-md px-6 py-3 text-lg font-medium text-white shadow-md transition-all hover:scale-105 active:scale-95"
          href={localizePath('/experience', locale)}
        >
          {copy.home.cta}
        </Link>
      </div>
      <div className="mx-auto mt-16 max-w-4xl text-center">
        <h1 className="section-title mb-6">{copy.home.sectionTitle}</h1>
        <div className="quoted">
          <p className="text-xl leading-relaxed text-zinc-600 italic md:text-2xl lg:text-3xl dark:text-zinc-300">
            {copy.home.description}
          </p>
        </div>
      </div>
      <div className="mt-16 mb-20 text-center">
        <h1 className="section-title">{copy.home.stackTitle}</h1>
        <p className="text-muted-foreground my-4 text-base md:text-lg">
          {copy.home.stackSubtitle}
        </p>
        <ul className="mt-8 flex flex-wrap justify-center gap-8 md:gap-14">
          {techIcons.map((item) => (
            <li key={item.alt} className="transition-transform hover:scale-110">
              <Image
                src={item.path}
                alt={item.alt}
                width={60}
                height={60}
                className="md:h-20 md:w-20"
                priority
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
