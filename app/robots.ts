import type { MetadataRoute } from 'next';
import { absoluteUrl, indexable } from '@/config/seo';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    ...(indexable && { sitemap: absoluteUrl('/sitemap.xml') }),
  };
}
