import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { CALENDLY_URL, CONTACT_EMAIL, getAboutPath } from "@/lib/constants";
import { Calendar, Mail } from "lucide-react";

export const FooterSection = () => {
  const { t, language } = useLanguage();
  const aboutPath = getAboutPath(language);

  return (
    <footer id="footer" className="py-16 bg-foreground text-background">
      <div className="container mx-auto px-4">
        {/* CTA Section */}
        <div className="text-center mb-12 pb-12 border-b border-background/20">
          <h3 className="font-display text-2xl md:text-3xl font-bold mb-4">
            {t('footer.ctaTitle')}
          </h3>
          <p className="text-background/90 text-lg mb-6">
            {t('footer.ctaLine')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
            <Button 
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8"
              onClick={() => window.open(CALENDLY_URL, '_blank')}
            >
              <Calendar className="mr-2 h-5 w-5" />
              {t('cta.demo')}
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-background/60 bg-transparent text-background hover:bg-background/10 hover:text-background font-semibold"
              onClick={() => window.open(`mailto:${CONTACT_EMAIL}`, '_blank')}
            >
              <Mail className="mr-2 h-5 w-5" />
              {t('cta.contact')}
            </Button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
            <Link to="/" className="shrink-0">
              <img src="/logoprocol-home.png" alt="Procol" className="h-8 w-auto brightness-0 invert" />
            </Link>
            <nav className="flex gap-6 text-sm">
              <Link to={aboutPath} className="hover:text-primary transition-colors">
                {t('nav.about')}
              </Link>
            </nav>
          </div>
          
          <div className="text-sm text-background/60 text-center md:text-right">
            <p>{t('footer.copyright')}</p>
            <p>{t('footer.address')}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
