import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { services } from '@/data/services';

export const homeTitle = 'Ambience Interior Factory | Home Interiors & CNC Cutting in Trivandrum';
export const homeDescription = 'Plan home interiors or request panel cutting, edge banding and CNC job work at Ambience Interior Factory in Killipalam near Chalai Market, Trivandrum.';
export const factoryPhoto = '/images/hero-poster.webp';

export const indexable = process.env.NEXT_PUBLIC_SITE_NOINDEX !== '1' && process.env.VERCEL !== '1';

export const servicePath = (slug: string) => `/services/${slug}`;

// Use the existing catalogue as the source for individual service pages.
export const seoServices = services;

export const absoluteUrl = (path: string) => new URL(path, siteConfig.url).href;

export function pageSeo(
  path: string,
  title: string,
  description: string,
  image = { url: factoryPhoto, alt: 'Panel handling and machinery at Ambience Interior Factory' },
): Metadata {
  const canonical = absoluteUrl(path);
  const preview = { ...image, url: absoluteUrl(image.url) };
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: siteConfig.name,
      locale: 'en_IN',
      type: 'website',
      images: [preview],
    },
    twitter: { card: 'summary_large_image', title, description, images: [preview] },
  };
}

export const businessId = absoluteUrl('/#factory');
