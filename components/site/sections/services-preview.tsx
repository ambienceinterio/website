import Link from 'next/link';
import Image from 'next/image';
import { Reveal } from '@/components/site/reveal';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { serviceImages } from '@/config/images';
import { services, type Service } from '@/data/services';

// Order the six primary manufacturing capabilities
const featuredServiceSlugs = [
  'non-metal-cnc-router-cutting',
  'metal-fiber-laser-cutting',
  'panel-sheet-cutting',
  'edge-banding',
  'mica-lamination-pressing',
  'mini-fixing',
];

function ServiceGrid({ items }: { items: Service[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((service, i) => (
        <Reveal key={service.slug} delay={i * 0.06} className="h-full">
          <Link
            href={`/services/${service.slug}`}
            className="group flex h-full flex-col rounded-2xl border border-border bg-white p-2 shadow-sm transition-shadow hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-dark"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-secondary">
              <Image
                src={serviceImages[service.slug]}
                alt=""
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col px-4 pb-3 pt-5 sm:px-5">
              <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                {service.name}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {service.shortDescription}
              </p>
              <span className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-3 text-xs font-semibold uppercase tracking-[0.15em] text-primary-dark">
                Learn more
                <span className="grid h-8 w-8 place-items-center rounded-full bg-secondary transition-colors group-hover:bg-primary-dark group-hover:text-white">
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </span>
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

export function ServicesPreviewSection() {
  const featuredServices = featuredServiceSlugs
    .map((slug) => services.find((service) => service.slug === slug))
    .filter((service): service is Service => service !== undefined);

  return (
    <section className="border-b border-border bg-secondary/20 py-20 sm:py-28">
      <div className="container-wide">
        <Reveal>
          <p className="eyebrow">Services</p>
          <h2 className="heading-lg mt-3">Manufacturing Capabilities</h2>
        </Reveal>
        <div className="mt-12 px-1">
          <ServiceGrid items={featuredServices.slice(0, 3)} />
        </div>
        <details className="service-preview-disclosure mt-8">
          <summary className="mx-auto flex w-fit cursor-pointer list-none items-center gap-3 rounded-full border border-primary-dark px-5 py-3 text-sm font-semibold text-primary-dark transition-colors hover:bg-primary-dark hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-dark [&::-webkit-details-marker]:hidden">
            <span className="service-preview-show">View all</span>
            <span className="service-preview-hide">Show less</span>
            <ChevronDown aria-hidden="true" className="service-preview-chevron h-4 w-4 motion-safe:transition-transform" />
          </summary>
          <div className="px-1 pb-1 pt-8">
            <ServiceGrid items={featuredServices.slice(3)} />
          </div>
        </details>
      </div>
    </section>
  );
}
