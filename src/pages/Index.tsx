import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Header } from "@/components/Header";
import { StatsBar } from "@/components/StatsBar";
import { StickyCtaBar } from "@/components/StickyCtaBar";
import { HeroSection } from "@/components/sections/HeroSection";
import { DirtyDataSection } from "@/components/sections/DirtyDataSection";
import { IntegrationsSection } from "@/components/sections/IntegrationsSection";
import { ControlTowerSection } from "@/components/sections/ControlTowerSection";
import { ManualTaskSection } from "@/components/sections/ManualTaskSection";
import { DashboardSection } from "@/components/sections/DashboardSection";
import { CalculatorSection } from "@/components/sections/CalculatorSection";
import { SocialProofSection } from "@/components/sections/SocialProofSection";
import { WhoIsProcolForSection } from "@/components/sections/WhoIsProcolForSection";
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";
import { WhitepaperSection } from "@/components/sections/WhitepaperSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { WhitepaperPill } from "@/components/WhitepaperPill";

const WHITEPAPER_PILL_STORAGE_KEY = "procol-whitepaper-pill-dismissed";

const Index = () => {
  const location = useLocation();
  const [showPill, setShowPill] = useState(false);

  useEffect(() => {
    const id = location.hash.slice(1);
    if (id) {
      const el = document.getElementById(id);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (typeof sessionStorage === "undefined") return;
    if (sessionStorage.getItem(WHITEPAPER_PILL_STORAGE_KEY)) return;

    const whitepaperEl = document.getElementById("whitepaper");
    if (!whitepaperEl) return;

    const checkScroll = () => {
      const rect = whitepaperEl.getBoundingClientRect();
      const pastSection = rect.bottom < 0;
      setShowPill((prev) => (prev ? true : pastSection));
    };

    checkScroll();
    window.addEventListener("scroll", checkScroll, { passive: true });
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  const dismissPill = () => {
    try {
      sessionStorage.setItem(WHITEPAPER_PILL_STORAGE_KEY, "1");
    } catch {
      // ignore
    }
    setShowPill(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <StickyCtaBar />
      <HeroSection />
      <StatsBar />
      <SocialProofSection />
      <DirtyDataSection />
      <DashboardSection />
      <CalculatorSection />
      <WhoIsProcolForSection />
      <CaseStudiesSection />
      <WhitepaperSection />
      <ControlTowerSection />
      <ManualTaskSection />
      <IntegrationsSection />
      <FaqSection />
      <FooterSection />
      {showPill && <WhitepaperPill onDismiss={dismissPill} />}
    </div>
  );
};

export default Index;
