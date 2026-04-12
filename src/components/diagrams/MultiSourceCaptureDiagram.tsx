import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import {
  ArrowDown,
  Cable,
  Globe2,
  Mail,
  ScanLine,
  Smartphone,
  Truck,
} from "lucide-react";

const SOURCE_KEYS = [
  { key: "multiSource.email", icon: Mail },
  { key: "multiSource.tms", icon: Truck },
  { key: "multiSource.portal", icon: Globe2 },
  { key: "multiSource.edi", icon: Cable },
  { key: "multiSource.mobile", icon: Smartphone },
  { key: "multiSource.scan", icon: ScanLine },
] as const;

export const MultiSourceCaptureDiagram = () => {
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      viewport={{ once: true, margin: "-60px" }}
      className="mb-12 max-w-4xl mx-auto"
      role="img"
      aria-label={`${t("multiSource.title")}. ${t("multiSource.subtitle")}`}
    >
      <div className="rounded-2xl border border-primary/25 bg-gradient-to-b from-primary/[0.06] to-muted/30 px-4 py-8 md:px-8 md:py-10 shadow-sm">
        <div className="text-center mb-6 md:mb-8">
          <h3 className="font-display text-lg md:text-xl font-bold text-foreground">
            {t("multiSource.title")}
          </h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-lg mx-auto text-pretty">
            {t("multiSource.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 mb-6 md:mb-8">
          {SOURCE_KEYS.map(({ key, icon: Icon }, index) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="flex flex-col items-center rounded-xl border border-border/80 bg-card/90 px-2 py-3 md:py-4 text-center shadow-sm"
            >
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-5 w-5" strokeWidth={2} aria-hidden />
              </div>
              <span className="text-xs font-semibold text-foreground leading-tight">
                {t(key)}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col items-center">
          <div
            className="h-10 w-px bg-gradient-to-b from-primary/50 to-primary/20"
            aria-hidden
          />
          <ArrowDown className="h-5 w-5 text-primary shrink-0 -mt-0.5" aria-hidden />

          <div className="mt-4 rounded-xl bg-primary px-8 py-4 text-center text-primary-foreground shadow-glow md:px-10 md:py-5">
            <p className="font-display text-xl font-bold tracking-tight md:text-2xl">
              {t("multiSource.hub")}
            </p>
            <p className="mt-1 text-xs font-medium text-primary-foreground/90 md:text-sm">
              {t("multiSource.hubTagline")}
            </p>
          </div>

          <ArrowDown className="mt-3 h-5 w-5 text-primary" aria-hidden />
          <div className="mt-3 rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground shadow-sm">
            {t("multiSource.output")}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
