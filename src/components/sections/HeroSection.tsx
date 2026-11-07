import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  getCarriersPath,
  getFoodDistributorsPath,
  getProducersPath,
} from "@/lib/constants";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const proofKeys = ["hero.stat1", "hero.stat2", "hero.stat3", "hero.stat4"] as const;

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

const FlowStep = ({ time, status }: { time: string; status: string }) => (
  <p className="text-sm font-semibold">
    <span className="tabular-nums text-primary">{time}</span>
    <span className="text-primary/40"> · </span>
    <span className="text-foreground">{status}</span>
  </p>
);

const FlowArrow = () => (
  <div className="flex justify-center py-0.5 text-primary" aria-hidden>
    <ChevronDown className="h-5 w-5" strokeWidth={2.5} />
  </div>
);

const OrderCard = ({ time, status, detail }: { time: string; status: string; detail: string }) => (
  <div className="w-full rounded-xl border border-primary/25 bg-primary/5 px-4 py-3 shadow-sm">
    <FlowStep time={time} status={status} />
    <p className="mt-2 text-sm text-muted-foreground">{detail}</p>
  </div>
);

const DeliveryCard = ({
  time,
  status,
  detail,
  company,
}: {
  time: string;
  status: string;
  detail: string;
  company: string;
}) => (
  <div className="w-full rounded-[1.6rem] border-[6px] border-foreground bg-card px-4 pb-5 pt-2 shadow-md">
    <div className="mx-auto mb-3 h-4 w-16 rounded-full bg-foreground" aria-hidden />
    <div
      className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground"
      aria-hidden
    >
      ✓
    </div>
    <p className="mt-3 text-center text-sm font-semibold">
      <span className="tabular-nums text-primary">{time}</span>
      <span className="text-primary/40"> · </span>
      <span className="text-foreground">{status}</span>
    </p>
    <p className="mt-1 text-center text-sm text-muted-foreground">{detail}</p>
    <p className="mt-1 text-center text-xs text-muted-foreground">{company}</p>
  </div>
);

const ProofCard = ({
  time,
  status,
  detail,
  name,
}: {
  time: string;
  status: string;
  detail: string;
  name: string;
}) => (
  <div className="w-full rounded-xl border border-primary/25 bg-primary/5 px-4 py-3 shadow-sm">
    <FlowStep time={time} status={status} />
    <svg viewBox="0 0 280 72" className="mt-1 h-10 w-full text-primary" aria-hidden>
      <path
        d="M8 46 C 28 44, 36 18, 52 28 C 64 36, 58 52, 78 40 C 96 28, 88 16, 110 34 C 124 46, 132 22, 150 30 C 168 38, 160 58, 186 36 C 204 20, 214 48, 236 32 C 250 22, 258 40, 272 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
    <p className="sr-only">{name}</p>
    <p className="text-sm text-muted-foreground">{detail}</p>
  </div>
);

const InvoiceCard = ({
  time,
  status,
  amount,
  detail,
}: {
  time: string;
  status: string;
  amount: string;
  detail: string;
}) => (
  <div className="w-full rounded-xl border-2 border-primary bg-primary/5 px-4 py-3 shadow-sm">
    <FlowStep time={time} status={status} />
    <p className="mt-2 font-display text-2xl font-semibold leading-none text-primary">{amount}</p>
    <p className="mt-2 text-sm text-muted-foreground">{detail}</p>
  </div>
);

export const HeroSection = () => {
  const { t, language } = useLanguage();

  const segments = [
    { to: getFoodDistributorsPath(language), label: t("hero.seg.distributors") },
    { to: getProducersPath(language), label: t("hero.seg.producers") },
    { to: getCarriersPath(language), label: t("hero.seg.carriers") },
  ];

  return (
    <section id="home" className="section-full bg-background pt-8 pb-16 relative overflow-hidden">
      <div
        className="absolute inset-0 bg-[linear-gradient(to_bottom_right,var(--background),hsl(var(--primary)/0.03))] pointer-events-none"
        aria-hidden
      />
      <div className="section-full-inner relative z-10">
        <div className="grid items-stretch gap-10 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="mb-3 inline-flex rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-sm font-semibold text-primary">
              {t("hero.taglineLead")}
            </p>
            <h1
              id="hero-heading"
              className="font-display text-4xl lg:text-[2.6rem] font-bold text-foreground leading-[1.08] mb-3 text-balance"
            >
              {t("hero.headline")}
            </h1>
            <p className="text-base md:text-lg text-muted-foreground mb-2 leading-snug text-pretty">
              {t("hero.subheadline")}
            </p>
            <p className="text-base md:text-lg text-muted-foreground mb-2 leading-snug text-pretty">
              {t("hero.audience")}
            </p>
            <p className="text-base font-medium text-foreground mb-4 leading-snug">
              {t("hero.contrast")}
            </p>

            <p className="mb-4 text-sm leading-relaxed text-foreground">
              {proofKeys.map((key, index) => (
                <span key={key}>
                  {index > 0 ? " · " : ""}
                  <span aria-hidden>✓ </span>
                  {t(key)}
                </span>
              ))}
            </p>

            <p className="mb-5 text-sm text-muted-foreground">
              {t("hero.youAre")}{" "}
              {segments.map((segment, index) => (
                <span key={segment.to}>
                  {index > 0 ? " · " : ""}
                  <Link to={segment.to} className="font-medium text-primary underline underline-offset-4">
                    {segment.label}
                  </Link>
                </span>
              ))}
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                size="lg"
                onClick={() => scrollTo("whitepaper")}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
              >
                {t("cta.demo")}
              </Button>
              <Button size="lg" variant="outline" onClick={() => scrollTo("how-it-works")}>
                {t("hero.cta.secondary")}
              </Button>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{t("hero.cta.note")}</p>
            <p className="mt-4 text-sm text-muted-foreground">{t("hero.trust")}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mx-auto flex h-full w-full max-w-sm flex-col justify-between"
          >
            <OrderCard
              time={t("hero.flow1.time")}
              status={t("hero.flow1.status")}
              detail={t("hero.flow1.detail")}
            />
            <FlowArrow />
            <DeliveryCard
              time={t("hero.flow2.time")}
              status={t("hero.flow2.status")}
              detail={t("hero.flow2.detail")}
              company={t("hero.flow.company")}
            />
            <FlowArrow />
            <ProofCard
              time={t("hero.flow3.time")}
              status={t("hero.flow3.status")}
              detail={t("hero.flow3.detail")}
              name={t("hero.flow.signed")}
            />
            <FlowArrow />
            <InvoiceCard
              time={t("hero.flow4.time")}
              status={t("hero.flow4.status")}
              amount={t("hero.flow.amount")}
              detail={t("hero.flow4.detail")}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
