import { JsonLd } from '@/components/site/structured-data';
import { businessId, absoluteUrl } from '@/config/seo';
import { siteConfig } from '@/config/site';
import { homeDescription, homeTitle, pageSeo } from '@/config/seo';
import { HeroSection } from '@/components/site/sections/hero';
import { CompletedWork } from '@/components/site/sections/completed-work';
import { IntroductionSection } from '@/components/site/sections/introduction';
import { FactoryNumbersSection } from '@/components/site/sections/factory-numbers';
import { CapabilitiesSection } from '@/components/site/sections/capabilities';
import { WhyChooseSection } from '@/components/site/sections/why-choose';
import { FeaturedProductsSection } from '@/components/site/sections/featured-products';
import { ServicesPreviewSection } from '@/components/site/sections/services-preview';
import { ProductionProcessSection } from '@/components/site/sections/production-process';
import { AboutPreviewSection } from '@/components/site/sections/about-preview';
import { ClientFeedbackSection } from '@/components/site/sections/client-feedback';
import { ClientLogosSection } from '@/components/site/sections/client-logos';
import { CTASection } from '@/components/site/cta-section';

export const metadata = { ...pageSeo('/', homeTitle, homeDescription), title: { absolute: homeTitle } };

export default function Home() {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'WebSite', url: absoluteUrl('/'), name: siteConfig.name, publisher: { '@id': businessId }, inLanguage: 'en-IN' }} />
      <HeroSection />
      <div className="home-content">
        <IntroductionSection />
        <FactoryNumbersSection />
        <CapabilitiesSection />
        <WhyChooseSection />
        <FeaturedProductsSection />
        <CompletedWork />
        <ServicesPreviewSection />
        <ProductionProcessSection />
        <AboutPreviewSection />
        <ClientFeedbackSection />
        <ClientLogosSection />
        <CTASection
          title="Ready to start production?"
          description="Share your project requirements and our team will respond with the information you need to move forward."
        />
      </div>
    </>
  );
}
