import Link from 'next/link';
import { Reveal } from '@/components/site/reveal';
import { DynamicImage } from '@/components/site/dynamic-image';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { siteImages } from '@/config/images';
import { siteConfig } from '@/config/site';

export function AboutPreviewSection() {
  return (
    <section className="border-b border-border bg-white py-20 sm:py-28">
      <div className="container-wide grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Image */}
        <Reveal>
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <DynamicImage
              src={siteImages.factoryInterior}
              alt="Ambience Interior Factory production floor"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-full w-full"
            />
          </div>
        </Reveal>

        {/* Text */}
        <div className="lg:pl-4">
          <Reveal>
            <p className="eyebrow">About Ambience</p>
            <h2 className="heading-lg mt-4">
              The Production Partner Behind Better Interiors.
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Ambience Interior Factory is an interior manufacturing and
              production facility based in{' '}
              <a href={siteConfig.location.mapsUrl} className="text-primary-dark underline underline-offset-4">
                Killipalam, Thiruvananthapuram
              </a>. We
              provide the backend manufacturing support that transforms interior
              requirements into accurately produced components — serving
              designers, architects, contractors, builders and project teams
              across Kerala.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <Button asChild className="mt-8 bg-primary-dark text-white hover:bg-foreground">
              <Link href="/about">
                Learn More About Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
