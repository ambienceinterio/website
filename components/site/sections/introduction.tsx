import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/site/reveal';
import { DynamicImage } from '@/components/site/dynamic-image';
import { siteImages } from '@/config/images';

const capabilities = [
  'CNC production',
  'Panel processing',
  'Edge banding',
  'Mica pressing',
  'Laser cutting',
  'Fabrication',
  'Site assessment',
  'Cutting lists',
  'Material assessment',
];

export function IntroductionSection() {
  return (
    <section aria-labelledby="factory-introduction" className="border-b border-border bg-secondary/40 py-14 sm:py-20 lg:py-24">
      <div className="container-wide">
        <div className="grid items-center gap-9 lg:grid-cols-2 lg:gap-12 xl:gap-20">
          <Reveal>
            <DynamicImage
              src={siteImages.factoryInterior}
              alt="Panel handling and CNC equipment on the Ambience factory floor"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[4/3] w-full rounded-2xl shadow-lg shadow-foreground/10"
            />
          </Reveal>

          <div>
            <Reveal>
              <p className="eyebrow">The Factory Behind the Finish</p>
              <h2 id="factory-introduction" className="mt-4 max-w-[17ch] text-balance text-3xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-4xl xl:text-5xl">
                Home interiors and factory job work
              </h2>
              <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
                Our Killipalam workshop in Thiruvananthapuram builds <Link className="underline" href="/home-interiors">custom home interiors</Link>, from modular kitchens to fitted wardrobes. Designers and contractors can order cut panels, edge banding and CNC work from their drawings.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <ul aria-label="Factory capabilities" className="mt-6 grid grid-cols-2 gap-x-3 gap-y-3 border-t border-border pt-5 text-sm text-foreground/90 sm:grid-cols-3">
                {capabilities.map((capability) => (
                  <li key={capability} className="flex items-baseline gap-2">
                    <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary-dark" />
                    {capability}
                  </li>
                ))}
              </ul>
              <Link href="/services" className="mt-7 inline-flex min-h-11 items-center gap-3 rounded-lg bg-primary-dark px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-dark">
                Explore Capabilities <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
