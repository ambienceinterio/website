import Link from 'next/link';
import { absoluteUrl, businessId, factoryPhoto, seoServices, servicePath } from '@/config/seo';
import { buildMailtoLink, siteConfig, telephoneHref } from '@/config/site';

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

export function FactoryStructuredData() {
  const sameAs = ['https://share.google/4y3dP4heNRv07wNEE', siteConfig.social.instagram, siteConfig.social.facebook]
    .filter((profile) => /^https:\/\/[a-z0-9.-]+\/.+/i.test(profile));
  return (
    <JsonLd data={{
      '@context': 'https://schema.org',
      '@type': ['Organization', 'LocalBusiness'],
      '@id': businessId,
      name: siteConfig.name,
      url: absoluteUrl('/'),
      image: absoluteUrl(factoryPhoto),
      logo: absoluteUrl('/images/ambience-logo.png'),
      description: siteConfig.description,
      ...(sameAs.length > 0 && { sameAs }),
      areaServed: { '@type': 'City', name: 'Thiruvananthapuram', alternateName: 'Trivandrum' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Interior manufacturing services',
        itemListElement: seoServices.map(({ slug, name }) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', '@id': absoluteUrl(servicePath(slug) + '#service'), name, url: absoluteUrl(servicePath(slug)) },
        })),
      },
      address: {
        '@type': 'PostalAddress',
        ...(siteConfig.location.streetAddress && { streetAddress: siteConfig.location.streetAddress }),
        addressLocality: siteConfig.location.city,
        addressRegion: siteConfig.location.state,
        addressCountry: 'IN',
      },
      ...(telephoneHref && { telephone: siteConfig.contact.phone }),
      ...(buildMailtoLink() && { email: siteConfig.contact.email }),
      ...(siteConfig.location.mapsPin && { hasMap: siteConfig.location.mapsPin }),
    }} />
  );
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <>
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        {items.map(({ name, path }, index) => (
          <span key={path} className="inline-flex items-center gap-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            {index === items.length - 1
              ? <span aria-current="page">{name}</span>
              : <Link href={path} className="underline-offset-4 hover:underline">{name}</Link>}
          </span>
        ))}
      </nav>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map(({ name, path }, index) => ({
          '@type': 'ListItem', position: index + 1, name, item: absoluteUrl(path),
        })),
      }} />
    </>
  );
}
