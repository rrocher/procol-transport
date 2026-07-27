import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  CALCULATOR_INTERACTED_EVENT,
  hasCalculatorInteracted,
} from "@/lib/calculatorEngagement";
import { openDemoCta } from "@/lib/demoCta";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

const HERO_HIDE_THRESHOLD_VH = 60;
const CALCULATOR_VISIBLE_THRESHOLD = 0.2;

export const StickyCtaBar = () => {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(hasCalculatorInteracted());

  const scrollToCalculator = () => {
    document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const calculatorEl = document.getElementById("calculator");
    if (!calculatorEl) return;

    const checkVisibility = () => {
      const scrollY = window.scrollY;
      const windowH = window.innerHeight;
      const pastHero = scrollY > (windowH * HERO_HIDE_THRESHOLD_VH) / 100;

      const rect = calculatorEl.getBoundingClientRect();
      const calculatorTop = rect.top;
      const calculatorVisible = calculatorTop < windowH * (1 - CALCULATOR_VISIBLE_THRESHOLD);

      setVisible(pastHero && !calculatorVisible);
    };

    checkVisibility();
    window.addEventListener("scroll", checkVisibility, { passive: true });
    return () => window.removeEventListener("scroll", checkVisibility);
  }, []);

  useEffect(() => {
    const onInteracted = () => {
      setHasInteracted(true);
    };

    window.addEventListener(CALCULATOR_INTERACTED_EVENT, onInteracted);
    return () => window.removeEventListener(CALCULATOR_INTERACTED_EVENT, onInteracted);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-border/50 bg-background/95 backdrop-blur shadow-sm animate-in slide-in-from-bottom duration-200 md:top-16 md:bottom-auto md:border-t-0 md:border-b">
      <div className="container mx-auto px-4 py-3 md:h-14 md:py-0 flex items-center justify-between gap-4">
        <p className="hidden md:block text-sm font-medium text-foreground truncate">
          {hasInteracted ? t("sticky.copyDemo") : t("sticky.copy")}
        </p>
        <Button
          size="sm"
          className="w-full md:w-auto shrink-0 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
          onClick={() =>
            hasInteracted
              ? openDemoCta({ location: "sticky" })
              : scrollToCalculator()
          }
        >
          {hasInteracted ? t("sticky.cta.demo") : t("sticky.cta.primary")}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};
