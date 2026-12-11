import React from 'react';
import { getSeoMetadata } from '@/lib/seo';

export async function generateMetadata() {
  return getSeoMetadata('/why-choose-us', {
    title: 'Why Choose Us | KPN Promoters',
    description: 'Clear titles, DTCP & RERA approvals, prime locations, and transparent pricing with KPN Promoters.',
    keywords: 'why choose kpn promoters, clear title plots chennai, dtcp rera plots',
  });
}

export default function WhyChooseUsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
