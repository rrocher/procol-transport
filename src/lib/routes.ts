export type Language = "en" | "fr";

export type PageKey =
  | "home"
  | "about"
  | "carriers"
  | "distributors"
  | "producers"
  | "privacy"
  | "terms"
  | "support"
  | "thankYou"
  | "orders"
  | "deliveries"
  | "suppliers"
  | "notFound";

export type AppRoute = {
  path: string;
  lang: Language;
  alternatePath: string;
  pageKey: PageKey;
  metaKey: string;
  indexable: boolean;
};

const pair = (
  frPath: string,
  enPath: string,
  pageKey: PageKey,
  metaKey: string,
  indexable = true
): [AppRoute, AppRoute] => [
  {
    path: frPath,
    lang: "fr",
    alternatePath: enPath,
    pageKey,
    metaKey,
    indexable,
  },
  {
    path: enPath,
    lang: "en",
    alternatePath: frPath,
    pageKey,
    metaKey,
    indexable,
  },
];

export const APP_ROUTES: AppRoute[] = [
  ...pair("/", "/en", "home", "home"),
  ...pair("/a-propos", "/about", "about", "about"),
  ...pair("/transporteurs", "/carriers", "carriers", "carriers"),
  ...pair(
    "/distributeurs-alimentaires",
    "/food-distributors",
    "distributors",
    "distributors"
  ),
  ...pair("/producteurs", "/producers", "producers", "producers"),
  ...pair("/confidentialite", "/privacy", "privacy", "privacy"),
  ...pair("/conditions", "/terms", "terms", "terms"),
  ...pair("/soutien", "/support", "support", "support"),
  ...pair("/merci", "/thank-you", "thankYou", "thankYou", false),
  ...pair(
    "/automatisation-commandes",
    "/order-automation",
    "orders",
    "orders"
  ),
  ...pair(
    "/automatisation-livraisons",
    "/delivery-automation",
    "deliveries",
    "deliveries"
  ),
  ...pair(
    "/automatisation-factures-fournisseurs",
    "/supplier-invoice-automation",
    "suppliers",
    "suppliers"
  ),
];

export const REDIRECT_ROUTES: { from: string; to: string }[] = [
  { from: "/team", to: "/about" },
  { from: "/equipe", to: "/a-propos" },
  { from: "/eula", to: "/terms" },
];

export const SITE_ORIGIN = "https://procoltransport.com";

export const getRouteByPath = (pathname: string): AppRoute | undefined => {
  const normalized = pathname.replace(/\/$/, "") || "/";
  return APP_ROUTES.find((route) => route.path === normalized);
};

export const getLanguageFromPath = (pathname: string): Language =>
  getRouteByPath(pathname)?.lang ?? "fr";

export const getHomePath = (language: Language) => (language === "fr" ? "/" : "/en");

export const getOrdersPath = (language: string) =>
  language === "fr" ? "/automatisation-commandes" : "/order-automation";

export const getDeliveriesPath = (language: string) =>
  language === "fr" ? "/automatisation-livraisons" : "/delivery-automation";

export const getSuppliersPath = (language: string) =>
  language === "fr"
    ? "/automatisation-factures-fournisseurs"
    : "/supplier-invoice-automation";

export const getPrivacyPath = (language: string) =>
  language === "fr" ? "/confidentialite" : "/privacy";

export const getTermsPath = (language: string) =>
  language === "fr" ? "/conditions" : "/terms";

export const getIndexableRoutes = () => APP_ROUTES.filter((route) => route.indexable);
