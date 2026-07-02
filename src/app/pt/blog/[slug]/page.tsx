import { BlogPostPage } from '@/components/pages/blog-post-page';
import { getSortedPostsData } from '@/lib/posts';

type BlogPostParams = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  const posts = getSortedPostsData('pt');
  return posts.map((post) => ({
    slug: post.slug
  }));
}

export default async function Page({ params }: BlogPostParams) {
  const { slug } = await params;

  return <BlogPostPage locale="pt" slug={slug} />;
}
