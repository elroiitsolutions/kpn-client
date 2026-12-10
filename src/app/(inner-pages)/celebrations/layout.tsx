import React from 'react';
import { getSeoMetadata } from '@/lib/seo';

export async function generateMetadata() {
  return getSeoMetadata('/celebrations', {
    title: 'Celebrations & Team Culture | KPN Promoters',
    description: 'Explore team milestones, channel partner meets, and celebrations at KPN Promoters.',
    keywords: 'kpn promoters celebrations, team events chennai',
  });
}

export default function CelebrationsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
