import Link from 'next/link';
import { relatedResources } from '@/config/related-resources';

export function RelatedResources({ path }: { path: string }) {
  const links = relatedResources(path);
  if (!links.length) return null;

  return (
    <section className="border-t bg-white py-12" aria-labelledby="related-resources">
      <div className="container-wide">
        <h2 id="related-resources" className="heading-md">Related services, components and guides</h2>
        <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {links.map(({ href, label }) => (
            <li key={href}><Link href={href} className="text-primary-dark underline underline-offset-4">{label}</Link></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
