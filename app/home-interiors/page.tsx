import Link from 'next/link';
import Image from 'next/image';
import { productImages } from '@/config/images';
import { pageSeo } from '@/config/seo';
import { Breadcrumbs } from '@/components/site/structured-data';

export const metadata = pageSeo('/home-interiors', 'Home Interiors in Trivandrum',
  'Plan modular kitchens, fitted wardrobes, TV units and dining storage with Ambience Interior Factory in Killipalam near Chalai Market, Thiruvananthapuram.',
  { url: productImages['kitchen-interiors'].hero, alt: 'Modular kitchen cabinets' });

const rooms = [
  ['kitchen-interiors', 'Modular kitchens', 'Mark the sink, hob and refrigerator on your plan so drawers and shutters have room to open.'],
  ['bedroom-interiors', 'Bedrooms and wardrobes', 'Measure the wall and the space beside the bed before choosing wardrobe doors or a dressing unit.'],
  ['living-interiors', 'Living rooms and TV units', 'Share the TV size and socket positions to plan the console, cable access and display shelves.'],
  ['dining-interiors', 'Dining rooms', 'Allow space to pull out chairs when deciding the depth of a crockery cabinet.'],
  ['pooja-units', 'Pooja and prayer units', 'Choose a wall or corner and list the items you want on display or in closed storage.'],
  ['partitions', 'Room partitions', 'Tell us how much light and privacy you want between the living and dining areas.'],
];

export default function HomeInteriors() {
  return (
    <>
      <section className="site-page-intro">
        <div className="container-wide">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Home Interiors', path: '/home-interiors' }]} />
          <h1 className="heading-lg mt-6">Home Interiors in Trivandrum</h1>
          <p className="mt-5 max-w-2xl leading-relaxed">Ambience Interior Factory makes custom furniture and cabinetry in Killipalam near Chalai Market, Thiruvananthapuram. Plan one room or request a turnkey interior package for your home.</p>
          <Link href="/contact#enquiry" className="site-action mt-6">Request a home estimate</Link>
        </div>
      </section>
      <section className="container-wide py-14">
        <h2 className="heading-md">Explore completed work by room</h2>
        <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rooms.map(([slug, name, tip]) => (
            <Link className="site-card group overflow-hidden" key={slug} href={'/products/' + slug}>
              <Image src={productImages[slug].hero} alt={productImages[slug].completed?.[0].alt ?? name} width={800} height={450} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="aspect-video w-full object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold group-hover:underline">{name} ↗</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{tip}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="bg-brand-wash py-14">
        <div className="container-wide max-w-3xl space-y-5 leading-relaxed">
          <h2 className="heading-md">What affects the cost of home interiors?</h2>
          <p>Two flats with the same floor area can need very different budgets. A kitchen with tall pantry units, pull-out baskets and overhead cabinets needs more material and hardware than a single row of base units.</p>
          <p>Send a floor plan, site location, room photos and preferred finishes. Ask for a room-by-room estimate listing boards, hardware, delivery and installation so you can compare quotes on the same scope.</p>
          <p>Already have a carpenter? Explore our <Link className="underline" href="/services">panel cutting, lamination and edge banding services</Link>. If you need measurements, <Link href="/services/site-visit" className="underline">request a site visit</Link>.</p>
          <Link href="/contact#enquiry" className="site-action">Discuss your project</Link>
        </div>
      </section>
    </>
  );
}
