import { pageSeo } from '@/config/seo';
import type { Metadata } from 'next';
import Image from 'next/image';
import { Reveal } from '@/components/site/reveal';
import { DynamicImage } from '@/components/site/dynamic-image';
import { CTASection } from '@/components/site/cta-section';
import { LeadershipSection } from '@/components/site/leadership-section';
import { serviceImages, siteImages } from '@/config/images';
import { siteConfig } from '@/config/site';
import { Award, Handshake, Sparkles, Sprout } from 'lucide-react';

export const metadata: Metadata = pageSeo('/about', 'Interior Manufacturing Factory in Trivandrum', 'Ambience Interior Factory is an interior manufacturing and production facility in Killipalam, Thiruvananthapuram, serving designers, architects, contractors and project teams across Kerala.');

const milestones = [
  { title: '2021 · CNC routing and laser cutting', description: 'We started with a CNC router and laser cutter for custom panels and decorative work.' },
  { title: '2022 · First factory', description: 'We opened our first interior manufacturing unit in Trivandrum.' },
  { title: '2024 · Metal fabrication', description: 'A dedicated metal CNC laser unit expanded our work to gates, screens and handrails.' },
  { title: '2025 · Killipalam factory', description: 'We opened a larger facility near Chalai Market.' },
  {
    title: "A full-service production partner",
    description: "Today, all our factory services operate from Killipalam, Thiruvananthapuram. We work with homeowners, designers and contractors.",
    current: true,
  },
];

const values = [
  { icon: Sparkles, title: 'Creativity', description: 'We find practical ways to make custom details, finishes, and components.' },
  { icon: Award, title: 'Quality', description: 'We check materials, dimensions, and finishes throughout production.' },
  { icon: Handshake, title: 'Collaboration', description: 'We work with your team from the first drawings through production.' },
  { icon: Sprout, title: 'Sustainability', description: 'We plan panel layouts and cutting lists to make better use of each sheet.' },
];

const workPractices = [
  {
    title: 'Precision',
    description: 'We work to the agreed dimensions and tolerances so components fit as planned.',
    image: '/images/references/cnc-router-detail.webp',
  },
  {
    title: 'Quality Control',
    description: 'We inspect materials before cutting and check finished parts before dispatch.',
    image: serviceImages['edge-banding'],
  },
  {
    title: 'Professional Collaboration',
    description: 'We review drawings and requirements with architects, designers, and project managers.',
    image: serviceImages['cutting-list-preparation'],
  },
  {
    title: 'Material Efficiency',
    description: 'We plan cutting lists and panel layouts to get more usable parts from each sheet.',
    image: serviceImages['material-quality-assessment'],
  },
  {
    title: 'Reliable Timelines',
    description: 'We plan production around your schedule and keep you updated through delivery.',
    image: siteImages.factoryInterior,
  },
  {
    title: 'Client Support',
    description: 'We help with site measurements and material choices before production starts.',
    image: serviceImages['site-visit'],
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="site-page-intro">
        <div className="container-wide">
          <Reveal>
            <p className="eyebrow">About Ambience</p>
            <h1 className="heading-lg mt-3 max-w-4xl">
              Creating Better Production Behind Better Interiors.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Ambience Interior Factory is an interior manufacturing and
              production facility based in {siteConfig.location.full}. We are
              the production partner behind interior designers, architects,
              contractors, builders and project teams — providing the backend
              manufacturing that turns interior requirements into accurately
              produced components.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Image strip */}
      <section className="border-b border-border bg-white py-12">
        <div className="container-wide grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { src: serviceImages['non-metal-cnc-router-cutting'], alt: 'CNC router cutting a board' },
            { src: serviceImages['panel-sheet-cutting'], alt: 'Horizontal panel saw with a feed table' },
            { src: serviceImages['metal-fiber-laser-cutting'], alt: 'Fiber laser sheet metal cutting machine' },
          ].map((img, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border">
                <DynamicImage
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="h-full w-full"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="facility-story" className="border-b border-border bg-brand-wash py-16 sm:py-24">
        <div className="container-wide grid gap-9 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
          <Reveal>
            <p className="eyebrow">Our Story</p>
            <h2 id="facility-story" className="heading-lg mt-3 max-w-[14ch] text-balance">How Our Factory Grew</h2>
            <a href="https://www.youtube.com/watch?v=6SkApJJUkIc" className="mt-6 inline-block font-medium text-primary-dark underline">Watch our company video</a>
          </Reveal>

          <ol>
            {milestones.map((milestone) => (
              <li key={milestone.title} className="relative border-l border-border pb-7 pl-5 last:border-transparent last:pb-0 sm:pb-8 sm:pl-7">
                <span
                  aria-hidden="true"
                  className={milestone.current
                    ? 'absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-teal'
                    : 'absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full border border-teal bg-white'}
                />
                {milestone.current && <p className="mb-1 text-sm font-semibold text-primary-dark">Today</p>}
                <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">{milestone.title}</h3>
                <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">{milestone.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="core-values" className="border-b border-border bg-brand-wash py-16 sm:py-24">
        <div className="container-wide">
          <h2 id="core-values" className="heading-lg text-center">Our Core Values</h2>
          <ul className="mx-auto mt-8 grid max-w-6xl gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {values.map(({ title, description, icon: Icon }) => (
              <li key={title} className="site-card flex flex-col items-center px-5 py-7 text-center sm:p-6 lg:py-8">
                <Icon aria-hidden="true" className="h-8 w-8 text-primary-dark" strokeWidth={1.6} />
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">{title}</h3>
                <p className="mt-2 max-w-[26ch] text-sm leading-relaxed text-muted-foreground">{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="work-practices-title" className="border-b border-border bg-white py-16 sm:py-24">
        <div className="container-wide">
          <h2 id="work-practices-title" className="heading-lg">How We Work</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {workPractices.map(({ title, description, image }) => (
              <li key={title} className="site-card overflow-hidden">
                <div className="relative aspect-[2/1] bg-secondary">
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="px-5 pb-6 pt-5 sm:px-6">
                  <h3 className="text-lg font-semibold tracking-tight text-foreground">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Leadership Section */}
      <LeadershipSection />

      {/* CTA Section */}
      <CTASection />
    </>
  );
}
