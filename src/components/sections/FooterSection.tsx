import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  CONTACT_EMAIL,
  getAboutPath,
  getCarriersPath,
  getDeliveriesPath,
  getFoodDistributorsPath,
  getHomePath,
  getOrdersPath,
  getPrivacyPath,
  getProducersPath,
  getSuppliersPath,
  getTermsPath,
  PROCOL_CORP_URL,
} from "@/lib/constants";
import { openDemoCta } from "@/lib/demoCta";
import { Calendar, Mail } from "lucide-react";

export const FooterSection = () => {
  const { t, language } = useLanguage();
  const homePath = getHomePath(language);
  const aboutPath = getAboutPath(language);
  const carriersPath = getCarriersPath(language);
  const distributorsPath = getFoodDistributorsPath(language);
  const producersPath = getProducersPath(language);
  const ordersPath = getOrdersPath(language);
  const deliveriesPath = getDeliveriesPath(language);
  const suppliersPath = getSuppliersPath(language);
  const privacyPath = getPrivacyPath(language);
  const termsPath = getTermsPath(language);
  const supportPath = language === "fr" ? "/soutien" : "/support";
  return (
    <footer id="footer" className="section-full bg-foreground text-background">
      <div className="section-full-inner w-full">
        <div className="py-16 md:py-24 border-b border-background/15">
          <div className="rounded-2xl border border-primary/25 bg-primary/10 px-6 py-12 md:px-12 md:py-16 ring-1 ring-primary/20">
            <h3 className="section-title mx-auto mb-5 max-w-4xl text-center">
              {t("footer.ctaTitle")}
            </h3>
            <p className="mx-auto mb-10 max-w-3xl text-center text-xl leading-snug text-background/90">
              {t("footer.ctaLine")}
            </p>
            <div className="flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-10 py-7 h-auto text-lg rounded-lg min-h-[3.5rem] w-full sm:w-auto"
                onClick={() => openDemoCta({ location: "footer" })}
              >
                <Calendar className="mr-2 h-6 w-6 shrink-0" />
                {t("demoOffer.cta")}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-background/50 bg-transparent text-background hover:bg-background/10 hover:text-background font-semibold px-10 py-7 h-auto text-lg rounded-lg min-h-[3.5rem] w-full sm:w-auto"
                onClick={() => window.open(`mailto:${CONTACT_EMAIL}`, "_blank")}
              >
                <Mail className="mr-2 h-6 w-6 shrink-0" />
                {t("cta.contact")}
              </Button>
            </div>
          </div>
        </div>

        <div className="py-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
            <Link to={homePath} className="shrink-0">
              <img
                src="/logoprocol-home.png"
                alt="Procol"
                className="h-9 w-auto max-h-10 brightness-0 invert opacity-95"
              />
            </Link>
            <nav className="flex flex-wrap justify-center gap-4 md:gap-6 text-sm">
              <Link to={ordersPath} className="hover:text-primary transition-colors">
                {t("solutions.orders.title")}
              </Link>
              <Link to={deliveriesPath} className="hover:text-primary transition-colors">
                {t("solutions.deliveries.title")}
              </Link>
              <Link to={suppliersPath} className="hover:text-primary transition-colors">
                {t("solutions.suppliers.title")}
              </Link>
              <Link to={distributorsPath} className="hover:text-primary transition-colors">
                {t("footer.navDistributors")}
              </Link>
              <Link to={producersPath} className="hover:text-primary transition-colors">
                {t("footer.navProducers")}
              </Link>
              <Link to={carriersPath} className="hover:text-primary transition-colors">
                {t("footer.navCarriers")}
              </Link>
              <Link to={aboutPath} className="hover:text-primary transition-colors">
                {t("nav.about")}
              </Link>
              <Link to={privacyPath} className="hover:text-primary transition-colors">
                {language === "fr" ? "Confidentialité" : "Privacy"}
              </Link>
              <Link to={termsPath} className="hover:text-primary transition-colors">
                {language === "fr" ? "Conditions et licence" : "Terms and licence"}
              </Link>
              <Link to={supportPath} className="hover:text-primary transition-colors">
                {language === "fr" ? "Soutien" : "Support"}
              </Link>
            </nav>
          </div>

          <div className="text-sm text-background/70 text-left md:text-right space-y-1 max-w-sm">
            <p>{t("footer.copyright")}</p>
            <p>{t("footer.address")}</p>
            <p className="pt-3">{t("footer.parentCompany")}</p>
            <p>{t("footer.parentTagline")}</p>
            <p className="pt-3">{t("footer.compliance")}</p>
            <p>{t("footer.segments")}</p>
            <p className="pt-3">{t("footer.site")}</p>
            <p>
              <a
                href={PROCOL_CORP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors underline-offset-2 hover:underline"
              >
                {t("footer.parentLink")}
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
