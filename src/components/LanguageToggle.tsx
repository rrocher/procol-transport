// Language toggle component
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";

export const LanguageToggle = () => {
  const { language, setLanguage, t } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'fr' : 'en');
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleLanguage}
      className="fixed top-4 right-4 z-50 font-semibold bg-card/80 backdrop-blur-sm border-border hover:bg-primary hover:text-primary-foreground"
    >
      {t('lang.switch')}
    </Button>
  );
};
