import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  getAboutPath,
  getCarriersPath,
  getFoodDistributorsPath,
  getProducersPath,
} from "@/lib/constants";
import { ChevronDown, Menu } from "lucide-react";

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

const leadLinks = [{ hash: "how-it-works", key: "nav.dirtydata" }] as const;
const tailLinks = [
  { hash: "integrations", key: "nav.integrations" },
  { hash: "calculator", key: "nav.calculator" },
] as const;

const linkClass =
  "inline-flex h-full items-center whitespace-nowrap leading-none text-foreground underline-offset-4 hover:text-primary hover:underline transition-colors";

export const Header = () => {
  const { t, language, setLanguage } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const aboutPath = getAboutPath(language);
  const [mobileOpen, setMobileOpen] = useState(false);

  const segments = [
    { to: getFoodDistributorsPath(language), label: t("nav.distributors") },
    { to: getProducersPath(language), label: t("nav.producers") },
    { to: getCarriersPath(language), label: t("nav.carriers") },
  ];

  const handleSectionClick = (e: React.MouseEvent, id: string) => {
    if (isHome) {
      e.preventDefault();
      scrollTo(id);
    }
    setMobileOpen(false);
  };

  const openAudit = () => {
    if (isHome) {
      scrollTo("whitepaper");
      return;
    }
    navigate("/#whitepaper");
    setMobileOpen(false);
  };

  const sectionLink = (hash: string, key: "nav.dirtydata" | "nav.integrations" | "nav.calculator") => (
    <Link key={hash} to={`/#${hash}`} className={linkClass} onClick={(e) => handleSectionClick(e, hash)}>
      {t(key)}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background">
      <div className="section-full-inner flex h-16 items-stretch gap-3 xl:gap-8">
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="xl:hidden shrink-0 rounded-md"
              aria-label={t("nav.menu")}
            >
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[min(100vw-2rem,20rem)] flex flex-col">
            <SheetHeader>
              <SheetTitle className="text-left">{t("nav.menu")}</SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-1 mt-6 text-base font-medium text-foreground">
              {leadLinks.map(({ hash, key }) => (
                <Link
                  key={hash}
                  to={`/#${hash}`}
                  className="py-2 text-foreground underline-offset-4 hover:text-primary hover:underline transition-colors"
                  onClick={(e) => handleSectionClick(e, hash)}
                >
                  {t(key)}
                </Link>
              ))}
              <p className="pt-3 text-xs font-semibold uppercase tracking-wide text-foreground">
                {t("nav.solutions")}
              </p>
              {segments.map((segment) => (
                <Link
                  key={segment.to}
                  to={segment.to}
                  className="py-2 pl-3 text-foreground underline-offset-4 hover:text-primary hover:underline transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {segment.label}
                </Link>
              ))}
              {tailLinks.map(({ hash, key }) => (
                <Link
                  key={hash}
                  to={`/#${hash}`}
                  className="py-2 text-foreground underline-offset-4 hover:text-primary hover:underline transition-colors"
                  onClick={(e) => handleSectionClick(e, hash)}
                >
                  {t(key)}
                </Link>
              ))}
              <Link
                to={aboutPath}
                className="py-2 text-foreground underline-offset-4 hover:text-primary hover:underline transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {t("nav.about")}
              </Link>
            </nav>
            <div className="mt-auto pt-6 flex flex-col gap-2 border-t border-border">
              <Button
                size="sm"
                className="w-full justify-center bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                onClick={openAudit}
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

        <Link to="/" className="flex items-center self-center shrink-0">
          <img src="/logoprocol-home.png" alt="Procol" className="h-9 w-auto" />
        </Link>

        <nav className="hidden items-stretch gap-6 text-sm font-medium leading-none text-foreground xl:flex">
          {leadLinks.map(({ hash, key }) => sectionLink(hash, key))}
          <DropdownMenu>
            <DropdownMenuTrigger className={`${linkClass} gap-1 outline-none`}>
              {t("nav.solutions")}
              <ChevronDown className="h-4 w-4" aria-hidden />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              {segments.map((segment) => (
                <DropdownMenuItem key={segment.to} asChild>
                  <Link to={segment.to}>{segment.label}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          {tailLinks.map(({ hash, key }) => sectionLink(hash, key))}
          <Link to={aboutPath} className={linkClass} onClick={() => setMobileOpen(false)}>
            {t("nav.about")}
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-2 shrink-0 self-center">
          <Button
            size="sm"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-3 sm:px-4"
            onClick={openAudit}
          >
            <span className="sm:hidden">{t("cta.demoShort")}</span>
            <span className="hidden sm:inline">{t("cta.demo")}</span>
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
