import Link from 'next/link';
import { buildMailtoLink, buildWhatsAppLink, siteConfig, telephoneHref } from '@/config/site';

export function ManufacturingGuide() {
  const email = buildMailtoLink();
  const whatsapp = buildWhatsAppLink();

  return (
    <section className="border-y bg-secondary/30 py-12 sm:py-16">
      <div className="container-wide">
        <h2 className="heading-lg">From drawings to finished components</h2>
        <div className="mt-7 grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="heading-sm">Cutting and panel preparation</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Architects, designers, contractors and furniture makers can bring a dimensioned drawing or cutting list to the factory.
              <Link href="/services/non-metal-cnc-router-cutting" className="ml-1 text-primary-dark underline">Non-metal CNC routing</Link> covers shaped profiles and cutouts, while
              <Link href="/services/panel-sheet-cutting" className="ml-1 text-primary-dark underline">panel cutting</Link> prepares rectangular parts to the dimensions in your schedule.
              Identify exposed faces and confirm the finished size of each part before production.
            </p>
          </div>
          <div>
            <h3 className="heading-sm">Finishing and joinery</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              A cut panel can still need <Link href="/services/edge-banding" className="text-primary-dark underline">edge banding</Link>,
              <Link href="/services/mica-lamination-pressing" className="ml-1 text-primary-dark underline">mica pressing</Link> or
              <Link href="/services/mini-fixing" className="ml-1 text-primary-dark underline">Minifix preparation</Link>.
              Mark which edges will remain visible, which faces need laminate, and where the hardware sits. For a project with metal and non-metal parts, list them separately when enquiring so we can confirm the process available for each material.
            </p>
          </div>
          <div>
            <h3 className="heading-sm">Kitchen, wardrobe and custom parts</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Plan <Link href="/products/kitchen-interiors" className="text-primary-dark underline">modular kitchen components</Link>,
              <Link href="/products/bedroom-interiors" className="ml-1 text-primary-dark underline">wardrobe components</Link> and
              <Link href="/products/custom-components" className="ml-1 text-primary-dark underline">custom furniture parts</Link> around the installation sequence.
              Label repeat parts in your cutting list and note which pieces are handed or mirrored. If you have selected a board or laminate, identify its specification and ask about suitability before purchasing a full batch.
            </p>
          </div>
        </div>
        <div className="mt-9 grid gap-7 border-t pt-8 md:grid-cols-2">
          <div>
            <h3 className="heading-sm">Materials and estimates</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Tell us whether you plan to supply the boards and hardware or want sourcing included in the estimate. Include material codes, thicknesses, quantities and a target date. Share the site or collection location so we can confirm the production and handover arrangements for your project. If your drawings are still being finalized, identify any open dimensions before requesting a production quote.
            </p>
          </div>
          <div>
            <h3 className="heading-sm">Find the factory in Trivandrum</h3>
            <address className="mt-3 not-italic leading-relaxed text-muted-foreground">
              {siteConfig.location.streetAddress && <>{siteConfig.location.streetAddress}<br /></>}
              {siteConfig.location.full}
            </address>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium text-primary-dark">
              <a href={siteConfig.location.mapsUrl} className="underline">{siteConfig.location.mapsPin ? 'Open factory pin in Google Maps' : 'Find the factory area in Google Maps'}</a>
              <Link href="/contact#enquiry" className="underline">Prepare an enquiry</Link>
              {telephoneHref && <a href={telephoneHref} className="underline">{siteConfig.contact.phone}</a>}
              {email && <a href={email} className="underline">Email the factory</a>}
              {whatsapp && <a href={whatsapp} className="underline">WhatsApp</a>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
