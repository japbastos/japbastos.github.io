/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { notFound } from 'next/navigation';
import { getPostData } from '@/lib/posts';
import { localizePath, type Locale } from '@/lib/i18n';
import { siteCopy } from '@/content/site-copy';

type BlogPostPageProps = {
  locale: Locale;
  slug: string;
};

export async function BlogPostPage({ locale, slug }: BlogPostPageProps) {
  const copy = siteCopy[locale];
  let post;

  try {
    post = await getPostData(slug, locale);
  } catch (error) {
    console.error('ERROR:', error);
    notFound();
  }

  if (!post) {
    notFound();
  }

  return (
    <article className="container mx-auto max-w-3xl px-6 py-12">
      <Link
        href={localizePath('/blog', locale)}
        className="group mb-8 inline-flex items-center gap-2 text-sm font-medium text-zinc-500 transition-colors hover:text-purple-600 dark:text-zinc-400 dark:hover:text-purple-400"
      >
        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
        {copy.blog.backToBlog}
      </Link>

      {post.coverImage && (
        <div className="mb-10 overflow-hidden rounded-2xl border border-purple-500/20 shadow-2xl">
          <img
            src={post.coverImage}
            alt={post.title}
            className="h-auto max-h-[400px] w-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>
      )}

      <div className="mb-10 text-center md:text-left">
        <h1 className="bg-clip-text text-3xl font-extrabold tracking-tight text-brand-secondary md:text-5xl lg:text-6xl">
          {post.title}
        </h1>
        <div className="mt-6 flex items-center justify-center gap-3 font-medium text-muted-foreground md:justify-start">
          <span className="h-px w-8 bg-purple-500/50" />
          {post.date}
        </div>
      </div>

      <div
        className="prose prose-zinc dark:prose-invert max-w-none text-justify transition-colors prose-headings:text-foreground prose-p:text-zinc-600 prose-p:leading-relaxed dark:prose-p:text-zinc-300 prose-strong:text-purple-600 dark:prose-strong:text-purple-400 prose-a:text-purple-600 hover:prose-a:text-purple-500 dark:prose-a:text-purple-400 dark:hover:prose-a:text-purple-300 prose-img:rounded-xl prose-img:border prose-img:border-zinc-200 dark:prose-img:border-white/10"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />
    </article>
  );
}
