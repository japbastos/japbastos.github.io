import Link from 'next/link';
import { getSortedPostsData } from '@/lib/posts';
import { localizePath, type Locale } from '@/lib/i18n';
import { siteCopy } from '@/content/site-copy';

export function BlogPage({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale];
  const allPosts = getSortedPostsData(locale);

  return (
    <section className="centred container px-6 py-6 md:py-10">
      <h1 className="mb-4 text-3xl font-bold md:text-4xl">{copy.blog.title}</h1>
      <p className="mt-4 max-w-2xl text-center text-lg md:text-xl">
        {copy.blog.subtitle}
      </p>
      <div className="mt-8 w-full max-w-3xl space-y-6">
        {allPosts.length === 0 ? (
          <p className="text-center text-muted-foreground">{copy.blog.emptyState}</p>
        ) : (
          allPosts.map(({ slug, date, title, description }) => (
            <Link
              href={localizePath(`/blog/${slug}`, locale)}
              key={slug}
              className="block rounded-xl border border-border p-5 transition-all hover:bg-muted hover:shadow-md md:p-6"
            >
              <h2 className="text-xl font-semibold text-brand-secondary md:text-2xl">
                {title}
              </h2>
              <p className="mt-1 text-xs font-medium text-muted-foreground md:text-sm">
                {date}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 md:text-base">
                {description}
              </p>
            </Link>
          ))
        )}
      </div>
    </section>
  );
}
