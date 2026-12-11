import React from 'react';
import { getSeoMetadata } from '@/lib/seo';

export async function generateMetadata() {
  return getSeoMetadata('/contact-us', {
    title: 'Contact Us | KPN Promoters',
    description: 'Get in touch with KPN Promoters for site visits, plot pricing, and real estate inquiries in Chennai.',
    keywords: 'contact kpn promoters, site visit chennai plots',
  });
}

export default function ContactUsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
