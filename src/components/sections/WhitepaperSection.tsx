import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { BookOpen, Check } from "lucide-react";

import { WhitepaperSignupForm } from "@/components/WhitepaperSignupForm";

export const WhitepaperSection = () => {
  const { t } = useLanguage();

  const bullets = [
    t("whitepaper.bullet1"),
    t("whitepaper.bullet2"),
    t("whitepaper.bullet3"),
  ];

  return (
    <section id="whitepaper" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
        >
          {/* Left: value prop + bullets */}
          <div>
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary mb-6">
              <BookOpen className="w-7 h-7" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {t("whitepaper.headline")}
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              {t("whitepaper.subtext")}
            </p>
            <ul className="space-y-3 mb-8">
              {bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 text-foreground"
                >
                  <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="bg-card border border-border rounded-xl p-6 md:p-8 shadow-sm"
          >
            <WhitepaperSignupForm variant="inline" />
            <p className="mt-4 text-sm text-muted-foreground">
              {t("whitepaper.trust")}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
