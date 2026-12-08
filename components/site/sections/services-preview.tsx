import Link from 'next/link';
import { Reveal } from '@/components/site/reveal';
import { ArrowRight } from 'lucide-react';
import { services } from '@/data/services';

// Order the six primary manufacturing capabilities
const featuredServiceSlugs = [
  'non-metal-cnc-router-cutting',
  'metal-fiber-laser-cutting',
  'panel-sheet-cutting',
  'edge-banding',
  'mica-lamination-pressing',
  'mini-fixing',
];

export function ServicesPreviewSection() {
  const featuredServices = featuredServiceSlugs
    .map((slug) => services.find((s) => s.slug === slug))
    .filter(Boolean);

  return (
    <section className="border-b border-border bg-secondary/20 py-20 sm:py-28">
      <div className="container-wide">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Services</p>
              <h2 className="heading-lg mt-3">Manufacturing Capabilities</h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-foreground transition-colors hover:text-teal"
            >
              View All Services
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        {/* Strict 3-column desktop, 2-column tablet, 1-column mobile grid with identical card heights */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service, i) => {
            if (!service) return null;
            return (
              <Reveal key={service.slug} delay={i * 0.06} className="h-full">
                <Link
                  href={`/services#${service.slug}`}
                  className="group flex h-full flex-col justify-between border border-border bg-white p-8 transition-all hover:border-foreground/40 sm:p-9"
                >
                  <div className="flex flex-1 flex-col">
                    <span className="text-xs font-semibold tabular-nums text-muted-foreground">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                      {service.name}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {service.shortDescription}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-border/40">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-foreground/80 transition-colors group-hover:text-teal">
                      LEARN MORE
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
