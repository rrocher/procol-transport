import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Briefcase, Building2, Truck } from "lucide-react";

const cards = [
  {
    titleKey: "whoFor.card1.title" as const,
    bullets: ["whoFor.card1.b1", "whoFor.card1.b2", "whoFor.card1.b3"] as const,
    icon: Truck,
  },
  {
    titleKey: "whoFor.card2.title" as const,
    bullets: ["whoFor.card2.b1", "whoFor.card2.b2", "whoFor.card2.b3"] as const,
    icon: Building2,
  },
  {
    titleKey: "whoFor.card3.title" as const,
    bullets: ["whoFor.card3.b1", "whoFor.card3.b2", "whoFor.card3.b3"] as const,
    icon: Briefcase,
  },
];

export const WhoIsProcolForSection = () => {
  const { t } = useLanguage();

  return (
    <section id="who-is-procol-for" className="section-full py-16 md:py-20 bg-background">
      <div className="section-full-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {t("whoFor.headline")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("whoFor.subtext")}
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={{
            visible: { transition: { staggerChildren: 0.1 } },
            hidden: {},
          }}
        >
          {cards.map(({ titleKey, bullets, icon: Icon }) => (
            <motion.div
              key={titleKey}
              variants={{
                visible: { opacity: 1, y: 0 },
                hidden: { opacity: 0, y: 16 },
              }}
              transition={{ duration: 0.4 }}
              className="rounded-xl border border-border bg-card p-6 shadow-sm"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 text-primary">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-4">
                {t(titleKey)}
              </h3>
              <ul className="space-y-3 text-sm text-muted-foreground leading-relaxed">
                {bullets.map((key) => (
                  <li key={key} className="flex gap-2">
                    <span className="text-primary font-bold shrink-0">•</span>
                    <span>{t(key)}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
