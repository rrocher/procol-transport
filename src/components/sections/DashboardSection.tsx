import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { CALENDLY_URL } from "@/lib/constants";
import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import heroDashboard from "@/assets/hero-dashboard.png";

export const DashboardSection = () => {
  const { t } = useLanguage();
  const scrollToCalculator = () => {
    document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="dashboard" className="section-full py-16 md:py-24 bg-muted/30">
      <div className="section-full-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {t('dashboard.headline')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('dashboard.subtext')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="rounded-lg overflow-hidden shadow-2xl border border-border/50">
            <img 
              src={heroDashboard} 
              alt={t('dashboard.imageAlt')}
              className="w-full h-auto"
            />
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
          <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 glow-on-hover"
              onClick={() => window.open(CALENDLY_URL, '_blank')}
            >
              <Calendar className="mr-2 h-5 w-5" />
              {t('cta.demo')}
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-foreground/20 hover:border-primary hover:text-primary font-semibold"
              onClick={scrollToCalculator}
            >
              {t('dashboard.cta.secondary')}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
