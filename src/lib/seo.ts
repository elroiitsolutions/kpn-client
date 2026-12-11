import type { Metadata } from 'next';
import { getCmsApiBaseUrl } from './cmsClient';

export interface FallbackSeo {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
}

export async function getSeoMetadata(
  pagePath: string,
  fallback: FallbackSeo
): Promise<Metadata> {
  try {
    const apiBase = getCmsApiBaseUrl();
    const res = await fetch(
      `${apiBase}/seo/by-path?path=${encodeURIComponent(pagePath)}`,
      { cache: 'no-store', signal: AbortSignal.timeout(1500) }
    );
    if (res.ok) {
      const json = await res.json();
      const seo = json?.data;
      if (seo) {
        const title = seo.metaTitle || fallback.title;
        const description = seo.metaDescription || fallback.description;
        const keywords = seo.metaKeywords || fallback.keywords;
        const image = seo.ogImage || fallback.ogImage;

        return {
          title,
          description,
          keywords,
          robots: seo.robots || 'index, follow',
          openGraph: {
            title,
            description,
            images: image ? [{ url: image }] : undefined,
          },
        };
      }
    }
  } catch (err) {
    console.warn('[SEO] Falling back to default metadata for', pagePath, err);
  }

  return {
    title: fallback.title,
    description: fallback.description,
    keywords: fallback.keywords,
    openGraph: {
      title: fallback.title,
      description: fallback.description,
      images: fallback.ogImage ? [{ url: fallback.ogImage }] : undefined,
    },
  };
}
