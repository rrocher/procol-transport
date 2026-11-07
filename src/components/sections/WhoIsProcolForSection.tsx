import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  getCarriersPath,
  getFoodDistributorsPath,
  getProducersPath,
} from "@/lib/constants";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Truck, Wheat } from "lucide-react";

const cards = [
  {
    titleKey: "whoFor.card1.title",
    bullets: ["whoFor.card1.b1", "whoFor.card1.b2", "whoFor.card1.b3"],
    ctaKey: "whoFor.card1.cta",
    path: getFoodDistributorsPath,
    icon: Building2,
  },
  {
    titleKey: "whoFor.card2.title",
    bullets: ["whoFor.card2.b1", "whoFor.card2.b2", "whoFor.card2.b3"],
    ctaKey: "whoFor.card2.cta",
    path: getProducersPath,
    icon: Wheat,
  },
  {
    titleKey: "whoFor.card3.title",
    bullets: ["whoFor.card3.b1", "whoFor.card3.b2", "whoFor.card3.b3"],
    ctaKey: "whoFor.card3.cta",
    path: getCarriersPath,
    icon: Truck,
  },
] as const;

export const WhoIsProcolForSection = () => {
  const { t, language } = useLanguage();

  return (
    <section id="who-is-procol-for" className="section-full py-16 md:py-20 bg-background">
      <div className="section-full-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="section-heading"
        >
          <h2 className="section-title">{t("whoFor.headline")}</h2>
          <p className="section-lead">{t("whoFor.subtext")}</p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={{
            visible: { transition: { staggerChildren: 0.1 } },
            hidden: {},
          }}
        >
          {cards.map(({ titleKey, bullets, ctaKey, path, icon: Icon }) => (
            <motion.article
              key={titleKey}
              variants={{
                visible: { opacity: 1, y: 0 },
                hidden: { opacity: 0, y: 16 },
              }}
              transition={{ duration: 0.4 }}
              className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-sm"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 text-primary">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-4">
                {t(titleKey)}
              </h3>
              <ul className="space-y-3 text-base text-muted-foreground leading-relaxed mb-6">
                {bullets.map((key) => (
                  <li key={key} className="flex gap-2">
                    <span className="text-primary font-bold shrink-0">•</span>
                    <span>{t(key)}</span>
                  </li>
                ))}
              </ul>
              <Button className="mt-auto w-full" asChild>
                <Link to={path(language)}>
                  {t(ctaKey)}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
