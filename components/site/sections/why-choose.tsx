import { Reveal } from '@/components/site/reveal';
import { Target, Zap, Lightbulb, Wrench, Heart, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: Target,
    title: 'Precision & Quality',
    description:
      'Accurate production with attention to dimensions, finishing and consistency across every component.',
  },
  {
    icon: Zap,
    title: 'Efficiency & Productivity',
    description:
      'Structured factory workflows designed to improve project execution and reduce turnaround times.',
  },
  {
    icon: Lightbulb,
    title: 'Customisation & Innovation',
    description:
      'Flexible production for custom requirements, patterns and dimensions — from prototype to batch.',
  },
  {
    icon: Wrench,
    title: 'Technical Expertise',
    description:
      'Experienced handling of CNC, panel processing, edge banding, lamination and fabrication.',
  },
  {
    icon: Heart,
    title: 'Customer Satisfaction',
    description:
      'Clear communication, quality-focused production and dependable support at every stage.',
  },
  {
    icon: ShieldCheck,
    title: 'Reliability & Timeliness',
    description:
      'Consistent delivery schedules and dependable production that keeps your project on track.',
  },
];

export function WhyChooseSection() {
  return (
    <section aria-labelledby="why-ambience" className="border-b border-border bg-white py-16 sm:py-24">
      <div className="container-wide">
        <Reveal y={32} startOpacity={0.45}>
          <h2 id="why-ambience" className="heading-lg max-w-[22ch] text-balance">Why Professionals Choose Ambience</h2>
        </Reveal>

        <ul className="mt-8 grid gap-4 sm:mt-10 sm:auto-rows-fr sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <li key={feature.title}>
              <Reveal delay={index * 0.075} y={36} startOpacity={0.45} className="h-full">
                <div className="h-full rounded-2xl border border-border bg-secondary/30 p-5 sm:p-6">
                  <span aria-hidden="true" className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-dark/10 text-primary-dark">
                    <feature.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-2 max-w-[40ch] text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
