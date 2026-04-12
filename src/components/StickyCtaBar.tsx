import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { CALENDLY_URL } from "@/lib/constants";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

const HERO_HIDE_THRESHOLD_VH = 60;
const CALCULATOR_VISIBLE_THRESHOLD = 0.2;

export const StickyCtaBar = () => {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  const openCalendly = () => window.open(CALENDLY_URL, "_blank");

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

  if (!visible) return null;

  return (
    <div className="fixed top-14 left-0 right-0 z-40 bg-background/95 backdrop-blur border-b border-border/50 shadow-sm animate-in slide-in-from-top duration-200 md:top-16">
      <div className="container mx-auto px-4 h-14 flex items-center justify-between gap-4">
        <p className="text-sm font-medium text-foreground truncate">
          {t("sticky.copy")}
        </p>
        <Button
          size="sm"
          className="shrink-0 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
          onClick={openCalendly}
        >
          {t("cta.audit")}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};
