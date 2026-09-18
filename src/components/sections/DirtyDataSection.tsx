import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { MultiSourceCaptureDiagram } from "@/components/diagrams/MultiSourceCaptureDiagram";
import { Button } from "@/components/ui/button";
import { InvoiceImage } from "@/components/InvoiceImage";

const STEP_KEYS = [1, 2, 3] as const;

export const DirtyDataSection = () => {
  const { t, language } = useLanguage();
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const sampleLine =
    language === "fr"
      ? "BOLOGNAISE MIJOTEE 6X800ML — 1 × 42,58 $ = 42,58 $"
      : "SIMMERED BOLOGNESE 6X800ML - 1 x CA$42.58 = CA$42.58";
  const sampleTotal = language === "fr" ? "42,58 $" : "CA$42.58";

  const handleMove = (clientX: number) => {
    if (!containerRef.current || !isDragging.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => handleMove(e.clientX);
    const handleTouchMove = (e: TouchEvent) => handleMove(e.touches[0].clientX);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("touchmove", handleTouchMove);
    window.addEventListener("touchend", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, []);

  return (
    <section id="dirty-data" className="section-full py-16 md:py-20 bg-card">
      <div className="section-full-inner">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12 lg:items-start mb-12 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {t("dirtydata.headline")}
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0">
              {t("dirtydata.subtext")}
            </p>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            viewport={{ once: true }}
            className="space-y-5 text-left max-w-xl mx-auto lg:mx-0 lg:ml-auto"
          >
            {STEP_KEYS.map((n) => (
              <li key={n} className="border-l-2 border-primary/40 pl-4">
                <p className="font-semibold text-foreground">
                  {t(`dirtydata.step${n}.title`)}
                </p>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                  {t(`dirtydata.step${n}.body`)}
                </p>
              </li>
            ))}
          </motion.ul>
        </div>

        <MultiSourceCaptureDiagram />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div
            ref={containerRef}
            className="relative aspect-video rounded-lg overflow-hidden shadow-lg cursor-ew-resize select-none"
            onMouseDown={handleMouseDown}
            onTouchStart={handleMouseDown}
          >
            <div className="absolute inset-0 overflow-hidden">
              <InvoiceImage imgClassName="object-center scale-110" />
              <div className="absolute bottom-4 left-4 text-white/80 text-sm font-medium drop-shadow bg-black/50 px-2 py-1 rounded">
                {t("dirtydata.before")}
              </div>
            </div>

            <div
              className="absolute inset-0 bg-gradient-to-br from-slate-50 to-white"
              style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
            >
              <div className="absolute inset-0 flex items-center justify-center p-6 overflow-auto">
                <div className="w-full max-w-md bg-white rounded-lg p-5 shadow-lg border border-border text-sm">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-muted-foreground w-20 shrink-0">
                        {t("hero.invoiceNum")}:
                      </span>
                      <span className="px-2 py-1 bg-primary/10 border border-primary/30 rounded font-mono text-foreground">
                        16016663
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-muted-foreground w-20 shrink-0">
                        {t("hero.invoiceDate")}:
                      </span>
                      <span className="px-2 py-1 bg-primary/10 border border-primary/30 rounded font-mono text-foreground">
                        2024-07-24
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-muted-foreground w-20 shrink-0">
                        {t("dirtydata.invoiceSoldTo")}:
                      </span>
                      <span className="px-2 py-1 bg-primary/10 border border-primary/30 rounded text-foreground">
                        METRO INC.
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-muted-foreground w-20 shrink-0">
                        {t("dirtydata.invoiceDeliveredTo")}:
                      </span>
                      <span className="px-2 py-1 bg-primary/10 border border-primary/30 rounded text-foreground">
                        ALT LÀBE INC., La Pocatière (QC)
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-muted-foreground w-20 shrink-0">
                        Émetteur:
                      </span>
                      <span className="px-2 py-1 bg-primary/10 border border-primary/30 rounded text-foreground">
                        TRANSPORT PRO INC
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-muted-foreground w-20 shrink-0">
                        {t("dirtydata.invoiceOrder")}:
                      </span>
                      <span className="px-2 py-1 bg-primary/10 border border-primary/30 rounded font-mono text-foreground">
                        7421490
                      </span>
                    </div>
                    <div className="border-t border-border pt-2 mt-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-muted-foreground w-20 shrink-0">
                          {t("common.line")}:
                        </span>
                        <span className="px-2 py-1 bg-primary/10 border border-primary/30 rounded text-foreground">
                          {sampleLine}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-muted-foreground w-20 shrink-0">
                        {t("common.total")}:
                      </span>
                      <span className="px-2 py-1 bg-primary/10 border border-primary/30 rounded font-mono font-semibold text-foreground">
                        {sampleTotal}
                      </span>
                    </div>
                    <div className="mt-3 p-2.5 bg-primary/5 rounded border border-primary/20 flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-primary shrink-0" />
                      <span className="text-xs font-semibold text-primary">
                        {t("dirtydata.extractedBadge")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-4 right-4 text-foreground/80 text-sm font-medium drop-shadow bg-white/90 px-2 py-1 rounded border border-border/50">
                {t("dirtydata.after")}
              </div>
            </div>

            <div
              className="absolute top-0 bottom-0 w-1 bg-primary cursor-ew-resize"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-primary rounded-full shadow-lg flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-primary-foreground"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 9l4-4 4 4m0 6l-4 4-4-4"
                  />
                </svg>
              </div>
            </div>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-4">
            {t("dirtydata.dragHint")}
          </p>
          <div className="flex justify-center mt-4">
            <Button
              variant="outline"
              size="sm"
              className="border-2 border-primary/30 hover:border-primary hover:bg-primary/5"
              onClick={() =>
                document.getElementById("whitepaper")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              {t("dirtydata.cta")}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
