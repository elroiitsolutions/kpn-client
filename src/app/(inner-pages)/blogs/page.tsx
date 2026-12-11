import { getBlogs } from '@/lib/cmsClient';
import { getSeoMetadata } from '@/lib/seo';
import BlogsClient from './BlogsClient';

export const revalidate = 60;

export async function generateMetadata() {
  return getSeoMetadata('/blogs', {
    title: 'Blogs & Real Estate Insights | KPN Promoters',
    description: 'Read property buying guides, Chennai real estate trends, and investment tips from KPN Promoters.',
    keywords: 'real estate blog chennai, plot investment guide, kpn promoters blog',
  });
}

export default async function BlogsPage() {
  const posts = await getBlogs();

  return <BlogsClient initialPosts={posts} />;
}
