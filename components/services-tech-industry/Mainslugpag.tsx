import { IndustryPageData } from '@/data/tech-serv-industry';
import { HeroSection } from './HeroSection';
import { CredibilityBar } from './CredibilityBar'; // <-- Added import
import { FeaturedAnswer } from './FeaturedAnswer';
import { WhySector } from './WhySector';
import { HowWeBuild } from './HowWeBuild';
import { WhatIncludes } from './WhatIncludes';
import { WhyChooseUs } from './WhyChooseUs';
import { ProcessTimeline } from './ProcessTimeline';
import { BusinessCase } from './BusinessCase';
import { FAQAccordion } from './FAQAccordion';
import { RiskReversal } from './RiskReversal';

interface Props {
  data: IndustryPageData;
}

export default function IndustryPageTemplate({ data }: Props) {
  // "Web Application Development for Fintech & Financial Services" ->
  // "Web Application Development for Fintech": keeps section headings unique
  // per page and under 70 characters.
  const [service, sector = ""] = data.title.split(" for ");
  const shortTitle = sector ? `${service} for ${sector.split(" & ")[0]}` : data.title;
  return (
    <div className="bg-white text-gray-900">
      {/* 1. Hero Section */}
      <HeroSection {...data.hero} />
      
      {/* 2. Animated Credibility Bar (Placed directly below Hero) */}
      <CredibilityBar text={data.hero.credibilityBar} />
      
      <section className="layout-container px-4 sm:px-6 md:px-18 py-6 sm:py-8 md:py-10 space-y-10 sm:space-y-16 md:space-y-20 lg:space-y-24">
        <FeaturedAnswer text={data.featuredAnswer} />
        <WhySector items={data.whySector} heading={`${shortTitle}: The Sector Reality`} />
        <HowWeBuild text={data.howWeBuild} heading={`How We Approach ${shortTitle}`} />
        
        <WhatIncludes items={data.whatIncludes} />
        <WhyChooseUs items={data.whyChooseUs} />
        
        <ProcessTimeline steps={data.process} />
        
        <BusinessCase text={data.businessCase} />
        <RiskReversal text={data.riskReversal} />
        
        <FAQAccordion items={data.faqs} />
      </section>
    </div>
  );
}