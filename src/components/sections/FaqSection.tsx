import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";

type FaqSectionProps = {
  id?: string;
  prefix?: string;
  ids?: number[];
  headlineKey?: string;
};

export const FaqSection = ({
  id = "faq",
  prefix = "faq",
  ids = [1, 2, 3, 4, 5, 6],
  headlineKey = "faq.headline",
}: FaqSectionProps) => {
  const { t } = useLanguage();

  return (
    <section id={id} className="section-full py-16 md:py-20 bg-background">
      <div className="section-full-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="section-heading"
        >
          <h2 className="section-title">{t(headlineKey)}</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="mx-auto w-full max-w-5xl">
            {ids.map((n) => (
              <AccordionItem key={n} value={`item-${n}`}>
                <AccordionTrigger className="text-left text-xl text-foreground hover:no-underline py-5">
                  {t(`${prefix}.q${n}`)}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground leading-relaxed">
                  {t(`${prefix}.a${n}`)}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};
