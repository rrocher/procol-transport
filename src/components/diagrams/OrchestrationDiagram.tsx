import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { CircleCheck, Database, FileText, Mail, Smartphone } from "lucide-react";

const SOURCES = [
  { key: "orchestration.email", icon: Mail },
  { key: "orchestration.pdf", icon: FileText },
  { key: "orchestration.erp", icon: Database },
  { key: "orchestration.mobile", icon: Smartphone },
] as const;

const OUTCOMES = [
  { titleKey: "orchestration.orders", statusKey: "orchestration.ordersStatus" },
  { titleKey: "orchestration.deliveries", statusKey: "orchestration.deliveriesStatus" },
  { titleKey: "orchestration.invoices", statusKey: "orchestration.invoicesStatus" },
] as const;

const sourceCenterX = (index: number, count: number) => ((index + 0.5) / count) * 100;

const Connector = ({ count }: { count: number }) => (
  <svg
    viewBox="0 0 100 40"
    preserveAspectRatio="none"
    className="hidden h-10 w-full text-primary/50 sm:block"
    aria-hidden
  >
    {Array.from({ length: count }, (_, index) => {
      const x = sourceCenterX(index, count);
      return (
        <path
          key={index}
          d={`M ${x} 0 C ${x} 24, 50 16, 50 40`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      );
    })}
  </svg>
);

const Stem = () => <div className="mx-auto h-6 w-px bg-primary/40" aria-hidden />;

export const OrchestrationDiagram = () => {
  const { t } = useLanguage();

  return (
    <motion.div
      initial={false}
      className="rounded-2xl border border-primary/25 bg-gradient-to-b from-primary/[0.06] to-muted/30 px-4 py-5 shadow-sm md:px-6"
      role="img"
      aria-label={t("orchestration.title")}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-foreground">{t("orchestration.title")}</p>
        <p className="inline-flex items-center gap-1.5 text-xs font-medium text-primary">
          <CircleCheck className="h-3.5 w-3.5" aria-hidden />
          {t("orchestration.active")}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {SOURCES.map(({ key, icon: Icon }) => (
          <div
            key={key}
            className="flex flex-col items-center rounded-xl border border-primary/20 bg-card px-2 py-3 text-center shadow-sm"
          >
            <Icon className="mb-1.5 h-6 w-6 text-primary" strokeWidth={1.75} aria-hidden />
            <span className="text-sm font-medium text-foreground">{t(key)}</span>
          </div>
        ))}
      </div>

      <Connector count={SOURCES.length} />
      <div className="sm:hidden">
        <Stem />
      </div>

      <div className="mx-auto max-w-xs rounded-xl bg-primary px-5 py-3 text-center text-primary-foreground shadow-glow">
        <p className="font-display text-xl font-bold md:text-2xl">{t("orchestration.hub")}</p>
        <p className="mt-0.5 text-xs font-medium text-primary-foreground/90 md:text-sm">
          {t("orchestration.hubTagline")}
        </p>
      </div>

      <Stem />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {OUTCOMES.map(({ titleKey, statusKey }) => (
          <div
            key={titleKey}
            className="rounded-xl border border-primary/20 bg-card px-3 py-2.5 text-center shadow-sm"
          >
            <p className="font-display text-base font-semibold text-foreground">{t(titleKey)}</p>
            <p className="text-sm font-medium text-primary">✓ {t(statusKey)}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
