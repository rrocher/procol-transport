import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";

const pillars = [
  { titleKey: "pillars.p1.title", bodyKey: "pillars.p1.body" },
  { titleKey: "pillars.p2.title", bodyKey: "pillars.p2.body" },
  { titleKey: "pillars.p3.title", bodyKey: "pillars.p3.body" },
  { titleKey: "pillars.p4.title", bodyKey: "pillars.p4.body" },
] as const;

export const StatsBar = () => {
  const { t } = useLanguage();

  return (
    <section id="pillars" className="section-full py-16 md:py-20 bg-card border-y border-border/50">
      <div className="section-full-inner">
        <div className="section-heading">
          <h2 className="section-title">{t("pillars.headline")}</h2>
          <p className="section-lead">{t("pillars.contrast")}</p>
        </div>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ titleKey, bodyKey }, index) => (
            <motion.article
              key={titleKey}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="rounded-xl border border-border bg-background px-4 py-3 text-left"
            >
              <h3 className="font-display text-lg font-semibold text-foreground">
                {t(titleKey)}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground leading-snug">{t(bodyKey)}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
