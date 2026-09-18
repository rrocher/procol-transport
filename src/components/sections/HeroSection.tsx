import { useState } from "react";
import { Button } from "@/components/ui/button";
import { InvoiceImage } from "@/components/InvoiceImage";
import { FoundMoneyDialog } from "@/components/FoundMoneyDialog";
import { useLanguage } from "@/contexts/LanguageContext";
import { FOUND_MONEY_THIS_MONTH } from "@/lib/constants";
import { openDemoCta } from "@/lib/demoCta";
import { motion } from "framer-motion";
import { ArrowRight, Check, Sparkles } from "lucide-react";

const formatFoundMoney = (amount: number, language: string) =>
  new Intl.NumberFormat(language === "fr" ? "fr-CA" : "en-CA", {
    style: "currency",
    currency: "CAD",
    maximumFractionDigits: 0,
  }).format(amount);

export const HeroSection = () => {
  const { t, language } = useLanguage();
  const [foundMoneyOpen, setFoundMoneyOpen] = useState(false);

  const scrollToWhitepaper = () => {
    document.getElementById("whitepaper")?.scrollIntoView({ behavior: "smooth" });
  };

  const heroStats = [
    { value: t("hero.stat1"), label: t("hero.stat1Label") },
    { value: t("hero.stat2"), label: t("hero.stat2Label") },
    { value: t("hero.stat3"), label: t("hero.stat3Label") },
  ];

  const sampleLine =
    language === "fr"
      ? "BOLOGNAISE MIJOTEE 6X800ML — 1 × 42,58 $"
      : "SIMMERED BOLOGNESE 6X800ML - 1 x CA$42.58";
  const sampleTotal = language === "fr" ? "42,58 $" : "CA$42.58";

  const bannerText = t("foundMoney.banner").replace(
    "{amount}",
    formatFoundMoney(FOUND_MONEY_THIS_MONTH, language)
  );

  return (
    <section
      id="home"
      className="section-full bg-background pt-16 pb-20 relative overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-[linear-gradient(to_bottom_right,var(--background),hsl(var(--primary)/0.03))] pointer-events-none"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(var(--primary)/0.06),transparent)] pointer-events-none"
        aria-hidden
      />
      <div className="section-full-inner relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="mb-5"
            >
              <div className="inline-flex max-w-xl flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-primary/20 bg-primary/5 px-4 py-2.5 text-sm shadow-sm">
                <Sparkles className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                <span className="font-semibold text-primary">{t("hero.taglineLead")}</span>
              </div>
            </motion.div>

            <h1
              id="hero-heading"
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-[1.1] mb-6 max-w-xl text-balance"
            >
              {t("hero.headline")}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-6 max-w-xl leading-relaxed text-pretty">
              {t("hero.subheadline")}
            </p>

            <div className="grid grid-cols-3 gap-3 mb-6 max-w-md">
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-border/60 bg-card/80 px-2 py-3 text-center"
                >
                  <p className="font-display text-lg md:text-xl font-bold text-primary">
                    {stat.value}
                  </p>
                  <p className="text-[11px] md:text-xs text-muted-foreground mt-0.5 leading-tight">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <p className="mb-6 text-sm text-muted-foreground max-w-xl">
              {bannerText}{" "}
              <button
                type="button"
                onClick={() => setFoundMoneyOpen(true)}
                className="font-semibold text-primary hover:underline underline-offset-2"
              >
                {t("foundMoney.link")}
              </button>
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={scrollToWhitepaper}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 glow-on-hover"
              >
                {t("hero.cta.primary")}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => openDemoCta({ location: "hero" })}
                className="border-2 border-foreground/20 hover:border-primary hover:text-primary font-semibold"
              >
                {t("hero.cta.secondary")}
              </Button>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">{t("cta.riskReversal")}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="relative">
                <div className="rounded-xl border-2 border-primary/20 bg-card p-4 shadow-lg">
                  <div className="aspect-[3/4] rounded-lg bg-white border border-border/50 flex flex-col overflow-hidden">
                    <div className="flex-1 relative min-h-0">
                      <InvoiceImage imgClassName="object-top" />
                    </div>
                    <div className="bg-destructive text-destructive-foreground text-[10px] font-bold uppercase tracking-wide py-2 px-3 text-center">
                      {t("hero.disputeBanner")}
                    </div>
                  </div>
                </div>
                <p className="text-center text-sm text-muted-foreground mt-3 font-medium">
                  {t("hero.avant")}
                </p>
              </div>

              <div className="relative">
                <div className="rounded-xl border-2 border-primary/20 bg-card p-4 shadow-lg">
                  <div className="aspect-[3/4] rounded-lg bg-white border border-border/50 flex flex-col overflow-hidden text-[10px]">
                    <div className="bg-primary text-primary-foreground text-[9px] font-bold uppercase tracking-wide py-1.5 px-2 text-center flex items-center justify-center gap-1.5">
                      <Check className="w-3 h-3 shrink-0" strokeWidth={3} />
                      {t("hero.readyBanner")}
                    </div>
                    <div className="flex-1 p-2 overflow-auto space-y-1.5 text-foreground/90">
                      <p>
                        <span className="font-medium">{t("hero.invoiceNum")}:</span>{" "}
                        <strong>16016663</strong>
                      </p>
                      <p>
                        <span className="font-medium">{t("hero.invoiceDate")}:</span>{" "}
                        <strong>2024-07-24</strong>
                      </p>
                      <p>
                        <span className="font-medium">{t("hero.invoiceDest")}:</span>{" "}
                        <strong>METRO INC.</strong>
                      </p>
                      <p>
                        <span className="font-medium">{t("hero.invoiceAddr")}:</span>{" "}
                        <strong>1101, BOUL. ALFRED-NOBERT MONTREAL (QC) H1B 359</strong>
                      </p>
                      <p>
                        <span className="font-medium">{t("hero.invoiceEmitter")}:</span>{" "}
                        <strong>TRANSPORT PRO INC</strong>
                      </p>
                      <p>
                        <span className="font-medium">{t("hero.invoiceSigned")}:</span>{" "}
                        <strong>—</strong>
                      </p>
                      <p className="pt-1 border-t border-border/50">
                        <span className="font-medium">{t("common.line")}:</span> {sampleLine}
                      </p>
                      <p>
                        <span className="font-medium">{t("common.total")}:</span>{" "}
                        <strong>{sampleTotal}</strong>
                      </p>
                    </div>
                  </div>
                </div>
                <p className="text-center text-sm text-muted-foreground mt-3 font-medium">
                  {t("hero.apres")}
                </p>
              </div>
            </div>

            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="bg-primary text-primary-foreground rounded-full p-3 shadow-glow">
                <ArrowRight className="w-6 h-6" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <FoundMoneyDialog open={foundMoneyOpen} onOpenChange={setFoundMoneyOpen} />
    </section>
  );
};
