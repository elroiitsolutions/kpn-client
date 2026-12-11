import React from 'react';
import { getSeoMetadata } from '@/lib/seo';

export async function generateMetadata() {
  return getSeoMetadata('/our-awards', {
    title: 'Awards & Recognition | KPN Promoters',
    description: 'Discover the awards, recognitions, and milestones achieved by KPN Promoters.',
    keywords: 'kpn promoters awards, best real estate developer chennai',
  });
}

export default function OurAwardsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
