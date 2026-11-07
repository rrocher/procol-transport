import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Header } from "@/components/Header";
import { useLanguage } from "@/contexts/LanguageContext";

const NotFound = () => {
  const { t } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="section-full py-16 md:py-24">
        <div className="section-full-inner">
          <h1 className="page-title mb-6">{t("notFound.title")}</h1>
          <p className="page-lead mb-8">{t("notFound.message")}</p>
          <Link to="/" className="text-base font-medium text-primary hover:underline">
            {t("notFound.back")}
          </Link>
        </div>
      </main>
    </div>
  );
};

export default NotFound;
