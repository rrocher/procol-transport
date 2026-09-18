import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  CONTACT_EMAIL,
  getAboutPath,
  getCarriersPath,
  getFoodDistributorsPath,
  PROCOL_CORP_URL,
} from "@/lib/constants";
import { Calendar, Mail } from "lucide-react";

export const FooterSection = () => {
  const { t, language } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const aboutPath = getAboutPath(language);
  const carriersPath = getCarriersPath(language);
  const distributorsPath = getFoodDistributorsPath(language);
  const isHome = location.pathname === "/";

  const goToAudit = () => {
    if (isHome) {
      document.getElementById("whitepaper")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    navigate("/#whitepaper");
  };

  return (
    <footer id="footer" className="section-full bg-foreground text-background">
      <div className="section-full-inner w-full">
        <div className="py-16 md:py-24 text-center border-b border-background/15">
          <div className="max-w-4xl mx-auto rounded-2xl border border-primary/25 bg-primary/10 px-6 py-12 md:px-12 md:py-16 ring-1 ring-primary/20">
            <h3 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-5 leading-tight">
              {t("footer.ctaTitle")}
            </h3>
            <p className="text-background/90 text-lg md:text-xl mb-10 max-w-xl mx-auto leading-relaxed">
              {t("footer.ctaLine")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-10 py-7 h-auto text-lg rounded-lg min-h-[3.5rem] w-full sm:w-auto"
                onClick={goToAudit}
              >
                <Calendar className="mr-2 h-6 w-6 shrink-0" />
                {t("cta.demo")}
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
            <Link to="/" className="shrink-0">
              <img
                src="/logoprocol-home.png"
                alt="Procol"
                className="h-9 w-auto max-h-10 brightness-0 invert opacity-95"
              />
            </Link>
            <nav className="flex flex-wrap justify-center gap-4 md:gap-6 text-sm">
              <Link to={carriersPath} className="hover:text-primary transition-colors">
                {t("footer.navCarriers")}
              </Link>
              <Link to={distributorsPath} className="hover:text-primary transition-colors">
                {t("footer.navDistributors")}
              </Link>
              <Link to={aboutPath} className="hover:text-primary transition-colors">
                {t("nav.about")}
              </Link>
            </nav>
          </div>

          <div className="text-sm text-background/60 text-center md:text-right space-y-1">
            <p>{t("footer.copyright")}</p>
            <p>{t("footer.address")}</p>
            <p className="pt-2">{t("footer.parentCompany")}</p>
            <p>{t("footer.parentTagline")}</p>
            <p className="pt-2">{t("footer.compliance")}</p>
            <p>{t("footer.segments")}</p>
            <p>{t("footer.site")}</p>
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
