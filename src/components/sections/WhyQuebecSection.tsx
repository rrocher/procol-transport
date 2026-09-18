import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Building2, Link2, MapPin, MessageSquare } from "lucide-react";

const points = [
  { titleKey: "whyQuebec.p1.title", bodyKey: "whyQuebec.p1.body", icon: MapPin },
  { titleKey: "whyQuebec.p2.title", bodyKey: "whyQuebec.p2.body", icon: MessageSquare },
  { titleKey: "whyQuebec.p3.title", bodyKey: "whyQuebec.p3.body", icon: Link2 },
  { titleKey: "whyQuebec.p4.title", bodyKey: "whyQuebec.p4.body", icon: Building2 },
] as const;

export const WhyQuebecSection = () => {
  const { t } = useLanguage();

  return (
    <section id="why-quebec" className="section-full py-16 md:py-20 bg-muted/30">
      <div className="section-full-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            {t("whyQuebec.headline")}
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {points.map(({ titleKey, bodyKey, icon: Icon }, index) => (
            <motion.div
              key={titleKey}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="rounded-xl border border-border bg-card p-6 shadow-sm"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                {t(titleKey)}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{t(bodyKey)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
