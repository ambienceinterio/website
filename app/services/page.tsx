import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ClipboardList, Ruler, Layers3 } from 'lucide-react';
import { pageSeo, servicePath } from '@/config/seo';
import { getServiceBySlug } from '@/data/services';
import { serviceImages } from '@/config/images';
import { SiteVisitSection } from '@/components/site/sections/site-visit';
import { CTASection } from '@/components/site/cta-section';

export const metadata: Metadata = pageSeo('/services', 'CNC and Panel Manufacturing Services in Trivandrum', 'Non-metal CNC router cutting, metal fiber laser cutting, panel sheet cutting, edge banding, mica pressing, mini fixing, site visits, cutting list preparation and material quality assessment at Ambience Interior Factory.');

const workshop = [
  { slug: 'non-metal-cnc-router-cutting', text: 'Cut intricate screens, lettering and furniture profiles from MDF, plywood or acrylic.' },
  { slug: 'metal-fiber-laser-cutting', text: 'Turn metal sheets into decorative gates, facades and railing panels.' },
  { slug: 'panel-sheet-cutting', text: 'Cut boards to the dimensions on your cutting list.' },
  { slug: 'mica-lamination-pressing', text: 'Bond laminate to panels and shutters for a smooth, even finish.' },
  { slug: 'edge-banding', text: 'Seal exposed board edges with matching or contrasting tape.' },
  { slug: 'mini-fixing', text: 'Prepare joints for accurate cabinet and furniture assembly.' },
];

const planning = [
  { slug: 'site-visit', icon: Ruler, text: 'Check dimensions and clearances on site.' },
  { slug: 'cutting-list-preparation', icon: ClipboardList, text: 'Break drawings down into parts, sizes and quantities.' },
  { slug: 'material-quality-assessment', icon: Layers3, text: 'Check boards and finishes against your project requirements.' },
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-brand-wash pb-12 pt-12 sm:py-16 lg:py-20">
        <div className="container-wide">
          <header className="mb-8 flex flex-col gap-4 lg:mb-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow flex items-center gap-3 before:h-px before:w-9 before:bg-primary">Factory services</p>
              <h1 className="heading-lg mt-3">Interior Factory Services in Trivandrum</h1>
            </div>
            <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              Our team in Killipalam near Chalai Market cuts, laminates and finishes panels for homeowners, carpenters and interior contractors.
            </p>
          </header>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
            {workshop.map(({ slug, text }, index) => {
              const service = getServiceBySlug(slug)!;
              const featured = index < 2;
              const width = index === 0 ? 'lg:col-span-7' : index === 1 ? 'lg:col-span-5' : 'lg:col-span-3';
              return (
                <Link key={slug} id={slug} href={servicePath(slug)}
                  className={`group relative isolate flex min-w-0 scroll-mt-28 flex-col overflow-hidden rounded-2xl shadow-sm transition-shadow hover:shadow-lg target:ring-4 target:ring-primary ${width} ${featured ? 'min-h-[21rem] justify-end bg-charcoal text-white lg:min-h-[26rem]' : 'bg-white text-charcoal'}`}>
                  <div className={featured ? 'absolute inset-0 -z-10' : 'relative aspect-[16/10] overflow-hidden'}>
                    <Image src={serviceImages[slug]} alt="" fill priority={featured}
                      sizes={featured ? '(min-width: 640px) 55vw, 100vw' : '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw'}
                      className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105" />
                    {featured && <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />}
                  </div>
                  <span aria-hidden="true" className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white text-primary-dark shadow-sm transition-colors group-hover:bg-primary group-hover:text-white">
                    <ArrowUpRight size={21} />
                  </span>
                  <div className={featured ? 'p-6 lg:p-8' : 'p-5 xl:p-6'}>
                    <h2 className={`text-balance font-semibold tracking-tight ${featured ? 'max-w-[19ch] text-3xl leading-tight xl:text-4xl' : 'text-xl leading-snug'}`}>{service.name}</h2>
                    <p className={featured ? 'mt-3 max-w-md text-base leading-relaxed text-white/90' : 'mt-2 text-sm leading-relaxed text-muted-foreground'}>{text}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-12 text-white sm:py-16">
        <div className="container-wide">
          <h2 className="text-3xl font-semibold tracking-tight">Project planning</h2>
          <div className="mt-7 grid gap-6 md:grid-cols-3 lg:gap-10">
            {planning.map(({ slug, icon: Icon, text }) => (
              <Link key={slug} id={slug} href={servicePath(slug)}
                className="group flex scroll-mt-28 items-start gap-4 border-t border-white/25 pt-5 hover:border-gold target:border-gold">
                <Icon aria-hidden="true" className="mt-1 shrink-0 text-gold" />
                <div>
                  <h3 className="text-lg font-semibold group-hover:text-gold">{getServiceBySlug(slug)!.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">{text}</p>
                </div>
                <ArrowUpRight aria-hidden="true" className="ml-auto mt-1 h-5 w-5 shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Site visit / technical support timeline */}
      <section className="border-b border-border bg-white py-16">
        <div className="container-wide">
          <p className="eyebrow">Planning your order</p>
          <h2 className="heading-md mt-3">From drawings to installation</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              ['Design and assembly', 'Share DXF, CDR or PDF drawings for conversion, 3D previews and cutting lists. Ask about hot and cold pressing, CNC drilling, multi-boring, profile fixing and modular furniture assembly.'],
              ['Panels and signage', 'We process MDF, plywood, PVC, WPC, Multiwood, acrylic and aluminium composite panels. For shop signs, ask about engraving, layered letters and LED backlighting.'],
              ['Metalwork and finishing', 'Discuss GI, mild steel, stainless steel, brass, aluminium or Corten steel with us. We can scope frame fabrication, welding, powder coating, painting and site installation.'],
            ].map(([title, detail]) => (
              <div className="site-card p-6" key={title}>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{detail}</p>
              </div>
            ))}
          </div>
          <p className="mt-7 max-w-3xl">Request individual factory operations or a turnkey interior package. We arrange pickup in Trivandrum and delivery across Kerala.</p>
          <Link href="/faq" className="mt-4 inline-block font-medium text-primary-dark underline">Check sheet sizes, tolerances and delivery times</Link>
        </div>
      </section>
      <SiteVisitSection />

      <CTASection />
    </>
  );
}
