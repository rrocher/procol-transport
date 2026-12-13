import { DeliveryFlowExample } from "@/components/diagrams/DeliveryFlowExample";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const steps = [
  { titleKey: "howItWorks.step1.title", bodyKey: "howItWorks.step1.body" },
  { titleKey: "howItWorks.step2.title", bodyKey: "howItWorks.step2.body" },
  { titleKey: "howItWorks.step3.title", bodyKey: "howItWorks.step3.body" },
  { titleKey: "howItWorks.step4.title", bodyKey: "howItWorks.step4.body" },
] as const;

export const HowItWorksSection = () => {
  const { t } = useLanguage();

  return (
    <section id="how-it-works" className="section-full py-14 md:py-16 bg-muted/30">
      <div className="section-full-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="section-heading"
        >
          <h2 className="section-title">
            {t("howItWorks.headline")}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">{t("howItWorks.time")}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {steps.map(({ titleKey, bodyKey }, index) => (
            <motion.div
              key={titleKey}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="relative rounded-xl border border-border bg-card p-6 text-left shadow-sm"
            >
              {index < steps.length - 1 && (
                <ArrowRight
                  className="hidden xl:block absolute -right-4 top-8 h-5 w-5 text-primary z-10"
                  aria-hidden
                />
              )}
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm text-primary-foreground font-display font-bold">
                {index + 1}
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                {t(titleKey)}
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed">{t(bodyKey)}</p>
            </motion.div>
          ))}
        </div>

        <DeliveryFlowExample />
      </div>
    </section>
  );
};
