'use client';

import { useState } from 'react';
import { Reveal } from '@/components/site/reveal';
import { cn } from '@/lib/utils';

const steps = [
  {
    num: '01',
    title: 'Understand the requirement',
    supporting: 'Review project scope, drawings, and technical parameters.',
  },
  {
    num: '02',
    title: 'Arrange site visit',
    supporting: 'On-site evaluation of the space and environmental factors.',
  },
  {
    num: '03',
    title: 'Review measurements',
    supporting: 'Verification of precise dimensions and clearances.',
  },
  {
    num: '04',
    title: 'Prepare drawings where required',
    supporting: 'Production CAD detailing for fabrication accuracy.',
  },
  {
    num: '05',
    title: 'Prepare cutting list',
    supporting: 'Optimised component breakdown to minimise material waste.',
  },
  {
    num: '06',
    title: 'Prepare material list',
    supporting: 'Substrates, laminates, hardware, and edge bands.',
  },
  {
    num: '07',
    title: 'Help select materials',
    supporting: 'Guidance on durability, finish compatibility, and quality.',
  },
  {
    num: '08',
    title: 'Begin factory production',
    supporting: 'Precision CNC routing, laser cutting, pressing, and QC.',
  },
];

export function SiteVisitSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const row1 = steps.slice(0, 4);
  const row2 = steps.slice(4, 8);

  return (
    <section className="border-b border-border bg-white py-20 sm:py-28">
      <div className="container-wide">
        <Reveal>
          <div className="max-w-3xl">
            <p className="eyebrow">Site Visit & Technical Support</p>
            <h2 className="heading-lg mt-3">More Than Manufacturing.</h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              We help you understand the production before the production begins.
              From initial requirement review to final factory manufacturing, our
              structured process ensures dimensional precision and quality at every step.
            </p>
          </div>
        </Reveal>

        {/* Desktop & Tablet: Structured 2-row horizontal process timeline (no horizontal scrolling) */}
        <div className="mt-16 hidden md:block">
          <div className="space-y-12">
            {/* Row 1: Steps 01 - 04 */}
            <div className="relative">
              {/* Connecting line behind nodes */}
              <div className="absolute left-8 right-8 top-5 h-[2px] bg-border" aria-hidden="true" />

              <div className="grid grid-cols-4 gap-6 relative">
                {row1.map((step, idx) => {
                  const globalIdx = idx;
                  const isHovered = hoveredIndex === globalIdx;
                  return (
                    <Reveal key={step.num} delay={idx * 0.08}>
                      <div
                        onMouseEnter={() => setHoveredIndex(globalIdx)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        className="group relative flex flex-col items-start pr-4 transition-all"
                      >
                        {/* Step Number Node */}
                        <div
                          className={cn(
                            'relative z-10 flex h-10 w-10 items-center justify-center border-2 bg-white text-xs font-semibold tabular-nums transition-all duration-300',
                            isHovered
                              ? 'border-teal bg-teal text-white shadow-sm scale-110'
                              : 'border-border text-foreground/80 group-hover:border-teal group-hover:text-teal'
                          )}
                        >
                          {step.num}
                        </div>

                        {/* Title & Description */}
                        <div className="mt-5">
                          <h3
                            className={cn(
                              'text-base font-semibold tracking-tight transition-colors duration-200',
                              isHovered ? 'text-teal' : 'text-foreground group-hover:text-teal'
                            )}
                          >
                            {step.title}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                            {step.supporting}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>

            {/* Row 2: Steps 05 - 08 */}
            <div className="relative pt-4">
              {/* Connecting line behind nodes */}
              <div className="absolute left-8 right-8 top-9 h-[2px] bg-border" aria-hidden="true" />

              <div className="grid grid-cols-4 gap-6 relative">
                {row2.map((step, idx) => {
                  const globalIdx = idx + 4;
                  const isHovered = hoveredIndex === globalIdx;
                  return (
                    <Reveal key={step.num} delay={(idx + 4) * 0.08}>
                      <div
                        onMouseEnter={() => setHoveredIndex(globalIdx)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        className="group relative flex flex-col items-start pr-4 transition-all"
                      >
                        {/* Step Number Node */}
                        <div
                          className={cn(
                            'relative z-10 flex h-10 w-10 items-center justify-center border-2 bg-white text-xs font-semibold tabular-nums transition-all duration-300',
                            isHovered
                              ? 'border-teal bg-teal text-white shadow-sm scale-110'
                              : 'border-border text-foreground/80 group-hover:border-teal group-hover:text-teal'
                          )}
                        >
                          {step.num}
                        </div>

                        {/* Title & Description */}
                        <div className="mt-5">
                          <h3
                            className={cn(
                              'text-base font-semibold tracking-tight transition-colors duration-200',
                              isHovered ? 'text-teal' : 'text-foreground group-hover:text-teal'
                            )}
                          >
                            {step.title}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                            {step.supporting}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile: Clean vertical timeline with no horizontal scrolling */}
        <div className="mt-12 md:hidden">
          <div className="relative border-l-2 border-border pl-6 space-y-8">
            {steps.map((step, i) => (
              <Reveal key={step.num} delay={i * 0.05}>
                <div className="relative">
                  {/* Timeline dot */}
                  <span className="absolute -left-[31px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-teal bg-white" />
                  <span className="text-xs font-semibold tabular-nums text-primary-dark uppercase tracking-wider">
                    Step {step.num}
                  </span>
                  <h3 className="mt-1 text-base font-semibold tracking-tight text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {step.supporting}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
