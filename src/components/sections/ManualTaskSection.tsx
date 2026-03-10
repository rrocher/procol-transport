import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { FileCheck, Users, Zap } from "lucide-react";

const benefits = [
  { key: "manual.benefit1", icon: FileCheck },
  { key: "manual.benefit2", icon: Users },
  { key: "manual.benefit3", icon: Zap },
] as const;

export const ManualTaskSection = () => {
  const { t } = useLanguage();

  return (
    <section id="manual-tasks" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {t("manual.headline")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("manual.subtext")}
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={{
            visible: { transition: { staggerChildren: 0.1 } },
            hidden: {},
          }}
        >
          {benefits.map(({ key, icon: Icon }, index) => (
            <motion.div
              key={key}
              variants={{
                visible: { opacity: 1, y: 0 },
                hidden: { opacity: 0, y: 16 },
              }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 text-primary">
                <Icon className="w-6 h-6" />
              </div>
              <p className="text-muted-foreground leading-relaxed">
                {t(key)}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
