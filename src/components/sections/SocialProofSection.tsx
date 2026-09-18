import { useLanguage } from "@/contexts/LanguageContext";
import { CUSTOMER_LOGOS } from "@/lib/customerLogos";
import { motion } from "framer-motion";

const MARQUEE_LOGOS = [...CUSTOMER_LOGOS, ...CUSTOMER_LOGOS];

export const SocialProofSection = () => {
  const { t } = useLanguage();

  return (
    <section
      id="social-proof"
      className="w-full py-10 md:py-14 bg-muted/40 border-y border-border/50"
      aria-label={t("socialProof.headline")}
    >
      <div className="section-full-inner">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center text-sm font-medium text-muted-foreground uppercase tracking-wide mb-8"
        >
          {t("socialProof.headline")}
        </motion.p>

        {/* Static row when user prefers reduced motion */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="hidden motion-reduce:flex flex-wrap items-center justify-center gap-x-8 gap-y-8 sm:gap-x-12 md:gap-x-14"
        >
          {CUSTOMER_LOGOS.map((logo) => (
            <img
              key={logo.src}
              src={logo.src}
              alt={logo.name}
              className="h-11 md:h-12 w-auto max-w-[min(100%,220px)] object-contain opacity-80 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300"
              loading="lazy"
            />
          ))}
        </motion.div>

        {/* Infinite marquee */}
        <div className="motion-reduce:hidden overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max animate-logo-marquee items-center gap-x-12 md:gap-x-16 py-1">
            {MARQUEE_LOGOS.map((logo, i) => {
              const isDuplicate = i >= CUSTOMER_LOGOS.length;
              return (
                <img
                  key={`${logo.src}-${i}`}
                  src={logo.src}
                  alt={isDuplicate ? "" : logo.name}
                  aria-hidden={isDuplicate}
                  className="h-11 md:h-12 w-auto max-w-[220px] shrink-0 object-contain opacity-80 grayscale"
                  loading="lazy"
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
