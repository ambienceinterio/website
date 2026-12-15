import type { MetadataRoute } from 'next';
import { absoluteUrl, indexable, seoServices, servicePath } from '@/config/seo';
import { products } from '@/data/products';
import { blogPosts } from '@/data/blog';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexable) return [];
  return [
    '/', '/about', '/home-interiors', '/services', '/products', '/contact', '/faq', '/refer-a-friend', '/blog',
    ...seoServices.map(({ slug }) => servicePath(slug)),
    ...products.map(({ slug }) => `/products/${slug}`),
    ...blogPosts.filter(post => !post.excludeFromSearch && !post.isPlaceholder).map(({ slug }) => `/blog/${slug}`),
  ].map((path) => ({ url: absoluteUrl(path) }));
}
