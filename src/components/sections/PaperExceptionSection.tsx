import { useLanguage } from "@/contexts/LanguageContext";

export const PaperExceptionSection = () => {
  const { t } = useLanguage();

  return (
    <section id="paper-exception" className="section-full py-16 md:py-20 bg-background">
      <div className="section-full-inner">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="section-title text-left mx-0">{t("paper.headline")}</h2>
            <p className="mt-4 max-w-xl text-lg text-muted-foreground leading-relaxed">{t("paper.body")}</p>
          </div>
          <article className="mx-auto w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {t("paper.slipLabel")}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-foreground">
              {t("paper.slipTitle")}
            </h3>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">{t("paper.slipFrom")}</dt>
                <dd className="font-medium text-foreground">{t("hero.flow.company")}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">{t("paper.slipTo")}</dt>
                <dd className="text-right font-medium text-foreground">{t("hero.flow.address")}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">{t("paper.slipOrder")}</dt>
                <dd className="font-medium text-foreground">{t("hero.flow.invoice")}</dd>
              </div>
              <div className="border-t border-border pt-2 text-foreground">{t("paper.slipLine")}</div>
              <div className="text-muted-foreground">
                {t("hero.invoiceSigned")}: {t("hero.flow.signed")}
              </div>
            </dl>
          </article>
        </div>
      </div>
    </section>
  );
};
