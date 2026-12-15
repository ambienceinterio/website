const steps = [
  {
    title: 'Tell us what you need',
    description: 'Share your requirements and any drawings. If we need to see the space, we’ll arrange a site visit to check measurements and clearances.',
  },
  {
    title: 'Agree on the production plan',
    description: 'We’ll help you choose materials and finishes, prepare drawings where needed, and turn the approved details into a cutting list.',
  },
  {
    title: 'Make and check the components',
    description: 'We cut, route, and finish the parts at our factory, then check their dimensions and finish against the agreed specifications.',
  },
  {
    title: 'Deliver for installation',
    description: 'We deliver the finished components ready for your team to install.',
  },
];

export function ProductionProcessSection() {
  return (
    <section aria-labelledby="production-process-title" className="border-b border-border bg-white py-16 sm:py-24">
      <div className="container-wide grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
        <div>
          <p className="eyebrow">Production Process</p>
          <h2 id="production-process-title" className="heading-lg mt-3 max-w-[16ch] text-balance">From Requirement to Delivery</h2>
        </div>

        <ol>
          {steps.map(({ title, description }, index) => (
            <li key={title} className="relative grid grid-cols-[2rem_minmax(0,1fr)] gap-4 pb-7 before:absolute before:bottom-0 before:left-4 before:top-8 before:w-px before:bg-border last:pb-0 last:before:hidden sm:gap-6 sm:pb-8">
              <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-full border border-border bg-white text-sm font-semibold tabular-nums text-brand-blue">
                {index + 1}
              </span>
              <div className="pt-0.5">
                <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">{title}</h3>
                <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
