import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Header } from "@/components/Header";
import { StatsBar } from "@/components/StatsBar";
import { HeroSection } from "@/components/sections/HeroSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { PaperExceptionSection } from "@/components/sections/PaperExceptionSection";
import { IntegrationsSection } from "@/components/sections/IntegrationsSection";
import { CalculatorSection } from "@/components/sections/CalculatorSection";
import { WhoIsProcolForSection } from "@/components/sections/WhoIsProcolForSection";
import { WhyQuebecSection } from "@/components/sections/WhyQuebecSection";
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";
import { WhitepaperSection } from "@/components/sections/WhitepaperSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FooterSection } from "@/components/sections/FooterSection";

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
      <HowItWorksSection />
      <PaperExceptionSection />
      <StatsBar />
      <WhoIsProcolForSection />
      <WhyQuebecSection />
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
