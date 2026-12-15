import { GoogleProfiles } from '@/components/site/google-profiles';
import { QRCodeSVG } from 'qrcode.react';
import { pageSeo } from '@/config/seo';
import type { Metadata } from 'next';
import { Reveal } from '@/components/site/reveal';
import { CTASection } from '@/components/site/cta-section';
import { ContactFormClient } from '@/components/site/contact-form';
import { siteConfig, buildWhatsAppLink, buildMailtoLink, telephoneHref } from '@/config/site';
import { MapPin, Phone, Mail, MessageCircle, Clock, ExternalLink } from 'lucide-react';

export const metadata: Metadata = pageSeo('/contact', 'Contact Our Killipalam Factory in Trivandrum', 'Call or WhatsApp Ambience Interior Factory near Chalai Market in Killipalam, Thiruvananthapuram for home interiors, panel processing or CNC cutting quotes.');

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="site-page-intro">
        <div className="container-wide">
          <Reveal>
            <p className="eyebrow">Contact</p>
            <h1 className="heading-lg mt-3">Contact our Killipalam factory</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              For a home interior estimate, share your floor plan and the rooms you want to furnish. For factory job work, send a drawing or cutting list with material, thickness and quantity.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Contact info grid */}
      <section className="border-b border-border bg-white py-16 sm:py-24">
        <div className="container-wide grid grid-cols-1 gap-5 lg:grid-cols-3">
          {/* Location */}
          <Reveal>
            <div className="site-card h-full min-w-0 p-5 sm:p-7">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-wash text-brand-blue">
                <MapPin className="h-5 w-5" />
              </span>
              <h2 className="heading-sm mt-5">Location</h2>
              <div className="mt-3 space-y-1 text-sm text-muted-foreground">
                <p className="font-medium text-foreground">{siteConfig.name}</p>
                <p>{siteConfig.location.line1}</p>
                <p>{siteConfig.location.city}</p>
                <p>{siteConfig.location.state}, {siteConfig.location.country}</p>
              </div>
              <a
                href={siteConfig.location.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-muted-foreground"
              >
                Find Killipalam on Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <h3 className="mt-6 font-semibold">Areas we serve</h3>
              <p className="mt-2 text-sm text-muted-foreground">We serve projects across Trivandrum, including Chalai, Attakulangara, Manacaud and Karamana. Call ahead for directions and visiting hours.</p>
            </div>
          </Reveal>

          {/* Contact */}
          <Reveal delay={0.1}>
            <div className="site-card h-full min-w-0 p-5 sm:p-7">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-wash text-brand-blue">
                <Phone className="h-5 w-5" />
              </span>
              <h2 className="heading-sm mt-5">Contact</h2>
              <a href="#enquiry" className="mt-3 inline-block text-sm font-medium underline">Prepare an enquiry</a>
              <div className="mt-3 space-y-3 text-sm">
                {telephoneHref && (<a href={telephoneHref} className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="h-4 w-4 shrink-0" />
                  {siteConfig.contact.phone}
                </a>)}
                {buildWhatsAppLink() && (
                  <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  WhatsApp
                </a>
                )}
                <a className="flex items-center gap-2" href={`tel:+${siteConfig.contact.secondary}`}><Phone className="h-4 w-4" />+91 9778484204</a>
                <a className="flex items-center gap-2" href={`https://wa.me/${siteConfig.contact.secondary}`}><MessageCircle className="h-4 w-4" />WhatsApp second line</a>
                {buildMailtoLink() && (
                  <a
                  href={buildMailtoLink()}
                  className="flex items-center gap-2 break-all text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  {siteConfig.contact.email}
                </a>
                )}
              </div>
            </div>
          </Reveal>

          {/* Working Hours */}
          <Reveal delay={0.2}>
            <div className="site-card h-full min-w-0 p-5 sm:p-7">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-wash text-brand-blue">
                <Clock className="h-5 w-5" />
              </span>
              <h2 className="heading-sm mt-5">Working Hours</h2>
              <div className="mt-3 divide-y divide-border text-sm">
                {siteConfig.workingHours.map((wh) => (
                  <div key={wh.day} className="flex justify-between gap-2 py-1.5 text-muted-foreground">
                    <span>{wh.day}</span>
                    <span className="whitespace-nowrap text-right tabular-nums">{wh.hours}</span>
                  </div>
                ))}
              </div>
              {buildWhatsAppLink() && <div className="mt-6 flex items-center gap-4 text-sm">
                <QRCodeSVG value={buildWhatsAppLink()} size={108} marginSize={4} title="WhatsApp contact code" />
                <a className="underline" href={buildWhatsAppLink()}>Scan or tap to chat on WhatsApp</a>
              </div>}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-brand-wash py-12">
        <div className="container-wide">
          <h2 className="heading-md mb-6">Find us on Google</h2>
          <GoogleProfiles />
        </div>
      </section>

      {/* Enquiry form */}
      <ContactFormClient />

      <CTASection />
    </>
  );
}
