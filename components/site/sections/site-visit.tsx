import { Reveal } from '@/components/site/reveal';

const steps = [
  {
    title: 'Understand the requirement',
    supporting: 'Review project scope, drawings, and technical parameters.',
  },
  {
    title: 'Arrange site visit',
    supporting: 'On-site evaluation of the space and environmental factors.',
  },
  {
    title: 'Review measurements',
    supporting: 'Verification of precise dimensions and clearances.',
  },
  {
    title: 'Prepare drawings where required',
    supporting: 'Production CAD detailing for fabrication accuracy.',
  },
  {
    title: 'Prepare cutting list',
    supporting: 'Optimised component breakdown to minimise material waste.',
  },
  {
    title: 'Prepare material list',
    supporting: 'Substrates, laminates, hardware, and edge bands.',
  },
  {
    title: 'Help select materials',
    supporting: 'Guidance on durability, finish compatibility, and quality.',
  },
  {
    title: 'Begin factory production',
    supporting: 'Precision CNC routing, laser cutting, pressing, and QC.',
  },
];

export function SiteVisitSection() {
  return (
    <section aria-labelledby="technical-support" className="border-b border-border bg-white py-16 sm:py-24">
      <div className="container-wide grid items-start gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
        <Reveal>
          <p className="eyebrow">Site Visit & Technical Support</p>
          <h2 id="technical-support" className="heading-lg mt-3 text-balance">More Than Manufacturing.</h2>
          <p className="mt-5 max-w-prose text-base leading-relaxed text-muted-foreground sm:text-lg">
            We help you understand the production before the production begins.
            From initial requirement review to final factory manufacturing, our
            structured process ensures dimensional precision and quality at every step.
          </p>
        </Reveal>
        <ol className="site-card px-5 sm:px-8">
          {steps.map(({ title, supporting }, index) => (
            <li key={title} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-4 border-b border-border py-4 last:border-0 sm:gap-5 sm:py-5">
              <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-full bg-brand-wash text-sm font-semibold tabular-nums text-brand-blue">
                {index + 1}
              </span>
              <div>
                <h3 className="font-semibold tracking-tight text-brand-ink">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{supporting}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
