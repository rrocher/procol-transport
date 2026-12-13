import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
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
  getDeliveriesPath,
  getFoodDistributorsPath,
  getHomePath,
  getOrdersPath,
  getProducersPath,
  getSuppliersPath,
} from "@/lib/constants";
import { openDemoCta } from "@/lib/demoCta";
import { getRouteByPath } from "@/lib/routes";
import { ChevronDown, Menu } from "lucide-react";

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

const linkClass =
  "inline-flex h-full items-center whitespace-nowrap leading-none text-foreground underline-offset-4 hover:text-primary hover:underline transition-colors";

const mobileLinkClass =
  "py-2 text-foreground underline-offset-4 hover:text-primary hover:underline transition-colors";

export const Header = () => {
  const { t, language } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const homePath = getHomePath(language);
  const isHome = location.pathname === "/" || location.pathname === "/en";
  const aboutPath = getAboutPath(language);
  const [mobileOpen, setMobileOpen] = useState(false);

  const solutionLinks = [
    { to: getOrdersPath(language), key: "solutions.orders.title" },
    { to: getDeliveriesPath(language), key: "solutions.deliveries.title" },
    { to: getSuppliersPath(language), key: "solutions.suppliers.title" },
  ];

  const segments = [
    { to: getFoodDistributorsPath(language), label: t("nav.distributors") },
    { to: getProducersPath(language), label: t("nav.producers") },
    { to: getCarriersPath(language), label: t("nav.carriers") },
  ];

  const handleIntegrationsClick = (e: React.MouseEvent) => {
    if (isHome) {
      e.preventDefault();
      scrollTo("integrations");
    }
    setMobileOpen(false);
  };

  const bookDemo = () => {
    setMobileOpen(false);
    openDemoCta({ location: "header" });
  };

  const switchLanguage = () => {
    const route = getRouteByPath(location.pathname);
    const nextPath = route?.alternatePath ?? (language === "fr" ? "/en" : "/");
    navigate(`${nextPath}${location.hash}`);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background">
      <div className="section-full-inner flex h-16 items-stretch gap-3 xl:gap-8">
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="xl:hidden shrink-0 self-center rounded-md"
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
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {t("nav.solutions")}
              </p>
              {solutionLinks.map(({ to, key }) => (
                <Link
                  key={to}
                  to={to}
                  className={`${mobileLinkClass} pl-3`}
                  onClick={() => setMobileOpen(false)}
                >
                  {t(key)}
                </Link>
              ))}
              <p className="pt-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {t("nav.industries")}
              </p>
              {segments.map((segment) => (
                <Link
                  key={segment.to}
                  to={segment.to}
                  className={`${mobileLinkClass} pl-3`}
                  onClick={() => setMobileOpen(false)}
                >
                  {segment.label}
                </Link>
              ))}
              <Link
                to={`${homePath}#integrations`}
                className={`${mobileLinkClass} pt-4`}
                onClick={handleIntegrationsClick}
              >
                {t("nav.integrations")}
              </Link>
              <Link to={aboutPath} className={mobileLinkClass} onClick={() => setMobileOpen(false)}>
                {t("nav.about")}
              </Link>
            </nav>
            <div className="mt-auto pt-6 flex flex-col gap-2 border-t border-border">
              <Button
                size="sm"
                className="w-full justify-center bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                onClick={bookDemo}
              >
                {t("cta.bookDemo")}
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-center"
                onClick={switchLanguage}
              >
                {t("lang.switch")}
              </Button>
            </div>
          </SheetContent>
        </Sheet>

        <Link to={homePath} className="flex items-center self-center shrink-0">
          <img src="/logoprocol-home.png" alt="Procol" className="h-11 w-auto" />
        </Link>

        <nav className="hidden items-stretch gap-7 text-sm font-medium leading-none text-foreground xl:flex">
          <DropdownMenu>
            <DropdownMenuTrigger className={`${linkClass} gap-1 outline-none`}>
              {t("nav.solutions")}
              <ChevronDown className="h-4 w-4" aria-hidden />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="min-w-64">
              <DropdownMenuLabel>{t("nav.byNeed")}</DropdownMenuLabel>
              {solutionLinks.map(({ to, key }) => (
                <DropdownMenuItem key={to} asChild>
                  <Link to={to}>{t(key)}</Link>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuLabel>{t("nav.industries")}</DropdownMenuLabel>
              {segments.map((segment) => (
                <DropdownMenuItem key={segment.to} asChild>
                  <Link to={segment.to}>{segment.label}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Link
            to={`${homePath}#integrations`}
            className={linkClass}
            onClick={handleIntegrationsClick}
          >
            {t("nav.integrations")}
          </Link>
          <Link to={aboutPath} className={linkClass}>
            {t("nav.about")}
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-2 shrink-0 self-center">
          <Button
            size="sm"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-3 sm:px-4"
            onClick={bookDemo}
          >
            <span className="sm:hidden">{t("cta.demoShort")}</span>
            <span className="hidden sm:inline">{t("cta.bookDemo")}</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="font-semibold border-border bg-card"
            onClick={switchLanguage}
          >
            {t("lang.switch")}
          </Button>
        </div>
      </div>
    </header>
  );
};
