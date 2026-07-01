import { getSortedPostsData } from '@/lib/posts';
import { BlogPostPage } from '@/components/pages/blog-post-page';

type BlogPostParams = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  const posts = getSortedPostsData('en');
  return posts.map((post) => ({
    slug: post.slug
  }));
}

export default async function Page({ params }: BlogPostParams) {
  const { slug } = await params;
  return <BlogPostPage locale="en" slug={slug} />;
}
