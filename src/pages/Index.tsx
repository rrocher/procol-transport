import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Header } from "@/components/Header";
import { CalculatorSection } from "@/components/sections/CalculatorSection";
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { IntegrationsSection } from "@/components/sections/IntegrationsSection";
import { ProcolFlowSection } from "@/components/sections/ProcolFlowSection";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { ValuePillarsSection } from "@/components/sections/ValuePillarsSection";
import { WhitepaperSection } from "@/components/sections/WhitepaperSection";

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    const id = location.hash.slice(1);
    if (id) {
      const el = document.getElementById(id);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  }, [location.pathname, location.hash]);

  return (
    <div className="page-full min-h-screen w-full bg-background">
      <Header />
      <HeroSection />
      <ValuePillarsSection />
      <ProcolFlowSection />
      <SolutionsSection />
      <HowItWorksSection />
      <IntegrationsSection />
      <CalculatorSection />
      <CaseStudiesSection />
      <WhitepaperSection />
      <FaqSection />
      <FooterSection />
    </div>
  );
};

export default Index;
