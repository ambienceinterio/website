import { pageSeo } from '@/config/seo';
import type { Metadata } from 'next';
import { Reveal } from '@/components/site/reveal';
import { DynamicImage } from '@/components/site/dynamic-image';
import { CTASection } from '@/components/site/cta-section';
import { LeadershipSection } from '@/components/site/leadership-section';
import { serviceImages } from '@/config/images';
import { siteConfig } from '@/config/site';
import { Factory, Target, Users, Leaf, Zap, Heart } from 'lucide-react';

export const metadata: Metadata = pageSeo('/about', 'Interior Manufacturing Factory in Trivandrum', 'Ambience Interior Factory is an interior manufacturing and production facility in Killipalam, Thiruvananthapuram, serving designers, architects, contractors and project teams across Kerala.');

const milestones = [
  {
    phase: 'Phase 01',
    period: 'Founding & Inception',
    title: 'Establishment of Manufacturing Base',
    description:
      'Ambience Interior Factory was founded in Killipalam, Thiruvananthapuram, establishing backend production capabilities dedicated to interior architectural components.',
  },
  {
    phase: 'Phase 02',
    period: 'Machinery Expansion',
    title: 'CNC Router & Panel Processing',
    description:
      'Integrated high-precision non-metal CNC router machinery, allowing rapid 2D/3D cutting, profiling, and customized panel sizing for interior projects.',
  },
  {
    phase: 'Phase 03',
    period: 'Surface Finishing',
    title: 'Mica Lamination & Edge Banding',
    description:
      'Expanded factory footprint to include hot/cold laminate pressing and automated high-durability edge banding for seamless joinery.',
  },
  {
    phase: 'Phase 04',
    period: 'Advanced Metal Fabrication',
    title: 'Metal Fiber Laser Cutting',
    description:
      'Introduced industrial fiber laser cutting technology for custom architectural metal screens, gates, handrails, and bespoke metal interior accents.',
  },
  {
    phase: 'Phase 05',
    period: 'Workflow Optimization',
    title: 'Structured Technical Support',
    description:
      'Established end-to-end technical support including site measurement verification, cutting list preparation, and material optimization workflows.',
  },
  {
    phase: 'Current Phase',
    period: 'Modern Facility',
    title: 'Full-Service Interior Production Partner',
    description:
      'Operating as a dependable manufacturing partner for interior designers, architects, contractors, and project teams across Kerala.',
  },
];

const values = [
  {
    icon: Factory,
    title: 'Precision',
    description:
      'Every component is manufactured with strict attention to dimensional accuracy and tolerance consistency.',
  },
  {
    icon: Target,
    title: 'Quality Control',
    description:
      'Rigorous multi-stage inspection from raw substrate assessment through cutting, pressing, and finishing.',
  },
  {
    icon: Users,
    title: 'Professional Collaboration',
    description:
      'Working closely alongside architects, interior designers, and project managers to meet project specifications.',
  },
  {
    icon: Leaf,
    title: 'Material Efficiency',
    description:
      'Optimised cutting lists and panel nesting algorithms to minimize substrate waste and environmental impact.',
  },
  {
    icon: Zap,
    title: 'Reliable Timelines',
    description:
      'Structured manufacturing workflows that ensure dependable turnaround times and consistent delivery schedules.',
  },
  {
    icon: Heart,
    title: 'Client-Centric Support',
    description:
      'Transparent communication, material guidance, and dedicated on-site technical support before production begins.',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-border bg-white py-16 sm:py-24">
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
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-border">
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

      {/* Our Story — Refined Timeline */}
      <section className="border-b border-border bg-secondary/20 py-16 sm:py-24">
        <div className="container-wide max-w-4xl">
          <Reveal>
            <p className="eyebrow">Our Story</p>
            <h2 className="heading-lg mt-3">Evolution of Our Production Facility</h2>
            <p className="mt-4 text-base text-muted-foreground">
              A structured trajectory of expanding manufacturing capabilities and precision machinery.
            </p>
          </Reveal>

          <div className="mt-14 relative">
            {/* Continuous vertical timeline line */}
            <div
              className="absolute left-[15px] sm:left-[23px] top-3 bottom-3 w-[2px] bg-border"
              aria-hidden="true"
            />

            <div className="space-y-10">
              {milestones.map((milestone, i) => (
                <Reveal key={milestone.title} delay={i * 0.06}>
                  <div className="group relative flex items-start gap-6 sm:gap-8">
                    {/* Node Dot */}
                    <span className="relative z-10 mt-1 flex h-8 w-8 sm:h-12 sm:w-12 shrink-0 items-center justify-center border-2 border-border bg-white transition-all duration-300 group-hover:border-teal group-hover:bg-teal group-hover:text-white">
                      <span className="text-[10px] sm:text-xs font-bold tabular-nums">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </span>

                    {/* Milestone Details */}
                    <div className="flex-1 border border-border bg-white p-6 sm:p-8 transition-all hover:border-foreground/30 hover:shadow-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-semibold uppercase tracking-[0.15em] text-teal">
                          {milestone.phase}
                        </span>
                        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          {milestone.period}
                        </span>
                      </div>
                      <h3 className="mt-2 text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                        {milestone.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-b border-border bg-white py-16 sm:py-24">
        <div className="container-wide">
          <Reveal>
            <p className="eyebrow">Core Values</p>
            <h2 className="heading-lg mt-3">What We Stand For</h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={(i % 3) * 0.08} className="h-full">
                <div className="flex h-full flex-col justify-between bg-white p-8 transition-colors hover:bg-secondary/40">
                  <div>
                    <span className="flex h-11 w-11 items-center justify-center bg-teal text-white">
                      <value.icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold tracking-tight">
                      {value.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {value.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <LeadershipSection />

      {/* CTA Section */}
      <CTASection />
    </>
  );
}
