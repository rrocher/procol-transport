import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  getDeliveriesPath,
  getOrdersPath,
  getSuppliersPath,
} from "@/lib/constants";
import { openDemoCta } from "@/lib/demoCta";
import { motion } from "framer-motion";
import { ArrowRight, Check, ClipboardList, Receipt, Truck, type LucideIcon } from "lucide-react";

type Solution = {
  id: string;
  icon: LucideIcon;
  prefix: "solutions.orders" | "solutions.deliveries" | "solutions.suppliers";
  pathKey: "orders" | "deliveries" | "suppliers";
  image?: string;
};

const POINT_INDEXES = [1, 2, 3] as const;

const solutions: Solution[] = [
  { id: "solution-orders", icon: ClipboardList, prefix: "solutions.orders", pathKey: "orders" },
  { id: "solution-deliveries", icon: Truck, prefix: "solutions.deliveries", pathKey: "deliveries" },
  { id: "solution-suppliers", icon: Receipt, prefix: "solutions.suppliers", pathKey: "suppliers" },
];

const pathFor = (pathKey: Solution["pathKey"], language: string) => {
  if (pathKey === "orders") return getOrdersPath(language);
  if (pathKey === "deliveries") return getDeliveriesPath(language);
  return getSuppliersPath(language);
};

const SolutionCard = ({ solution, index }: { solution: Solution; index: number }) => {
  const { t, language } = useLanguage();
  const { id, icon: Icon, prefix, pathKey, image } = solution;
  const pagePath = pathFor(pathKey, language);

  return (
    <motion.article
      id={id}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      viewport={{ once: true }}
      className="flex scroll-mt-24 flex-col rounded-2xl border border-border bg-card p-6 shadow-sm"
    >
      {image ? (
        <img src={image} alt="" className="mb-5 aspect-video w-full rounded-xl object-cover" />
      ) : (
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon className="h-6 w-6" aria-hidden />
        </div>
      )}
      <h3 className="font-display text-xl font-semibold text-foreground">{t(`${prefix}.title`)}</h3>
      <p className="mt-2 text-base text-muted-foreground leading-relaxed">{t(`${prefix}.body`)}</p>
      <ul className="mt-4 space-y-2">
        {POINT_INDEXES.map((point) => (
          <li key={point} className="flex items-start gap-2 text-sm text-foreground">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
            {t(`${prefix}.point${point}`)}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-col gap-3 pt-6">
        <Link
          to={pagePath}
          className="inline-flex items-center gap-1 text-sm font-semibold text-foreground underline-offset-4 hover:text-primary hover:underline"
        >
          {t("solutions.learnMore")}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
        <button
          type="button"
          onClick={() => openDemoCta({ location: "solutions" })}
          className="inline-flex items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:underline"
        >
          {t("cta.bookDemo")}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </motion.article>
  );
};

export const SolutionsSection = () => {
  const { t } = useLanguage();

  return (
    <section id="solutions" className="section-full py-14 md:py-16 bg-background">
      <div className="section-full-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="section-heading"
        >
          <h2 className="section-title">{t("solutions.headline")}</h2>
          <p className="mt-4 text-lg text-muted-foreground">{t("solutions.subheadline")}</p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {solutions.map((solution, index) => (
            <SolutionCard key={solution.id} solution={solution} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
