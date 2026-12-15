import { pageSeo } from '@/config/seo';
import type { Metadata } from 'next';
import { Reveal } from '@/components/site/reveal';
import { JsonLd } from '@/components/site/structured-data';
import { faqs } from '@/data/faqs';
import { CTASection } from '@/components/site/cta-section';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '@/config/site';

export const metadata: Metadata = pageSeo('/faq', 'Home Interiors and CNC Cutting FAQ in Trivandrum', 'Answers to common questions about Ambience Interior Factory, our services, CNC cutting, laser cutting, edge banding, mica pressing and more.');

export default function FAQPage() {
  return (
    <>
      {/* Header */}
      <section className="site-page-intro">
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
      <section className="bg-brand-wash py-16 sm:py-24">
        <div className="container-wide max-w-3xl">
          <Reveal>
            <h2 className="sr-only">Questions about manufacturing and ordering</h2>
            <div className="space-y-3">
              {faqs.map((faq) => (
                <details key={faq.id} className="site-card"
                >
                  <summary className="cursor-pointer rounded-2xl px-5 py-4 text-left text-base font-medium hover:bg-brand-wash hover:no-underline sm:px-6">
                    {faq.question}
                  </summary>
                  <p className="px-5 pb-5 text-sm leading-relaxed sm:px-6 text-muted-foreground sm:text-base">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
            <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) }} />
          </Reveal>

          {/* WhatsApp prompt */}
          <Reveal delay={0.2}>
            <div className="site-card mt-10 p-6 text-center sm:p-8">
              <p className="text-base font-medium">Still have questions?</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Use the estimate form below to prepare your questions.
              </p>
              {buildWhatsAppLink() && (
                <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="site-action mt-4"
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
