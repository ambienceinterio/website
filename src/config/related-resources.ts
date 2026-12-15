import { blogPosts } from '@/data/blog';
import { products } from '@/data/products';
import { seoServices, servicePath } from '@/config/seo';

const topics = [
  [
    '/services/metal-fiber-laser-cutting',
    '/products/facades', '/products/gates', '/products/handrails',
    '/products/balconies', '/products/pergolas',
    '/blog/metal-fiber-laser-cutting-applications',
  ],
  [
    '/home-interiors', '/products/kitchen-interiors', '/products/dining-interiors',
    '/products/living-interiors', '/products/bedroom-interiors', '/products/pooja-units',
  ],
  [
    '/services/non-metal-cnc-router-cutting',
    '/products/cnc-cuttings',
    '/products/partitions',
    '/products/pooja-units',
    '/blog/cnc-router-cutting-for-interior-designers',
  ],
  [
    '/services/panel-sheet-cutting',
    '/services/cutting-list-preparation',
    '/products/kitchen-interiors',
    '/products/bedroom-interiors',
    '/blog/preparing-a-cutting-list',
  ],
  [
    '/services/edge-banding',
    '/services/mica-lamination-pressing',
    '/services/mini-fixing',
    '/products/kitchen-interiors',
    '/products/bedroom-interiors',
    '/blog/edge-banding-finish-quality',
  ],
  [
    '/services/material-quality-assessment',
    '/services/mica-lamination-pressing',
    '/products/custom-components',
    '/products/living-interiors',
    '/products/dining-interiors',
    '/blog/choosing-materials-for-interior-production',
  ],
  [
    '/services/site-visit',
    '/services/cutting-list-preparation',
    '/products/custom-components',
    '/blog/kerala-interior-manufacturing-industry',
  ],
];

const labels = new Map<string, string>([
  ['/home-interiors', 'Home Interiors in Trivandrum'],
  ...seoServices.map((service): [string, string] => [servicePath(service.slug), service.name]),
  ...products.map((product): [string, string] => [`/products/${product.slug}`, product.name]),
  ...blogPosts.map((post): [string, string] => [`/blog/${post.slug}`, post.title]),
]);

export function relatedResources(path: string) {
  const related = new Set(topics.filter((topic) => topic.includes(path)).flat());
  related.delete(path);
  return Array.from(related).flatMap((href) => {
    const label = labels.get(href);
    return label ? [{ href, label }] : [];
  });
}
