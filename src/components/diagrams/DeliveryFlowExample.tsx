import { useLanguage } from "@/contexts/LanguageContext";
import { ChevronDown } from "lucide-react";

const FlowStep = ({ time, status }: { time: string; status: string }) => (
  <p className="text-sm font-semibold">
    <span className="tabular-nums text-primary">{time}</span>
    <span className="text-primary/40"> · </span>
    <span className="text-foreground">{status}</span>
  </p>
);

const FlowArrow = () => (
  <div className="flex justify-center py-0.5 text-primary lg:hidden" aria-hidden>
    <ChevronDown className="h-5 w-5" strokeWidth={2.5} />
  </div>
);

const cardClass = "h-full w-full rounded-xl border border-primary/25 bg-card px-4 py-3 shadow-sm";

const OrderCard = ({ time, status, detail }: { time: string; status: string; detail: string }) => (
  <div className={cardClass}>
    <FlowStep time={time} status={status} />
    <p className="mt-2 text-sm text-muted-foreground">{detail}</p>
  </div>
);

const DeliveryCard = ({ time, status, detail }: { time: string; status: string; detail: string }) => (
  <div className={cardClass}>
    <FlowStep time={time} status={status} />
    <div
      className="mt-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground"
      aria-hidden
    >
      ✓
    </div>
    <p className="mt-2 text-sm text-muted-foreground">{detail}</p>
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
  <div className={cardClass}>
    <FlowStep time={time} status={status} />
    <svg viewBox="0 0 280 72" className="mt-1 h-9 w-full text-primary" aria-hidden>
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
  <div className="h-full w-full rounded-xl border-2 border-primary bg-primary/5 px-4 py-3 shadow-sm">
    <FlowStep time={time} status={status} />
    <p className="mt-2 font-display text-2xl font-semibold leading-none text-primary">{amount}</p>
    <p className="mt-2 text-sm text-muted-foreground">{detail}</p>
  </div>
);

export const DeliveryFlowExample = () => {
  const { t } = useLanguage();

  return (
    <div className="mx-auto mt-10 max-w-6xl">
      <p className="mb-3 text-center text-sm font-semibold text-muted-foreground">
        {t("howItWorks.exampleLabel")}
      </p>
      <div className="mx-auto flex max-w-sm flex-col lg:grid lg:max-w-none lg:grid-cols-4 lg:gap-4">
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
      </div>
    </div>
  );
};
