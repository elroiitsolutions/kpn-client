import { notFound } from 'next/navigation';
import { getBlogBySlug, getBlogs } from '@/lib/cmsClient';
import { getSeoMetadata } from '@/lib/seo';
import BlogDetailClient from './BlogDetailClient';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 60;

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug.toLowerCase());
  const postAny = post as any;

  return getSeoMetadata(`/blogs/${slug.toLowerCase()}`, {
    title: postAny?.seoTitle || (post?.title ? `${post.title} | KPN Promoters` : 'Blog | KPN Promoters'),
    description: postAny?.seoDescription || postAny?.shortDescription || post?.excerpt || 'Real estate insights from KPN Promoters.',
    keywords: postAny?.seoKeywords || (Array.isArray(postAny?.tags) ? postAny.tags.join(', ') : undefined),
    ogImage: post?.image,
  });
}

export default async function BlogDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug.toLowerCase();

  const [post, allPosts] = await Promise.all([
    getBlogBySlug(slug),
    getBlogs(),
  ]);

  if (!post) {
    notFound();
  }

  return <BlogDetailClient post={post} allPosts={allPosts} />;
}
