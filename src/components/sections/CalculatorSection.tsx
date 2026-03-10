import { useLanguage } from "@/contexts/LanguageContext";
import { CALENDLY_URL } from "@/lib/constants";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { ArrowRight } from "lucide-react";

export const CalculatorSection = () => {
  const { t, language } = useLanguage();
  const [revenue, setRevenue] = useState(5000000);
  const [dso, setDso] = useState(45);
  const [subcontractor, setSubcontractor] = useState(30);
  const locale = language === "fr" ? "fr-CA" : "en-CA";

  const unlockedCapital = useMemo(() => {
    // Calculate the reduction in DSO (assume Procol reduces by 50%)
    const dsoReduction = dso * 0.5;
    // Daily revenue
    const dailyRevenue = revenue / 365;
    // Capital freed up
    const freed = dailyRevenue * dsoReduction;
    // Additional benefit from faster subcontractor payments
    const subBenefit = (revenue * (subcontractor / 100)) * 0.02;
    return Math.round(freed + subBenefit);
  }, [revenue, dso, subcontractor]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency: "CAD",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatCompactCurrency = (value: number) => {
    const compactValue = new Intl.NumberFormat(locale, {
      notation: "compact",
      maximumFractionDigits: 0,
    }).format(value);

    return language === "fr" ? `${compactValue} $` : `$${compactValue}`;
  };

  return (
    <section id="calculator" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            {t('calculator.headline')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mt-4">
            {t("calculator.subtext")}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <div className="bg-card border border-border rounded-lg p-6 md:p-8">
            <div className="space-y-8">
              {/* Annual Revenue */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-foreground">
                    {t('calculator.revenue')}
                  </label>
                  <span className="text-sm font-mono text-muted-foreground">
                    {formatCurrency(revenue)}
                  </span>
                </div>
                <Slider
                  value={[revenue]}
                  onValueChange={(value) => setRevenue(value[0])}
                  min={500000}
                  max={50000000}
                  step={100000}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{formatCompactCurrency(500000)}</span>
                  <span>{formatCompactCurrency(50000000)}</span>
                </div>
              </div>

              {/* DSO */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-foreground">
                    {t('calculator.dso')}
                  </label>
                  <span className="text-sm font-mono text-muted-foreground">
                    {dso} {t("common.days")}
                  </span>
                </div>
                <Slider
                  value={[dso]}
                  onValueChange={(value) => setDso(value[0])}
                  min={15}
                  max={90}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>15 {t("common.days")}</span>
                  <span>90 {t("common.days")}</span>
                </div>
              </div>

              {/* Subcontractor % */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-foreground">
                    {t('calculator.subcontractor')}
                  </label>
                  <span className="text-sm font-mono text-muted-foreground">
                    {subcontractor}%
                  </span>
                </div>
                <Slider
                  value={[subcontractor]}
                  onValueChange={(value) => setSubcontractor(value[0])}
                  min={0}
                  max={80}
                  step={5}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>0%</span>
                  <span>80%</span>
                </div>
              </div>

              {/* Result */}
              <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 text-center">
                <p className="text-sm text-muted-foreground mb-2">
                  {t('calculator.result')}
                </p>
                <motion.p
                  key={unlockedCapital}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="font-display text-4xl md:text-5xl font-bold text-primary mb-2"
                >
                  {formatCurrency(unlockedCapital)}
                </motion.p>
                <p className="text-sm text-muted-foreground mb-3">
                  {t('calculator.result.suffix')}
                </p>
                <p className="text-sm font-medium text-foreground">
                  {t('calculator.resultCta')}
                </p>
              </div>

              <div className="space-y-4">
                <Button 
                  type="button"
                  size="lg" 
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold glow-on-hover"
                  onClick={() => window.open(CALENDLY_URL, "_blank")}
                >
                  {t('calculator.cta')}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  {t('calculator.trustLine')}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
