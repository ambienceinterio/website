import Link from 'next/link';
import { relatedResources } from '@/config/related-resources';

export function RelatedResources({ path }: { path: string }) {
  const links = relatedResources(path);
  if (!links.length) return null;

  return (
    <section className="border-t border-border bg-brand-wash py-12 sm:py-16" aria-labelledby="related-resources">
      <div className="container-wide">
        <h2 id="related-resources" className="heading-md">Related services, components and guides</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {links.map(({ href, label }) => (
            <li key={href}><Link href={href} className="site-card block h-full px-4 py-3 text-sm font-semibold text-primary-dark underline-offset-4 hover:underline">{label}</Link></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
