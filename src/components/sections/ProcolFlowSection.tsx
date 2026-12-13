import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  getDeliveriesPath,
  getOrdersPath,
  getSuppliersPath,
} from "@/lib/constants";
import { MotionConfig, motion, useReducedMotion, type Variants } from "framer-motion";
import {
  LineChart,
  Receipt,
  ShoppingCart,
  Truck,
  type LucideIcon,
} from "lucide-react";

type FlowId = "orders" | "purchases" | "deliveries" | "finance";

type FlowItem = {
  id: FlowId;
  icon: LucideIcon;
  titleKey: string;
  bodyKey: string;
  href?: (language: string) => string;
};

type BranchDirection = "split" | "merge";

const FLOWS: FlowItem[] = [
  {
    id: "orders",
    icon: ShoppingCart,
    titleKey: "procolFlow.orders.title",
    bodyKey: "procolFlow.orders.body",
    href: getOrdersPath,
  },
  {
    id: "purchases",
    icon: Receipt,
    titleKey: "procolFlow.purchases.title",
    bodyKey: "procolFlow.purchases.body",
    href: getSuppliersPath,
  },
  {
    id: "deliveries",
    icon: Truck,
    titleKey: "procolFlow.deliveries.title",
    bodyKey: "procolFlow.deliveries.body",
    href: getDeliveriesPath,
  },
  {
    id: "finance",
    icon: LineChart,
    titleKey: "procolFlow.finance.title",
    bodyKey: "procolFlow.finance.body",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
};

const growY: Variants = {
  hidden: { scaleY: 0 },
  visible: { scaleY: 1, transition: { duration: 0.3, ease: "easeOut" } },
};

const growX: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.4, ease: "easeOut" } },
};

/** Column centers of a 2-column grid with gap-4 (1rem), offset by half the 1px line width. */
const DROP_LEFT = "left-[calc(25%-0.25rem-0.5px)]";
const DROP_RIGHT = "left-[calc(75%+0.25rem-0.5px)]";
const CROSSBAR_SPAN = "left-[calc(25%-0.25rem)] right-[calc(25%-0.25rem)]";
const LINE = "absolute bg-border";

const Shimmer = () => {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return null;
  return (
    <motion.span
      className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-primary to-transparent"
      initial={{ x: "-100%" }}
      animate={{ x: "300%" }}
      transition={{ duration: 2.4, repeat: Infinity, ease: "linear", delay: 1 }}
    />
  );
};

const Trunk = ({ half }: { half: "top" | "bottom" }) => (
  <motion.span
    variants={growY}
    className={`${LINE} left-[calc(50%-0.5px)] h-1/2 w-px origin-top ${
      half === "top" ? "top-0" : "top-1/2"
    }`}
  />
);

const Crossbar = () => (
  <motion.span
    variants={growX}
    className={`${LINE} ${CROSSBAR_SPAN} top-1/2 h-px overflow-hidden`}
  >
    <Shimmer />
  </motion.span>
);

const Drops = ({ half }: { half: "top" | "bottom" }) => {
  const position = half === "top" ? "top-0" : "top-1/2";
  return (
    <>
      <motion.span variants={growY} className={`${LINE} ${DROP_LEFT} ${position} h-1/2 w-px origin-top`} />
      <motion.span variants={growY} className={`${LINE} ${DROP_RIGHT} ${position} h-1/2 w-px origin-top`} />
    </>
  );
};

const Branch = ({ direction }: { direction: BranchDirection }) => (
  <>
    <motion.div variants={stagger} aria-hidden className="relative hidden h-12 sm:block">
      {direction === "split" ? (
        <>
          <Trunk half="top" />
          <Crossbar />
          <Drops half="bottom" />
        </>
      ) : (
        <>
          <Drops half="top" />
          <Crossbar />
          <Trunk half="bottom" />
        </>
      )}
    </motion.div>
    <motion.div
      variants={growY}
      aria-hidden
      className="mx-auto h-8 w-px origin-top bg-border sm:hidden"
    />
  </>
);

const FlowHeader = () => {
  const { t } = useLanguage();
  return (
    <motion.div
      variants={fadeUp}
      className="rounded-2xl border border-border/70 bg-muted/70 px-6 py-8 text-center md:px-10"
    >
      <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
        <span className="text-foreground">{t("procolFlow.brand")}</span>
        <span className="text-primary">{t("procolFlow.brandAccent")}</span>
      </h2>
      <p className="mt-2 text-sm font-medium text-muted-foreground md:text-base">
        {t("procolFlow.tagline")}
      </p>
    </motion.div>
  );
};

const FlowCardContent = ({ flow }: { flow: FlowItem }) => {
  const { t } = useLanguage();
  const Icon = flow.icon;
  return (
    <>
      <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <h3 className="font-display text-lg font-semibold text-foreground">{t(flow.titleKey)}</h3>
      <p className="mt-1 text-sm leading-snug text-muted-foreground">{t(flow.bodyKey)}</p>
    </>
  );
};

const CARD_CLASS =
  "group flex h-full flex-col items-center justify-center rounded-2xl border border-border bg-card px-5 py-6 text-center shadow-sm transition-[border-color,box-shadow] duration-300";

const FlowCard = ({ flow }: { flow: FlowItem }) => {
  const { language } = useLanguage();
  const href = flow.href?.(language);
  return (
    <motion.div variants={fadeUp} whileHover={{ y: -4 }} className="h-full">
      {href ? (
        <Link to={href} className={`${CARD_CLASS} hover:border-primary/40 hover:shadow-md`}>
          <FlowCardContent flow={flow} />
        </Link>
      ) : (
        <div className={CARD_CLASS}>
          <FlowCardContent flow={flow} />
        </div>
      )}
    </motion.div>
  );
};

const LiveDot = () => {
  const reduceMotion = useReducedMotion();
  return (
    <span className="relative mr-2 inline-flex h-2 w-2 align-middle" aria-hidden>
      {!reduceMotion && (
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/60" />
      )}
      <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
    </span>
  );
};

const EngineCard = () => {
  const { t } = useLanguage();
  return (
    <motion.div
      variants={fadeUp}
      className="rounded-2xl border border-border/70 bg-muted/70 px-6 py-6 text-center md:px-10"
    >
      <p className="font-display text-lg font-semibold text-foreground md:text-xl">
        <LiveDot />
        {t("procolFlow.engineTitle")}
      </p>
      <p className="mt-2 text-sm text-muted-foreground md:text-base">
        {t("procolFlow.engineBody")}
      </p>
    </motion.div>
  );
};

export const ProcolFlowSection = () => (
  <MotionConfig reducedMotion="user">
    <section id="procol-flow" className="section-full bg-background py-16 md:py-20">
      <div className="section-full-inner">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mx-auto max-w-3xl"
        >
          <FlowHeader />
          <Branch direction="split" />
          <motion.div variants={stagger} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {FLOWS.map((flow) => (
              <FlowCard key={flow.id} flow={flow} />
            ))}
          </motion.div>
          <Branch direction="merge" />
          <EngineCard />
        </motion.div>
      </div>
    </section>
  </MotionConfig>
);
