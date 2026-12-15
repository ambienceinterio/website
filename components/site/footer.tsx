import Link from 'next/link';
import { Instagram, Facebook, MessageCircle, MapPin, Phone, Mail } from 'lucide-react';
import { AmbienceLogo } from '@/components/site/ambience-logo';
import { siteConfig, buildWhatsAppLink, buildMailtoLink, telephoneHref } from '@/config/site';
import { products } from '@/data/products';
import { services } from '@/data/services';

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/30">
      {/* Main footer */}
      <div className="container-wide py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Col 1 — Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-2.5">
              <AmbienceLogo className="h-14 w-14" />
              <span className="flex flex-col leading-none">
                <span className="text-sm font-semibold tracking-tight">Ambience</span>
                <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-muted-foreground">
                  Interior Factory
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {siteConfig.tagline} We are the production partner behind better interiors —
              providing advanced manufacturing, CNC processing and production support for
              designers, architects, contractors and project teams in Thiruvananthapuram, Kerala.
            </p>
            <div className="mt-6 space-y-2 text-sm text-muted-foreground">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                {siteConfig.location.full}
              </p>
              {telephoneHref && (<a href={telephoneHref} className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                {siteConfig.contact.phone}
              </a>)}
              {buildMailtoLink() && (
                <a
                href={buildMailtoLink()}
                className="flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <Mail className="h-4 w-4 shrink-0" />
                {siteConfig.contact.email}
              </a>
              )}
            </div>
          </div>

          {/* Col 2 — Company */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-foreground">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/" className="text-muted-foreground transition-colors hover:text-foreground">Home</Link></li>
              <li><Link href="/about" className="text-muted-foreground transition-colors hover:text-foreground">About</Link></li>
              <li><Link href="/contact" className="text-muted-foreground transition-colors hover:text-foreground">Contact</Link></li>
              <li><Link href="/blog" className="text-muted-foreground transition-colors hover:text-foreground">Blog</Link></li>
              <li><Link href="/faq" className="text-muted-foreground transition-colors hover:text-foreground">FAQs</Link></li>
              <li><Link className="text-muted-foreground hover:text-foreground" href="/refer-a-friend">Refer a friend</Link></li>
            </ul>
          </div>

          {/* Col 3 — Capabilities */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-foreground">
              Capabilities
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/home-interiors" className="text-muted-foreground hover:text-foreground">Home Interiors</Link></li>
              <li><Link href="/products" className="text-muted-foreground transition-colors hover:text-foreground">Products</Link></li>
              <li><Link className="text-muted-foreground hover:text-foreground" href="/#completed-work">Completed work</Link></li>
              <li><Link href="/services" className="text-muted-foreground transition-colors hover:text-foreground">Services</Link></li>
              <li><Link href="/products/cnc-cuttings" className="text-muted-foreground transition-colors hover:text-foreground">CNC Cutting</Link></li>
              <li><Link href="/services/metal-fiber-laser-cutting" className="text-muted-foreground transition-colors hover:text-foreground">Laser Cutting</Link></li>
              <li><Link href="/services/edge-banding" className="text-muted-foreground transition-colors hover:text-foreground">Edge Banding</Link></li>
              <li><Link href="/services/mica-lamination-pressing" className="text-muted-foreground transition-colors hover:text-foreground">Mica Pressing</Link></li>
            </ul>
          </div>

          {/* Col 4 — Connect */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-foreground">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                {siteConfig.social.instagram && (
                  <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Instagram className="h-4 w-4" /> Instagram
                </a>
                )}
              </li>
              <li>
                {siteConfig.social.facebook && (
                  <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Facebook className="h-4 w-4" /> Facebook
                </a>
                )}
              </li>
              <li>
                {buildWhatsAppLink() && (
                  <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
                )}
              </li>
            </ul>

            <div className="mt-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-foreground">
                Working Hours
              </h3>
              <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                {siteConfig.workingHours.map((wh) => (
                  <li key={wh.day} className="flex justify-between gap-4">
                    <span>{wh.day}</span>
                    <span className="text-right">{wh.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="container-wide flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted-foreground sm:flex-row">
          <p>© 2026 {siteConfig.name}. All rights reserved.</p>
          <p>{siteConfig.credits}</p>
        </div>
      </div>
    </footer>
  );
}
