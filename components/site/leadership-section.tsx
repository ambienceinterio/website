import Image from 'next/image';

const leaders = [
  {
    name: 'Anoop Ashok',
    role: 'Founder & Visionary',
    portrait: '/images/anoop-ashok.png',
    summary: 'Anoop leads factory operations and guides the development of Ambience’s manufacturing capabilities. His work covers CNC and laser cutting, machining standards, and quality control.',
  },
  {
    name: 'Mrs. Arya Anoop',
    role: 'Co-Founder',
    portrait: '/images/arya-anoop.png',
    summary: 'Arya leads client coordination and helps the estimating and production teams work together from enquiry through delivery. She also oversees materials coordination and production planning.',
  },
];

export function LeadershipSection() {
  return (
    <section aria-labelledby="leadership-title" className="border-b border-border bg-brand-wash py-14 sm:py-20">
      <div className="container-wide">
        <h2 id="leadership-title" className="heading-lg text-center">Our Leadership</h2>
        <div className="mx-auto mt-7 grid max-w-6xl gap-5 sm:mt-9 lg:grid-cols-2">
          {leaders.map((leader) => (
            <article key={leader.name} className="site-card grid grid-cols-[7rem_minmax(0,1fr)] gap-x-4 gap-y-3 p-4 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-x-6 sm:p-6 xl:grid-cols-[11rem_minmax(0,1fr)]">
              <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-secondary sm:row-span-2">
                <Image
                  src={leader.portrait}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 176px, (min-width: 640px) 160px, 112px"
                  className="object-cover object-[50%_35%]"
                />
              </div>
              <div className="self-center sm:self-end">
                <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{leader.name}</h3>
                <p className="mt-1 text-sm font-medium text-primary-dark">{leader.role}</p>
              </div>
              <p className="col-span-2 max-w-prose self-start text-sm leading-relaxed text-muted-foreground sm:col-span-1 sm:col-start-2 sm:text-base">{leader.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
