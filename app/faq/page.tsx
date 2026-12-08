import { pageSeo } from '@/config/seo';
import type { Metadata } from 'next';
import { Reveal } from '@/components/site/reveal';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { faqs } from '@/data/faqs';
import { CTASection } from '@/components/site/cta-section';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '@/config/site';

export const metadata: Metadata = pageSeo('/faq', 'Manufacturing, Materials and Ordering FAQ', 'Answers to common questions about Ambience Interior Factory, our services, CNC cutting, laser cutting, edge banding, mica pressing and more.');

export default function FAQPage() {
  return (
    <>
      {/* Header */}
      <section className="border-b border-border bg-white py-16 sm:py-24">
        <div className="container-wide">
          <Reveal>
            <p className="eyebrow">FAQ</p>
            <h1 className="heading-lg mt-3">Frequently Asked Questions</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Answers to common questions about Ambience Interior Factory and
              our manufacturing services. Can&apos;t find what you&apos;re
              looking for? Reach out directly.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FAQ accordion */}
      <section className="bg-secondary/20 py-16 sm:py-24">
        <div className="container-wide max-w-3xl">
          <Reveal>
            <h2 className="sr-only">Questions about manufacturing and ordering</h2>
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  value={`item-${faq.id}`}
                  className="border border-border bg-white"
                >
                  <AccordionTrigger className="px-6 py-5 text-left text-base font-medium hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>

          {/* WhatsApp prompt */}
          <Reveal delay={0.2}>
            <div className="mt-10 border border-border bg-white p-6 text-center sm:p-8">
              <p className="text-base font-medium">Still have questions?</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Use the estimate form below to prepare your questions.
              </p>
              {buildWhatsAppLink() && (
                <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 bg-[#25D366] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1da851]"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
