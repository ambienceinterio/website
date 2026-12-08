'use client';

import { MessageCircle, ArrowRight } from 'lucide-react';
import { buildWhatsAppLink } from '@/config/site';
import { useEstimateModal } from '@/components/site/estimate-modal-provider';
import { Reveal } from '@/components/site/reveal';

interface CTASectionProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  whatsappLabel?: string;
}

export function CTASection({
  title = 'Ready to start production?',
  description = 'Share your project requirements and our team will respond with the information you need to move forward.',
  primaryLabel = 'Get a Free Estimate',
  primaryHref,
  whatsappLabel = 'WhatsApp Us',
}: CTASectionProps) {
  const { openModal } = useEstimateModal();

  return (
    <section className="border-b border-border/20 bg-charcoal py-20 text-charcoal-foreground sm:py-28">
      <div className="container-wide">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">
            Get Started
          </p>
          <h2 className="heading-lg mt-3 text-white uppercase tracking-tight">
            {title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">
            {description}
          </p>

          {/* Symmetrically aligned action buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {primaryHref ? (
              <a
                href={primaryHref}
                className="inline-flex h-12 w-full items-center justify-center gap-2 border border-teal bg-primary-dark px-7 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-all hover:bg-foreground sm:w-auto"
              >
                {primaryLabel}
                <ArrowRight className="h-4 w-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={openModal}
                className="inline-flex h-12 w-full items-center justify-center gap-2 border border-teal bg-primary-dark px-7 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-all hover:bg-foreground active:scale-[0.98] sm:w-auto"
              >
                {primaryLabel}
                <ArrowRight className="h-4 w-4" />
              </button>
            )}

            {buildWhatsAppLink() && (

              <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-full items-center justify-center gap-2 border border-white/30 bg-transparent px-7 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-all hover:border-white/60 hover:bg-white/10 active:scale-[0.98] sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 text-[#25D366]" />
              <span>{whatsappLabel}</span>
              <ArrowRight className="h-4 w-4 opacity-70" />
            </a>

            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
