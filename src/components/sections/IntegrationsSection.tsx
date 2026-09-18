import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { ArrowRight, Cpu, Database, Truck } from "lucide-react";

import { Button } from "@/components/ui/button";

const logos = [
  { name: "QuickBooks", subtitle: "" },
  { name: "Sage", subtitle: "" },
  { name: "Acomba", subtitle: "" },
  { name: "Faxinating", subtitle: "" },
  { name: "EDI Gateway", subtitle: "Montréal" },
];

export const IntegrationsSection = () => {
  const { t } = useLanguage();

  const scrollToWhitepaper = () => {
    document.getElementById("whitepaper")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="integrations" className="section-full py-16 md:py-20 bg-background">
      <div className="section-full-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {t("integrations.headline")}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 mb-16"
        >
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 rounded-lg bg-muted flex items-center justify-center">
              <Truck className="w-10 h-10 text-muted-foreground" />
            </div>
            <span className="mt-2 text-sm font-medium text-foreground">
              {t("integrations.driver")}
            </span>
          </div>

          <ArrowRight className="w-8 h-8 text-primary hidden md:block" />
          <div className="w-8 h-8 flex items-center justify-center md:hidden">
            <ArrowRight className="w-6 h-6 text-primary rotate-90" />
          </div>

          <div className="flex flex-col items-center">
            <div className="w-24 h-24 rounded-lg bg-primary flex items-center justify-center shadow-glow">
              <Cpu className="w-12 h-12 text-primary-foreground" />
            </div>
            <span className="mt-2 text-sm font-bold text-primary">{t("integrations.logic")}</span>
          </div>

          <ArrowRight className="w-8 h-8 text-primary hidden md:block" />
          <div className="w-8 h-8 flex items-center justify-center md:hidden">
            <ArrowRight className="w-6 h-6 text-primary rotate-90" />
          </div>

          <div className="flex flex-col items-center">
            <div className="w-20 h-20 rounded-lg bg-muted flex items-center justify-center">
              <Database className="w-10 h-10 text-muted-foreground" />
            </div>
            <span className="mt-2 text-sm font-medium text-foreground">{t("integrations.erp")}</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-8 md:gap-12 mb-8"
        >
          {logos.map((logo) => (
            <div
              key={logo.name}
              className="flex flex-col items-center opacity-60 hover:opacity-100 transition-opacity"
            >
              <div className="h-12 flex items-center justify-center">
                <span className="text-xl md:text-2xl font-display font-bold text-foreground/70">
                  {logo.name}
                </span>
              </div>
              {logo.subtitle && (
                <span className="text-xs text-muted-foreground">{logo.subtitle}</span>
              )}
            </div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center text-muted-foreground max-w-2xl mx-auto mb-8"
        >
          {t("integrations.tagline")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <Button
            type="button"
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold glow-on-hover"
            onClick={scrollToWhitepaper}
          >
            {t("integrations.cta")}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
