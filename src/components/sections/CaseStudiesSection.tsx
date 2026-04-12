import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";

const studies = [1, 2, 3] as const;

export const CaseStudiesSection = () => {
  const { t } = useLanguage();

  const scrollToWhitepaper = () => {
    document.getElementById("whitepaper")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="case-studies" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {t("cases.headline")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("cases.subtext")}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {studies.map((n, index) => (
            <motion.article
              key={n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="rounded-xl border border-border bg-card p-6 flex flex-col shadow-sm"
            >
              <div className="space-y-4 flex-1 text-sm">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-1">
                    {t("cases.labelSituation")}
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    {t(`cases.study${n}.situation`)}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-1">
                    {t("cases.labelComplication")}
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    {t(`cases.study${n}.complication`)}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-1">
                    {t("cases.labelResolution")}
                  </p>
                  <p className="text-foreground leading-relaxed font-medium">
                    {t(`cases.study${n}.resolution`)}
                  </p>
                </div>
              </div>
              <Button
                type="button"
                variant="outline"
                className="mt-6 w-full border-primary/30 hover:bg-primary/5"
                onClick={scrollToWhitepaper}
              >
                <BookOpen className="mr-2 h-4 w-4" />
                {t("cases.cta")}
              </Button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
