import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  CALENDLY_URL,
  getAboutPath,
  getCarriersPath,
  getFoodDistributorsPath,
} from "@/lib/constants";
import { Menu } from "lucide-react";

const scrollTo = (id: string) => {
  const el = document.getElementById(id);
  el?.scrollIntoView({ behavior: "smooth" });
};

const navLinks = [
  { hash: "how-it-works", key: "nav.dirtydata" as const },
  { hash: "manual-tasks", key: "nav.manual" as const },
  { hash: "integrations", key: "nav.integrations" as const },
  { hash: "dashboard", key: "nav.dashboard" as const },
  { hash: "calculator", key: "nav.calculator" as const },
] as const;

export const Header = () => {
  const { t, language, setLanguage } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const aboutPath = getAboutPath(language);
  const carriersPath = getCarriersPath(language);
  const distributorsPath = getFoodDistributorsPath(language);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSectionClick = (e: React.MouseEvent, id: string) => {
    if (isHome) {
      e.preventDefault();
      scrollTo(id);
    }
    setMobileOpen(false);
  };

  const openCalendly = () => window.open(CALENDLY_URL, "_blank");
  const openAudit = () => {
    if (isHome) {
      scrollTo("whitepaper");
      return;
    }
    navigate("/#whitepaper");
  };

  const navContent = (
    <>
      {navLinks.map(({ hash, key }) => (
        <Link
          key={hash}
          to={`/#${hash}`}
          className="hover:text-foreground transition-colors"
          onClick={(e) => handleSectionClick(e, hash)}
        >
          {t(key)}
        </Link>
      ))}
      <Link
        to={carriersPath}
        className="hover:text-foreground transition-colors"
        onClick={() => setMobileOpen(false)}
      >
        {t("nav.carriers")}
      </Link>
      <Link
        to={distributorsPath}
        className="hover:text-foreground transition-colors"
        onClick={() => setMobileOpen(false)}
      >
        {t("nav.distributors")}
      </Link>
      <Link
        to={aboutPath}
        className="hover:text-foreground transition-colors"
        onClick={() => setMobileOpen(false)}
      >
        {t("nav.about")}
      </Link>
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="section-full-inner flex h-14 md:h-16 items-center justify-between gap-4 min-w-0">
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden shrink-0 rounded-md"
              aria-label={t("nav.menu")}
            >
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[min(100vw-2rem,20rem)] flex flex-col">
            <SheetHeader>
              <SheetTitle className="text-left">{t("nav.menu")}</SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-4 mt-6 text-base font-medium text-muted-foreground">
              {navLinks.map(({ hash, key }) => (
                <Link
                  key={hash}
                  to={`/#${hash}`}
                  className="hover:text-foreground transition-colors py-2"
                  onClick={(e) => handleSectionClick(e, hash)}
                >
                  {t(key)}
                </Link>
              ))}
              <Link
                to={carriersPath}
                className="hover:text-foreground transition-colors py-2"
                onClick={() => setMobileOpen(false)}
              >
                {t("nav.carriers")}
              </Link>
              <Link
                to={distributorsPath}
                className="hover:text-foreground transition-colors py-2"
                onClick={() => setMobileOpen(false)}
              >
                {t("nav.distributors")}
              </Link>
              <Link
                to={aboutPath}
                className="hover:text-foreground transition-colors py-2"
                onClick={() => setMobileOpen(false)}
              >
                {t("nav.about")}
              </Link>
            </nav>
            <div className="mt-auto pt-6 flex flex-col gap-2 border-t border-border">
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-center"
                onClick={() => {
                  openAudit();
                  setMobileOpen(false);
                }}
              >
                {t("cta.audit")}
              </Button>
              <Button
                size="sm"
                className="w-full justify-center bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                onClick={() => {
                  openCalendly();
                  setMobileOpen(false);
                }}
              >
                {t("cta.demo")}
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-center"
                onClick={() => {
                  setLanguage(language === "en" ? "fr" : "en");
                  setMobileOpen(false);
                }}
              >
                {t("lang.switch")}
              </Button>
            </div>
          </SheetContent>
        </Sheet>

        <Link to="/" className="flex items-center shrink-0 md:mr-0 -mr-2">
          <img src="/logoprocol-home.png" alt="Procol" className="h-8 md:h-9 w-auto max-h-10" />
        </Link>

        <nav className="hidden lg:flex items-center gap-5 text-sm font-medium text-muted-foreground">
          {navContent}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant="outline"
            size="sm"
            className="hidden sm:inline-flex border-border bg-muted/50 hover:bg-muted"
            onClick={openAudit}
          >
            {t("cta.audit")}
          </Button>
          <Button
            size="sm"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            onClick={openCalendly}
          >
            {t("cta.demo")}
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="font-semibold border-border bg-card"
            onClick={() => setLanguage(language === "en" ? "fr" : "en")}
          >
            {t("lang.switch")}
          </Button>
        </div>
      </div>
    </header>
  );
};
