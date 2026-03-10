import { Button } from "@/components/ui/button";
import { InvoiceImage } from "@/components/InvoiceImage";
import { useLanguage } from "@/contexts/LanguageContext";
import { CALENDLY_URL } from "@/lib/constants";
import { motion } from "framer-motion";
import { ArrowRight, Check, Sparkles } from "lucide-react";

export const HeroSection = () => {
  const { t, language } = useLanguage();

  const scrollToDirtyData = () => {
    document.getElementById("dirty-data")?.scrollIntoView({ behavior: "smooth" });
  };

  const proofPoints = [t("hero.proof1"), t("hero.proof2"), t("hero.proof3")];
  const sampleLine =
    language === "fr"
      ? "BOLOGNAISE MIJOTEE 6X800ML — 1 × 42,58 $"
      : "SIMMERED BOLOGNESE 6X800ML - 1 x CA$42.58";
  const sampleTotal = language === "fr" ? "42,58 $" : "CA$42.58";

  return (
    <section className="min-h-screen flex items-center bg-background pt-16 pb-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom_right,var(--background),hsl(var(--primary)/0.03))] pointer-events-none" aria-hidden />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(var(--primary)/0.06),transparent)] pointer-events-none" aria-hidden />
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Tagline: smart document management — creative pill + split line */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="mb-5"
            >
              <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-primary/20 bg-primary/5 px-4 py-2.5 text-sm shadow-sm max-w-xl">
                <Sparkles className="h-4 w-4 text-primary shrink-0" aria-hidden />
                <span className="font-semibold text-primary">{t("hero.taglineLead")}</span>
                <span className="text-muted-foreground font-normal">{t("hero.taglineRest")}</span>
              </div>
            </motion.div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-[1.1] mb-6">
              {t("hero.headline1")}
              <br />
              <span className="text-primary">{t("hero.headline2")}</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed">
              {t("hero.subheadline")}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={() => window.open(CALENDLY_URL, "_blank")}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 glow-on-hover"
              >
                {t("hero.cta.primary")}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={scrollToDirtyData}
                className="border-2 border-foreground/20 hover:border-primary hover:text-primary font-semibold"
              >
                <span className="mr-2 text-lg leading-none">▷</span>
                {t("hero.cta.secondary")}
              </Button>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              {t("cta.riskReversal")}
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm text-muted-foreground">
              {proofPoints.map((proof) => (
                <div
                  key={proof}
                  className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/70 px-3 py-1.5"
                >
                  <Check className="h-4 w-4 text-primary" />
                  <span>{proof}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Before / After cards - production style */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              {/* Avant - invoice image (raw document) + red dispute banner */}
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

              {/* Après - extracted data ready to invoice + green banner */}
              <div className="relative">
                <div className="rounded-xl border-2 border-primary/20 bg-card p-4 shadow-lg">
                  <div className="aspect-[3/4] rounded-lg bg-white border border-border/50 flex flex-col overflow-hidden text-[10px]">
                    <div className="bg-primary text-primary-foreground text-[9px] font-bold uppercase tracking-wide py-1.5 px-2 text-center flex items-center justify-center gap-1.5">
                      <Check className="w-3 h-3 shrink-0" strokeWidth={3} />
                      {t("hero.readyBanner")}
                    </div>
                    <div className="flex-1 p-2 overflow-auto space-y-1.5 text-foreground/90">
                      <p><span className="font-medium">{t("hero.invoiceNum")}:</span> <strong>16016663</strong></p>
                      <p><span className="font-medium">{t("hero.invoiceDate")}:</span> <strong>2024-07-24</strong></p>
                      <p><span className="font-medium">{t("hero.invoiceDest")}:</span> <strong>METRO INC.</strong></p>
                      <p><span className="font-medium">{t("hero.invoiceAddr")}:</span> <strong>1101, BOUL. ALFRED-NOBERT MONTREAL (QC) H1B 359</strong></p>
                      <p><span className="font-medium">{t("hero.invoiceEmitter")}:</span> <strong>TRANSPORT PRO INC</strong></p>
                      <p><span className="font-medium">{t("hero.invoiceSigned")}:</span> <strong>—</strong></p>
                      <p className="pt-1 border-t border-border/50"><span className="font-medium">{t("common.line")}:</span> {sampleLine}</p>
                      <p><span className="font-medium">{t("common.total")}:</span> <strong>{sampleTotal}</strong></p>
                    </div>
                  </div>
                </div>
                <p className="text-center text-sm text-muted-foreground mt-3 font-medium">
                  {t("hero.apres")}
                </p>
              </div>
            </div>

            {/* Green circular arrow between cards */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="bg-primary text-primary-foreground rounded-full p-3 shadow-glow">
                <ArrowRight className="w-6 h-6" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
