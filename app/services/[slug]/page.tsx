import { faqs } from '@/data/faqs';
import { RelatedResources } from '@/components/site/related-resources';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs, JsonLd } from '@/components/site/structured-data';
import { DynamicImage } from '@/components/site/dynamic-image';
import { serviceImages } from '@/config/images';
import { absoluteUrl, businessId, factoryPhoto, pageSeo, seoServices, servicePath } from '@/config/seo';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

const questions: Record<string, number[]> = {
  'panel-sheet-cutting': [102, 16], 'edge-banding': [21, 16],
  'mica-lamination-pressing': [16, 7], 'mini-fixing': [17, 23],
  'non-metal-cnc-router-cutting': [17, 18, 26], 'metal-fiber-laser-cutting': [17, 25],
  'site-visit': [23, 101], 'cutting-list-preparation': [102, 17],
  'material-quality-assessment': [22, 16],
};

export function generateStaticParams() {
  return seoServices.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = seoServices.find(item => item.slug === slug);
  if (!service) notFound();
  return pageSeo(servicePath(service.slug), `${service.name} in Trivandrum`, service.seoDescription, {
    url: serviceImages[service.slug] ?? factoryPhoto,
    alt: service.name,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = seoServices.find(item => item.slug === slug);
  if (!service) notFound();
  const path = servicePath(service.slug);
  const image = serviceImages[service.slug];

  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': absoluteUrl(path + '#service'),
        name: service.name,
        description: service.shortDescription,
        areaServed: { '@type': 'City', name: 'Thiruvananthapuram', alternateName: 'Trivandrum' },
        serviceType: service.name,
        url: absoluteUrl(path),
        provider: { '@id': businessId },
      }} />
      <section className="site-page-intro">
        <div className="container-wide">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: service.name, path }]} />
          <h1 className="heading-lg mt-6">{service.name}</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{service.shortDescription}</p>
          <Link href="/contact#enquiry" className="site-action mt-6">
            Request an estimate
          </Link>
        </div>
      </section>
      <section className="container-wide grid gap-8 py-12 lg:grid-cols-2 lg:py-16">
        <div className="space-y-6">
          <div>
            <h2 className="heading-md">What the service covers</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{service.description}</p>
          </div>
          <div>
            <h2 className="heading-md">Common applications</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
              {service.applications.map((application) => <li key={application}>{application}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="heading-md">Benefits</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
              {service.benefits.map(benefit => <li key={benefit}>{benefit}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="heading-md">Request a quote in Trivandrum</h2>
            <p className="mt-4">Our workshop is in <Link className="underline" href="/contact">Killipalam near Chalai Market</Link>, Thiruvananthapuram.</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Include a drawing or cutting list if available, along with material, dimensions, quantities and any finish requirements.
              Tell us which materials you plan to supply and when you need the work. Confirm material compatibility and collection arrangements with the factory before sending stock.
            </p>
          </div>
        </div>
        <figure>
          <DynamicImage
            src={image ?? factoryPhoto}
            alt={image ? service.name : 'Staff handling panels at the Ambience Interior Factory in Killipalam'}
            sizes="(max-width: 1023px) 100vw, 50vw"
            priority
            className="rounded-2xl"
          />
          <figcaption className="mt-2 text-sm text-muted-foreground">
            {image ? 'Process reference photo.' : 'The Ambience production floor in Killipalam, Thiruvananthapuram.'}
          </figcaption>
        </figure>
      </section>
      <section className="container-wide pb-12">
        <h2 className="heading-md">Questions about {service.name}</h2>
        {faqs.filter(faq => questions[service.slug]?.includes(faq.id)).map(faq => (
          <details key={faq.id} className="max-w-3xl border-b py-5">
            <summary className="cursor-pointer font-semibold">{faq.question}</summary>
            <p className="mt-3 leading-relaxed text-muted-foreground">{faq.answer}</p>
          </details>
        ))}
        <Link href="/faq" className="mt-5 inline-block underline">More questions about orders and delivery</Link>
      </section>
      <RelatedResources path={path} />
    </>
  );
}
