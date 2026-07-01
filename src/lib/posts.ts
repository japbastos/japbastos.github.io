import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import type { Locale } from '@/lib/i18n';

const postsDirectory = path.join(process.cwd(), 'posts');

type PostFrontmatter = {
  title: string;
  date: string;
  description: string;
  coverImage?: string;
};

type PostSummary = {
  slug: string;
  title: string;
  date: string;
  description: string;
};

type PostData = PostSummary & {
  contentHtml: string;
  coverImage: string | null;
};

function parseLocalizedValue(
  value: string,
  locale: Locale,
): string | null {
  const parts = value.split(' | ').map((part) => part.trim());

  if (parts.length > 1) {
    return locale === 'pt' ? parts[0] : parts.slice(1).join(' | ');
  }

  return null;
}

function extractFirstHeading(markdown: string): string | null {
  const headingMatch = markdown.match(/^#{1,6}\s+(.+)$/m);

  return headingMatch?.[1]?.trim() ?? null;
}

function extractLocalizedMarkdown(content: string, locale: Locale): string {
  const ptMarker = '**PT-BR Version:**';
  const enMarker = '**US-EN Version:**';
  const ptIndex = content.indexOf(ptMarker);
  const enIndex = content.indexOf(enMarker);

  if (ptIndex === -1 || enIndex === -1) {
    return content;
  }

  if (locale === 'pt') {
    return content
      .slice(ptIndex + ptMarker.length, enIndex)
      .replace(/\n---\s*$/, '')
      .trim();
  }

  return content.slice(enIndex + enMarker.length).trim();
}

function buildPostSummary(
  slug: string,
  matterData: PostFrontmatter,
  content: string,
  locale: Locale
): PostSummary {
  const localizedContent = extractLocalizedMarkdown(content, locale);
  const localizedTitle =
    parseLocalizedValue(matterData.title, locale) ||
    (locale === 'en' ? extractFirstHeading(localizedContent) : null) ||
    matterData.title;
  const localizedDescription =
    parseLocalizedValue(matterData.description, locale) ??
    matterData.description;

  return {
    slug,
    title: localizedTitle,
    date: matterData.date,
    description: localizedDescription
  };
}

export function getSortedPostsData(locale: Locale): PostSummary[] {
  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames.map((fileName) => {
    const slug = fileName.replace(/\.md$/, '');
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const matterResult = matter(fileContents);

    return buildPostSummary(
      slug,
      matterResult.data as PostFrontmatter,
      matterResult.content,
      locale
    );
  });

  return allPostsData.sort((a, b) => {
    if (a.date < b.date) {
      return 1;
    } else {
      return -1;
    }
  });
}

export async function getPostData(slug: string, locale: Locale): Promise<PostData> {
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');

  const matterResult = matter(fileContents);

  // Extract first image if it exists in content and not in frontmatter
  const imageRegex = /!\[.*?\]\((.*?)\)/;
  const imageMatch = matterResult.content.match(imageRegex);
  const coverImage = (matterResult.data.coverImage as string) || imageMatch?.[1] || null;

  // Remove the first image from content if we're using it as a cover
  const contentWithoutImage = imageMatch
    ? matterResult.content.replace(imageMatch[0], '')
    : matterResult.content;
  const contentToProcess = extractLocalizedMarkdown(contentWithoutImage, locale);

  const processedContent = await remark()
    .use(html)
    .process(contentToProcess);
  const contentHtml = processedContent.toString();

  const summary = buildPostSummary(
    slug,
    matterResult.data as PostFrontmatter,
    matterResult.content,
    locale
  );

  return {
    slug,
    title: summary.title,
    date: summary.date,
    description: summary.description,
    contentHtml,
    coverImage
  };
}
