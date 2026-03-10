import { useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { WHITEPAPER_PDF_EN, WHITEPAPER_PDF_FR } from "@/lib/constants";
import { Download } from "lucide-react";

const ThankYou = () => {
  const [searchParams] = useSearchParams();
  const langParam = searchParams.get("lang");
  const { t, language, setLanguage } = useLanguage();

  const lang = langParam === "fr" || langParam === "en" ? langParam : language;

  useEffect(() => {
    if (langParam === "fr" || langParam === "en") {
      setLanguage(langParam);
    }
  }, [langParam, setLanguage]);
  const pdfUrl = lang === "fr" ? WHITEPAPER_PDF_FR : WHITEPAPER_PDF_EN;

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full text-center space-y-8">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
          {t("thankYou.title")}
        </h1>
        <p className="text-lg text-muted-foreground">{t("thankYou.message")}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
        </div>
        <p className="text-sm text-muted-foreground">{t("thankYou.inbox")}</p>
        <Link
          to="/"
          className="inline-block text-sm font-medium text-primary hover:underline"
        >
          ← {t("thankYou.back")}
        </Link>
      </div>
    </div>
  );
};

export default ThankYou;
