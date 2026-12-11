import React from 'react';
import { getProjectBySlug } from '@/lib/cmsClient';
import { getSeoMetadata } from '@/lib/seo';

interface ProjectLayoutProps {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = (await getProjectBySlug(slug)) as any;

  return getSeoMetadata(`/projects/${slug}`, {
    title:
      project?.seoTitle ||
      (project?.title ? `${project.title} | KPN Promoters` : 'Project Details | KPN Promoters'),
    description:
      project?.seoDescription ||
      project?.shortDescription ||
      'Explore project highlights, floor plans, pricing, and location details from KPN Promoters.',
    keywords:
      project?.seoKeywords ||
      (project?.title
        ? `${project.title}, ${project.location || 'Chennai'}, KPN Promoters`
        : 'KPN Promoters, residential plots'),
    ogImage: project?.image,
  });
}

export default function ProjectDetailLayout({ children }: ProjectLayoutProps) {
  return <>{children}</>;
}
