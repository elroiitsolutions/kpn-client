import React from 'react';
import { getSeoMetadata } from '@/lib/seo';

export async function generateMetadata() {
  return getSeoMetadata('/careers', {
    title: 'Careers at KPN Promoters',
    description: 'Explore open career opportunities and join KPN Promoters in building Chennai real estate landmarks.',
    keywords: 'kpn promoters careers, real estate jobs chennai',
  });
}

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
