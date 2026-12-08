import { Reveal } from '@/components/site/reveal';
import { SectionHeading } from '@/components/site/section-heading';

const steps = [
  { num: '01', title: 'Consultation', description: 'Understanding the project scope and requirements.' },
  { num: '02', title: 'Site Assessment', description: 'On-site evaluation of dimensions and conditions.' },
  { num: '03', title: 'Planning', description: 'Production planning and workflow definition.' },
  { num: '04', title: 'Cutting List', description: 'Structured cutting requirements preparation.' },
  { num: '05', title: 'Material Selection', description: 'Choosing appropriate materials for the application.' },
  { num: '06', title: 'Factory Production', description: 'Manufacturing components to specification.' },
  { num: '07', title: 'Quality Check', description: 'Inspection of dimensions, finish and consistency.' },
  { num: '08', title: 'Delivery', description: 'Production-ready components delivered for installation.' },
];

export function ProductionProcessSection() {
  return (
    <section className="border-b border-border bg-charcoal py-20 text-charcoal-foreground sm:py-28">
      <div className="container-wide">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/50">
            Production Process
          </p>
          <h2 className="heading-lg mt-3 text-white">From Requirement to Reality.</h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-4 lg:grid-cols-8">
          {steps.map((step, i) => (
            <Reveal key={step.num} delay={i * 0.05}>
              <div className="group h-full bg-charcoal p-6 transition-colors hover:bg-white/5">
                <span className="text-sm font-semibold tabular-nums text-white/75">
                  {step.num}
                </span>
                <h3 className="mt-3 text-sm font-semibold tracking-tight text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/50">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
