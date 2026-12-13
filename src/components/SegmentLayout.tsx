import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { FooterSection } from "@/components/sections/FooterSection";
import { useLanguage } from "@/contexts/LanguageContext";
import { getHomePath } from "@/lib/constants";
import { openDemoCta } from "@/lib/demoCta";
import { ArrowRight } from "lucide-react";

type SegmentId = "carriers" | "distributors" | "producers";

const flowKeys = ["flow1", "flow2", "flow3", "flow4"] as const;
const statKeys = ["stat1", "stat2", "stat3"] as const;

export const SegmentLayout = ({ segment }: { segment: SegmentId }) => {
  const { t, language } = useLanguage();
  const bookDemo = () => openDemoCta({ location: "segment" });
  const homePath = getHomePath(language);
  const key = (suffix: string) => t(`${segment}.${suffix}`);

  const stats = statKeys.map((suffix) => ({
    value: key(suffix),
    label: key(`${suffix}Label`),
  }));

  const flow = flowKeys.map((suffix) => key(suffix));

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="section-full py-16 md:py-24">
        <div className="section-full-inner">
          <h1 className="page-title mb-6">{key("headline")}</h1>
          <p className="page-lead mb-10">{key("subheadline")}</p>

          <div className="mb-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90"
              onClick={bookDemo}
            >
              {t("demoOffer.cta")}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-14">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-border bg-card p-6 text-center shadow-sm"
              >
                <p className="font-display text-3xl md:text-4xl font-bold text-primary">
                  {stat.value}
                </p>
                <p className="text-base text-muted-foreground mt-2">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mb-14 flex flex-wrap items-center justify-center gap-2">
            {flow.map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <span className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-base font-medium text-foreground">
                  {step}
                </span>
                {i < flow.length - 1 && (
                  <ArrowRight className="h-4 w-4 text-primary shrink-0" aria-hidden />
                )}
              </div>
            ))}
          </div>

          <section className="mb-10 rounded-xl border border-border bg-card p-6 md:p-8">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3">
              {key("block1Title")}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">{key("block1")}</p>
          </section>

          <section className="mb-12 rounded-xl border border-primary/20 bg-primary/5 p-6 md:p-8">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3">
              {key("block2Title")}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">{key("block2")}</p>
          </section>

          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90"
              onClick={bookDemo}
            >
              {t("demoOffer.cta")}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to={homePath}>{t("thankYou.back")}</Link>
            </Button>
          </div>
        </div>
      </main>
      <FooterSection />
    </div>
  );
};
