import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { FooterSection } from "@/components/sections/FooterSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { useLanguage } from "@/contexts/LanguageContext";
import { getHomePath } from "@/lib/constants";
import { openDemoCta } from "@/lib/demoCta";
import { ArrowRight, Check } from "lucide-react";

export type SolutionId = "orders" | "deliveries" | "suppliers";

const POINT_INDEXES = [1, 2, 3] as const;
const STEP_INDEXES = [1, 2, 3] as const;

export const SolutionLayout = ({ solution }: { solution: SolutionId }) => {
  const { t, language } = useLanguage();
  const prefix = `solutionPages.${solution}`;
  const homePath = getHomePath(language);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="section-full py-16 md:py-24">
        <div className="section-full-inner">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-primary">
            {t(`${prefix}.eyebrow`)}
          </p>
          <h1 className="page-title mb-6">{t(`${prefix}.headline`)}</h1>
          <p className="page-lead mb-10 max-w-3xl">{t(`${prefix}.intro`)}</p>

          <div className="mb-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90"
              onClick={() => openDemoCta({ location: "segment" })}
            >
              {t("cta.bookDemo")}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Link
              to={`${homePath}#calculator`}
              className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              {t("solutionPages.roiLink")}
            </Link>
          </div>

          <section className="mb-10 rounded-xl border border-border bg-card p-6 md:p-8">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3">
              {t(`${prefix}.problemTitle`)}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t(`${prefix}.problemBody`)}
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6">
              {t(`${prefix}.howTitle`)}
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {STEP_INDEXES.map((step) => (
                <div
                  key={step}
                  className="rounded-xl border border-border bg-card p-6 shadow-sm"
                >
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-display font-bold text-primary-foreground">
                    {step}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    {t(`${prefix}.step${step}.title`)}
                  </h3>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    {t(`${prefix}.step${step}.body`)}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-10 rounded-xl border border-primary/20 bg-primary/5 p-6 md:p-8">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
              {t(`${prefix}.benefitsTitle`)}
            </h2>
            <ul className="space-y-3">
              {POINT_INDEXES.map((point) => (
                <li key={point} className="flex items-start gap-3 text-foreground">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  <span>{t(`solutions.${solution}.point${point}`)}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-12 rounded-xl border border-border bg-card p-6 md:p-8">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3">
              {t(`${prefix}.systemsTitle`)}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              {t(`${prefix}.systemsBody`)}
            </p>
            <Link
              to={`${homePath}#integrations`}
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              {t("solutionPages.integrationsLink")}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </section>

          <FaqSection
            id={`${solution}-faq`}
            prefix={`${prefix}.faq`}
            ids={[1, 2, 3]}
            headlineKey={`${prefix}.faq.headline`}
          />

          <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90"
              onClick={() => openDemoCta({ location: "segment" })}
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
