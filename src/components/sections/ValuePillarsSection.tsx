import { useLanguage } from "@/contexts/LanguageContext";
import { MotionConfig, motion, useReducedMotion, type Variants } from "framer-motion";
import {
  Link2,
  ShieldCheck,
  TrendingUp,
  Wallet,
  type LucideIcon,
} from "lucide-react";

type Pillar = {
  icon: LucideIcon;
  titleKey: string;
  bodyKey: string;
};

const PILLARS: Pillar[] = [
  {
    icon: TrendingUp,
    titleKey: "pillars.sales.title",
    bodyKey: "pillars.sales.body",
  },
  {
    icon: ShieldCheck,
    titleKey: "pillars.margins.title",
    bodyKey: "pillars.margins.body",
  },
  {
    icon: Wallet,
    titleKey: "pillars.cash.title",
    bodyKey: "pillars.cash.body",
  },
  {
    icon: Link2,
    titleKey: "pillars.ops.title",
    bodyKey: "pillars.ops.body",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT } },
};

const PillarCard = ({ pillar }: { pillar: Pillar }) => {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const Icon = pillar.icon;

  return (
    <motion.article
      variants={fadeUp}
      whileHover={reduceMotion ? undefined : { y: -3 }}
      className="rounded-2xl border border-border bg-card p-5 md:p-6"
    >
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon className="h-5 w-5" aria-hidden />
      </div>
      <h3 className="font-display text-lg font-semibold text-foreground">
        {t(pillar.titleKey)}
      </h3>
      <p className="mt-1.5 text-sm leading-snug text-muted-foreground">
        {t(pillar.bodyKey)}
      </p>
    </motion.article>
  );
};

export const ValuePillarsSection = () => (
  <MotionConfig reducedMotion="user">
    <section
      id="value-pillars"
      className="section-full border-t border-border/60 bg-background py-12 md:py-16"
    >
      <div className="section-full-inner">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PILLARS.map((pillar) => (
            <PillarCard key={pillar.titleKey} pillar={pillar} />
          ))}
        </motion.div>
      </div>
    </section>
  </MotionConfig>
);
