import { useLocation, useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { getRouteByPath } from "@/lib/routes";

export const LanguageToggle = () => {
  const { language, t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  const toggleLanguage = () => {
    const route = getRouteByPath(location.pathname);
    const nextPath = route?.alternatePath ?? (language === "fr" ? "/en" : "/");
    navigate(`${nextPath}${location.hash}`);
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleLanguage}
      className="fixed top-4 right-4 z-50 font-semibold bg-card/80 backdrop-blur-sm border-border hover:bg-primary hover:text-primary-foreground"
    >
      {t("lang.switch")}
    </Button>
  );
};
