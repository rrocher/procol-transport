import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const studies = [1, 2, 3] as const;

export const CaseStudiesSection = () => {
  const { t } = useLanguage();

  const scrollToWhitepaper = () => {
    document.getElementById("whitepaper")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="case-studies" className="section-full py-16 md:py-20 bg-muted/30">
      <div className="section-full-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="section-heading"
        >
          <h2 className="section-title">
            {t("cases.headline")}
          </h2>
          <p className="section-lead">
            {t("cases.subtext")}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {studies.map((n, index) => (
            <motion.article
              key={n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="rounded-xl border border-border bg-card p-6 flex flex-col shadow-sm"
            >
              <p className="mb-4 self-start rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {t(`cases.study${n}.solution`)}
              </p>
              <div className="space-y-4 flex-1 text-base text-muted-foreground leading-relaxed">
                <p>{t(`cases.study${n}.situation`)}</p>
                <p>{t(`cases.study${n}.complication`)}</p>
                <p className="text-foreground font-medium">
                  {t(`cases.study${n}.resolution`)}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          viewport={{ once: true }}
          className="mt-10 flex justify-center"
        >
          <Button
            type="button"
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            onClick={scrollToWhitepaper}
          >
            {t("cases.cta")}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
