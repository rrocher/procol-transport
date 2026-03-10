import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { AlertTriangle, SplitSquareVertical } from "lucide-react";

export const ControlTowerSection = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: AlertTriangle,
      iconColor: "text-danger",
      iconBg: "bg-danger/10",
      title: t('features.exception.title'),
      copy: t('features.exception.copy'),
    },
    {
      icon: SplitSquareVertical,
      iconColor: "text-info",
      iconBg: "bg-info/10",
      title: t('features.diff.title'),
      copy: t('features.diff.copy'),
    },
  ];

  return (
    <section id="features" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            {t('features.headline')}
          </h2>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={{
            visible: { transition: { staggerChildren: 0.12 } },
            hidden: {},
          }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={{
                visible: { opacity: 1, y: 0 },
                hidden: { opacity: 0, y: 20 },
              }}
              transition={{ duration: 0.4 }}
              className="group"
            >
              <div className="h-full bg-background border border-border rounded-lg p-6 hover:border-primary/30 hover:shadow-md transition-all duration-200">
                <div className={`w-12 h-12 rounded-lg ${feature.iconBg} flex items-center justify-center mb-4`}>
                  <feature.icon className={`w-6 h-6 ${feature.iconColor}`} />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.copy}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
