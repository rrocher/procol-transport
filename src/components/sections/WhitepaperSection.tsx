import { WhitepaperSignupForm } from "@/components/WhitepaperSignupForm";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { openDemoCta } from "@/lib/demoCta";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

const checkKeys = [
  "demoOffer.check1",
  "demoOffer.check2",
  "demoOffer.check3",
  "demoOffer.check4",
] as const;

export const WhitepaperSection = () => {
  const { t } = useLanguage();

  return (
    <section id="whitepaper" className="section-full scroll-mt-16 py-16 md:py-20 bg-muted/30">
      <div className="section-full-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
        >
          <div>
            <h2 className="section-title mb-4">{t("demoOffer.headline")}</h2>
            <p className="section-lead mt-0 mb-8">{t("demoOffer.body")}</p>
            <ul className="grid gap-3 sm:grid-cols-2 mb-8">
              {checkKeys.map((key) => (
                <li key={key} className="flex items-start gap-3 text-foreground">
                  <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden />
                  <span>{t(key)}</span>
                </li>
              ))}
            </ul>
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
              onClick={() => openDemoCta({ location: "offer" })}
            >
              {t("demoOffer.cta")}
              <ArrowRight className="ml-2 h-5 w-5" aria-hidden />
            </Button>
            <p className="mt-3 text-sm text-muted-foreground">{t("hero.cta.note")}</p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="bg-card border border-border rounded-xl p-6 md:p-8 shadow-sm"
          >
            <p className="mb-1 font-display text-lg font-semibold text-foreground">
              {t("demoOffer.secondaryTitle")}
            </p>
            <p className="mb-5 text-sm text-muted-foreground">{t("demoOffer.secondaryBody")}</p>
            <WhitepaperSignupForm variant="inline" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
