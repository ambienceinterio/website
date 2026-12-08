import { homeDescription, homeTitle, pageSeo } from '@/config/seo';
import { HeroSection } from '@/components/site/sections/hero';
import { IntroductionSection } from '@/components/site/sections/introduction';
import { CapabilitiesSection } from '@/components/site/sections/capabilities';
import { WhyChooseSection } from '@/components/site/sections/why-choose';
import { FeaturedProductsSection } from '@/components/site/sections/featured-products';
import { ServicesPreviewSection } from '@/components/site/sections/services-preview';
import { SiteVisitSection } from '@/components/site/sections/site-visit';
import { ProductionProcessSection } from '@/components/site/sections/production-process';
import { AboutPreviewSection } from '@/components/site/sections/about-preview';
import { CTASection } from '@/components/site/cta-section';

export const metadata = { ...pageSeo('/', homeTitle, homeDescription), title: { absolute: homeTitle } };

export default function Home() {
  return (
    <>
      <HeroSection />
      <div className="home-content">
        <IntroductionSection />
        <CapabilitiesSection />
        <WhyChooseSection />
        <FeaturedProductsSection />
        <ServicesPreviewSection />
        <SiteVisitSection />
        <ProductionProcessSection />
        <AboutPreviewSection />
        <CTASection
          title="Ready to start production?"
          description="Share your project requirements and our team will respond with the information you need to move forward."
        />
      </div>
    </>
  );
}
