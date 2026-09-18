import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { ArrowRight, FileCheck, Users, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";

const benefits = [
  { key: "manual.benefit1", icon: FileCheck },
  { key: "manual.benefit2", icon: Users },
  { key: "manual.benefit3", icon: Zap },
] as const;

export const ManualTaskSection = () => {
  const { t } = useLanguage();

  const scrollToWhitepaper = () => {
    document.getElementById("whitepaper")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="manual-tasks" className="section-full py-16 md:py-20 bg-background">
      <div className="section-full-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            {t("manual.headline")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            {t("manual.subtext")}
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={{
            visible: { transition: { staggerChildren: 0.1 } },
            hidden: {},
          }}
        >
          {benefits.map(({ key, icon: Icon }) => (
            <motion.div
              key={key}
              variants={{
                visible: { opacity: 1, y: 0 },
                hidden: { opacity: 0, y: 16 },
              }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 text-primary">
                <Icon className="w-6 h-6" />
              </div>
              <p className="text-muted-foreground leading-relaxed text-pretty">{t(key)}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex flex-col items-center max-w-xl mx-auto text-center"
        >
          <p className="text-sm text-muted-foreground mb-4 text-pretty">{t("manual.ctaLead")}</p>
          <Button
            type="button"
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold glow-on-hover"
            onClick={scrollToWhitepaper}
          >
            {t("manual.cta")}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
