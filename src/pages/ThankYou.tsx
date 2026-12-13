import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { getHomePath, WHITEPAPER_PDF_EN, WHITEPAPER_PDF_FR } from "@/lib/constants";
import { Download } from "lucide-react";

const ThankYou = () => {
  const { t, language } = useLanguage();
  const pdfUrl = language === "fr" ? WHITEPAPER_PDF_FR : WHITEPAPER_PDF_EN;
  const homePath = getHomePath(language);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="section-full py-16 md:py-24">
        <div className="section-full-inner">
          <h1 className="page-title mb-6">{t("thankYou.title")}</h1>
          <p className="page-lead mb-8">{t("thankYou.message")}</p>
          <Button
            size="lg"
            asChild
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
          >
            <a href={pdfUrl} download target="_blank" rel="noopener noreferrer">
              <Download className="mr-2 h-5 w-5" />
              {t("thankYou.download")}
            </a>
          </Button>
          <p className="text-base text-muted-foreground mt-6">{t("thankYou.inbox")}</p>
          <Link
            to={homePath}
            className="inline-block mt-8 text-base font-medium text-primary hover:underline"
          >
            ← {t("thankYou.back")}
          </Link>
        </div>
      </main>
    </div>
  );
};

export default ThankYou;
