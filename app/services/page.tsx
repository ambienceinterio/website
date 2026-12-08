import { pageSeo } from '@/config/seo';
import Link from 'next/link';
import { seoServices, servicePath } from '@/config/seo';
import { LinkedService } from '@/components/site/linked-service';
import type { Metadata } from 'next';
import { services } from '@/data/services';
import { serviceImages } from '@/config/images';
import { DynamicImage } from '@/components/site/dynamic-image';
import { Reveal } from '@/components/site/reveal';
import { SiteVisitSection } from '@/components/site/sections/site-visit';
import { CTASection } from '@/components/site/cta-section';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Check } from 'lucide-react';

export const metadata: Metadata = pageSeo('/services', 'CNC and Panel Manufacturing Services in Trivandrum', 'Non-metal CNC router cutting, metal fiber laser cutting, panel sheet cutting, edge banding, mica pressing, mini fixing, site visits, cutting list preparation and material quality assessment at Ambience Interior Factory.');

export default function ServicesPage() {
  return (
    <>
      <LinkedService />
      {/* Header */}
      <section className="border-b border-border bg-white py-16 sm:py-24">
        <div className="container-wide">
          <Reveal>
            <p className="eyebrow">Services</p>
            <h1 className="heading-lg mt-3">Manufacturing Capabilities</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Our factory provides a full range of interior manufacturing and
              production services — from CNC and laser cutting to lamination,
              edge banding and technical support.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Expandable services */}
      <section className="bg-secondary/20 py-16 sm:py-24">
        <div className="container-wide">
          <Reveal>
            <p className="eyebrow">Service Catalogue</p>
            <h2 className="heading-md mt-3">What We Do</h2>
          </Reveal>

          <div className="mt-10">
            <Accordion type="single" collapsible className="space-y-4">
              {services.map((service, i) => {
                const image = serviceImages[service.slug] ?? '';
                return (
                  <AccordionItem
                    id={service.slug}
                    data-service
                    key={service.slug}
                    value={service.slug}
                    className="scroll-mt-24 border border-border bg-white"
                  >
                    <AccordionTrigger className="px-6 py-5 hover:no-underline">
                      <div className="flex items-center gap-4">
                        <span className="text-xs font-semibold tabular-nums text-muted-foreground/50">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="text-left text-base font-semibold tracking-tight sm:text-lg">
                          {service.name}
                        </span>
                      </div>
                    </AccordionTrigger>
                    <p className="px-6 pb-3 text-sm leading-relaxed text-muted-foreground">{service.shortDescription}</p>
                    {seoServices.some(({ slug }) => slug === service.slug) && (
                      <Link href={servicePath(service.slug)} className="inline-block px-6 pb-4 text-sm font-medium text-primary-dark underline underline-offset-4">
                        Read about {service.name}
                      </Link>
                    )}
                    <AccordionContent className="px-6 pb-6">
                      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
                        <div className="lg:col-span-5">
                          <div className="relative aspect-[4/3] w-full overflow-hidden">
                            <DynamicImage
                              src={image}
                              alt={service.name}
                              fill
                              sizes="(max-width: 1024px) 100vw, 40vw"
                              className="h-full w-full"
                            />
                          </div>
                        </div>
                        <div className="lg:col-span-7">
                          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                            {service.description}
                          </p>
                          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                            <div>
                              <h4 className="text-xs font-semibold uppercase tracking-[0.1em]">
                                Applications
                              </h4>
                              <ul className="mt-3 space-y-2">
                                {service.applications.map((app) => (
                                  <li
                                    key={app}
                                    className="flex items-start gap-2 text-sm text-muted-foreground"
                                  >
                                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-foreground" />
                                    {app}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h4 className="text-xs font-semibold uppercase tracking-[0.1em]">
                                Benefits
                              </h4>
                              <ul className="mt-3 space-y-2">
                                {service.benefits.map((benefit) => (
                                  <li
                                    key={benefit}
                                    className="flex items-start gap-2 text-sm text-muted-foreground"
                                  >
                                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-foreground" />
                                    {benefit}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Site visit / technical support timeline */}
      <SiteVisitSection />

      <CTASection />
    </>
  );
}
