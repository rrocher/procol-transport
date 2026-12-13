import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { openDemoCta } from "@/lib/demoCta";
import { motion, useReducedMotion } from "framer-motion";

const HERO_VIDEO_SRC = "/videos/hero-background.mp4";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

export const HeroSection = () => {
  const { t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reduceMotion) {
      video.pause();
      return;
    }
    void video.play().catch(() => {
      // Autoplay can be blocked; muted + playsInline usually succeeds.
    });
  }, [reduceMotion]);

  const reveal = prefersReducedMotion
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 16 },
        visible: (i: number) => ({
          opacity: 1,
          y: 0,
          transition: { delay: 0.08 * i, duration: 0.5, ease: EASE_OUT },
        }),
      };

  return (
    <section
      id="home"
      className="section-full relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-zinc-900 py-16 md:py-20"
    >
      {!reduceMotion && (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src={HERO_VIDEO_SRC}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
          tabIndex={-1}
        />
      )}
      <div
        className="pointer-events-none absolute inset-0 bg-zinc-950/50"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgb(9_9_11/0.4),transparent_45%,rgb(9_9_11/0.65))]"
        aria-hidden
      />

      <div className="section-full-inner relative z-10 w-full">
        <motion.div
          className="mx-auto max-w-4xl text-center"
          initial="hidden"
          animate="visible"
        >
          <motion.p
            custom={0}
            variants={reveal}
            className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-teal-300"
          >
            {t("hero.eyebrow")}
          </motion.p>
          <h1
            id="hero-heading"
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] text-balance drop-shadow-sm"
          >
            <motion.span custom={1} variants={reveal} className="block">
              {t("hero.line1")}
            </motion.span>
            <motion.span
              custom={2}
              variants={reveal}
              className="mt-1 block text-teal-300 md:mt-2"
            >
              {t("hero.line2")}
            </motion.span>
            <motion.span custom={3} variants={reveal} className="mt-1 block md:mt-2">
              {t("hero.line3")}
            </motion.span>
          </h1>
          <motion.p
            custom={4}
            variants={reveal}
            className="mx-auto mt-6 max-w-2xl text-base md:text-lg text-white/85 leading-snug text-pretty"
          >
            {t("hero.subheadline")}
          </motion.p>

          <motion.div
            custom={5}
            variants={reveal}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <Button
              size="lg"
              onClick={() => scrollTo("calculator")}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            >
              {t("hero.cta.primary")}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:text-white"
              onClick={() => openDemoCta({ location: "hero" })}
            >
              {t("hero.cta.secondary")}
            </Button>
          </motion.div>
          <motion.p
            custom={6}
            variants={reveal}
            className="mt-4 text-sm text-white/65"
          >
            {t("hero.cta.erpNote")}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};
