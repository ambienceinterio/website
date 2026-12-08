import { Reveal } from '@/components/site/reveal';
import { clients } from '@/data/clients';

export function ClientLogosSection() {
  // Duplicate for seamless infinite marquee scrolling
  const marqueeClients = [...clients, ...clients, ...clients, ...clients];

  return (
    <section className="border-b border-border bg-white py-14 sm:py-18 overflow-hidden">
      <div className="container-wide">
        <Reveal>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground/70">
            Trusted by Professionals
          </p>
        </Reveal>
      </div>

      {/* Infinite moving marquee strip */}
      <Reveal delay={0.1}>
        <div className="group relative mt-9 overflow-hidden">
          <div className="flex w-max animate-marquee gap-12 sm:gap-16 group-hover:[animation-play-state:paused]">
            {marqueeClients.map((client, i) => (
              <div
                key={`${client.id}-${i}`}
                className="flex h-12 shrink-0 items-center justify-center transition-all duration-300"
              >
                <span className="text-xs sm:text-sm font-semibold tracking-widest text-muted-foreground/50 transition-colors duration-300 group-hover:text-foreground uppercase whitespace-nowrap">
                  {client.name.replace(/\[|\]/g, '')}
                </span>
              </div>
            ))}
          </div>

          {/* Smooth left & right edge gradient fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-36 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-36 bg-gradient-to-l from-white to-transparent" />
        </div>
      </Reveal>
    </section>
  );
}
