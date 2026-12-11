import React from 'react';
import { getSeoMetadata } from '@/lib/seo';

export async function generateMetadata() {
  return getSeoMetadata('/projects', {
    title: 'Projects | KPN Promoters',
    description: 'Explore DTCP & RERA approved residential plots, villas, and gated communities by KPN Promoters across Chennai.',
    keywords: 'kpn promoters projects, residential plots chennai, dtcp approved plots',
  });
}

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
