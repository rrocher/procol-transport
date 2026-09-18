import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { FooterSection } from "@/components/sections/FooterSection";
import { useLanguage } from "@/contexts/LanguageContext";
import { ArrowRight } from "lucide-react";

const CarriersPage = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const stats = [
    { value: t("carriers.stat1"), label: t("carriers.stat1Label") },
    { value: t("carriers.stat2"), label: t("carriers.stat2Label") },
    { value: t("carriers.stat3"), label: t("carriers.stat3Label") },
  ];

  const flow = [
    t("carriers.flow1"),
    t("carriers.flow2"),
    t("carriers.flow3"),
    t("carriers.flow4"),
    t("carriers.flow5"),
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="section-full py-16 md:py-24">
        <div className="section-full-inner max-w-4xl">
          <h1 className="font-display text-3xl md:text-5xl font-bold text-foreground text-balance mb-6">
            {t("carriers.headline")}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-3xl">
            {t("carriers.subheadline")}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-14">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-border bg-card p-6 text-center shadow-sm"
              >
                <p className="font-display text-2xl md:text-3xl font-bold text-primary">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 mb-14">
            {flow.map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <span className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-sm font-medium text-foreground">
                  {step}
                </span>
                {i < flow.length - 1 && (
                  <ArrowRight className="h-4 w-4 text-primary shrink-0" aria-hidden />
                )}
              </div>
            ))}
          </div>

          <section className="mb-10 rounded-xl border border-border bg-card p-6 md:p-8">
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">
              {t("carriers.painTitle")}
            </h2>
            <p className="text-muted-foreground leading-relaxed">{t("carriers.pain")}</p>
          </section>

          <section className="mb-12 rounded-xl border border-primary/20 bg-primary/5 p-6 md:p-8">
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">
              {t("carriers.roiTitle")}
            </h2>
            <p className="text-muted-foreground leading-relaxed">{t("carriers.roi")}</p>
          </section>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90"
              onClick={() => navigate("/#whitepaper")}
            >
              {t("carriers.cta")}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/">{t("thankYou.back")}</Link>
            </Button>
          </div>
        </div>
      </main>
      <FooterSection />
    </div>
  );
};

export default CarriersPage;
