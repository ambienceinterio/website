import { pageSeo } from '@/config/seo';
import type { Metadata } from 'next';
import { Reveal } from '@/components/site/reveal';
import { CTASection } from '@/components/site/cta-section';
import { ContactFormClient } from '@/components/site/contact-form';
import { siteConfig, buildWhatsAppLink, buildMailtoLink, telephoneHref } from '@/config/site';
import { MapPin, Phone, Mail, MessageCircle, Clock, ExternalLink } from 'lucide-react';

export const metadata: Metadata = pageSeo('/contact', 'Contact the Factory in Killipalam', 'Contact Ambience Interior Factory in Killipalam, Thiruvananthapuram, Kerala. Reach us by phone, WhatsApp or email for interior manufacturing enquiries.');

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="border-b border-border bg-white py-16 sm:py-24">
        <div className="container-wide">
          <Reveal>
            <p className="eyebrow">Contact</p>
            <h1 className="heading-lg mt-3">Let&apos;s Build What&apos;s Next.</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Whether you have a cutting list ready or just need to understand
              what&apos;s possible, our team is here to help. Reach out by phone,
              WhatsApp or email — or use the enquiry form below.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Contact info grid */}
      <section className="border-b border-border bg-white py-16 sm:py-24">
        <div className="container-wide grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Location */}
          <Reveal>
            <div className="border border-border bg-secondary/20 p-8">
              <span className="flex h-11 w-11 items-center justify-center bg-teal text-white">
                <MapPin className="h-5 w-5" />
              </span>
              <h2 className="mt-5 text-lg font-semibold tracking-tight">Location</h2>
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
                Open in Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>

          {/* Contact */}
          <Reveal delay={0.1}>
            <div className="border border-border bg-secondary/20 p-8">
              <span className="flex h-11 w-11 items-center justify-center bg-teal text-white">
                <Phone className="h-5 w-5" />
              </span>
              <h2 className="mt-5 text-lg font-semibold tracking-tight">Contact</h2>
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
                {buildMailtoLink() && (
                  <a
                  href={buildMailtoLink()}
                  className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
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
            <div className="border border-border bg-secondary/20 p-8">
              <span className="flex h-11 w-11 items-center justify-center bg-teal text-white">
                <Clock className="h-5 w-5" />
              </span>
              <h2 className="mt-5 text-lg font-semibold tracking-tight">Working Hours</h2>
              <div className="mt-3 space-y-2 text-sm">
                {siteConfig.workingHours.map((wh) => (
                  <div key={wh.day} className="flex justify-between gap-4 text-muted-foreground">
                    <span>{wh.day}</span>
                    <span className="text-right">{wh.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Enquiry form */}
      <ContactFormClient />

      <CTASection />
    </>
  );
}
