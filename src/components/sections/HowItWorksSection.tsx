import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, FileText, ScanLine, Send } from "lucide-react";

const steps = [
  { titleKey: "howItWorks.step1.title", bodyKey: "howItWorks.step1.body", icon: FileText },
  { titleKey: "howItWorks.step2.title", bodyKey: "howItWorks.step2.body", icon: ScanLine },
  { titleKey: "howItWorks.step3.title", bodyKey: "howItWorks.step3.body", icon: CheckCircle2 },
  { titleKey: "howItWorks.step4.title", bodyKey: "howItWorks.step4.body", icon: Send },
] as const;

export const HowItWorksSection = () => {
  const { t } = useLanguage();

  return (
    <section id="how-it-works" className="section-full py-16 md:py-20 bg-muted/30">
      <div className="section-full-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            {t("howItWorks.headline")}
          </h2>
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-semibold text-primary">
            {t("howItWorks.time")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {steps.map(({ titleKey, bodyKey, icon: Icon }, index) => (
            <motion.div
              key={titleKey}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="relative rounded-xl border border-border bg-card p-6 text-center shadow-sm"
            >
              {index < steps.length - 1 && (
                <ArrowRight
                  className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary z-10"
                  aria-hidden
                />
              )}
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-display font-bold">
                {index + 1}
              </div>
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-semibold text-foreground mb-2">
                {t(titleKey)}
              </h3>
              <p className="text-sm text-muted-foreground">{t(bodyKey)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
