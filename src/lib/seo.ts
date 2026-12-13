import type { AppRoute, Language, PageKey } from "@/lib/routes";
import { SITE_ORIGIN } from "@/lib/routes";

export type PageMeta = {
  title: string;
  description: string;
  ogDescription?: string;
};

export type PageMetaCatalog = Record<Language, Record<string, PageMeta>>;

export type TranslateFn = (key: string) => string;

const ORGANIZATION = {
  "@type": "Organization",
  name: "Procol",
  legalName: "Procol Transport Inc.",
  url: SITE_ORIGIN,
  foundingDate: "1978",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Montreal",
    addressRegion: "QC",
    addressCountry: "CA",
  },
  sameAs: [
    "https://procol.qc.ca",
    "https://www.linkedin.com/in/pierre-boulay-4b818219/",
  ],
};

const escapeAttr = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const absoluteUrl = (path: string) =>
  path === "/" ? SITE_ORIGIN : `${SITE_ORIGIN}${path}`;

const getPageMeta = (
  catalog: PageMetaCatalog,
  lang: Language,
  metaKey: string
): PageMeta => catalog[lang][metaKey] ?? catalog[lang].home;

export const buildHeadTags = (
  route: AppRoute,
  catalog: PageMetaCatalog
): string => {
  const meta = getPageMeta(catalog, route.lang, route.metaKey);
  const canonical = absoluteUrl(route.path);
  const alternate = absoluteUrl(route.alternatePath);
  const frHref = route.lang === "fr" ? canonical : alternate;
  const enHref = route.lang === "en" ? canonical : alternate;
  const robots = route.indexable ? "index,follow" : "noindex,nofollow";
  const ogLocale = route.lang === "fr" ? "fr_CA" : "en_CA";
  const ogDescription = meta.ogDescription ?? meta.description;

  return [
    `<title>${escapeAttr(meta.title)}</title>`,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<link rel="canonical" href="${escapeAttr(canonical)}" />`,
    `<link rel="alternate" hreflang="fr-CA" href="${escapeAttr(frHref)}" />`,
    `<link rel="alternate" hreflang="en-CA" href="${escapeAttr(enHref)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${escapeAttr(frHref)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(ogDescription)}" />`,
    `<meta property="og:url" content="${escapeAttr(canonical)}" />`,
    `<meta property="og:locale" content="${ogLocale}" />`,
    `<meta property="og:image" content="${SITE_ORIGIN}/logoprocol-home.png" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(ogDescription)}" />`,
    `<meta name="twitter:image" content="${SITE_ORIGIN}/logoprocol-home.png" />`,
    `<meta name="theme-color" content="#007a6e" />`,
  ].join("\n    ");
};

const faqEntries = (t: TranslateFn, prefix: string, ids: number[]) =>
  ids.map((id) => ({
    "@type": "Question",
    name: t(`${prefix}.q${id}`),
    acceptedAnswer: {
      "@type": "Answer",
      text: t(`${prefix}.a${id}`),
    },
  }));

const serviceNameKeys: Partial<Record<PageKey, string>> = {
  orders: "solutionPages.orders.headline",
  deliveries: "solutionPages.deliveries.headline",
  suppliers: "solutionPages.suppliers.headline",
};

export const buildJsonLd = (route: AppRoute, t: TranslateFn): object[] => {
  const graph: object[] = [{ "@context": "https://schema.org", ...ORGANIZATION }];

  if (route.pageKey === "home") {
    graph.push({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Procol",
      url: absoluteUrl(route.path),
      inLanguage: route.lang === "fr" ? "fr-CA" : "en-CA",
      publisher: { "@id": `${SITE_ORIGIN}/#organization` },
    });
    graph.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqEntries(t, "faq", [1, 2, 3, 4, 5, 6]),
    });
  }

  if (route.pageKey === "orders" || route.pageKey === "deliveries" || route.pageKey === "suppliers") {
    const nameKey = serviceNameKeys[route.pageKey]!;
    graph.push({
      "@context": "https://schema.org",
      "@type": "Service",
      name: t(nameKey),
      description: t(`solutionPages.${route.pageKey}.intro`),
      provider: ORGANIZATION,
      areaServed: [
        { "@type": "AdministrativeArea", name: "Quebec" },
        { "@type": "Country", name: "Canada" },
      ],
      url: absoluteUrl(route.path),
    });
    graph.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqEntries(t, `solutionPages.${route.pageKey}.faq`, [1, 2, 3]),
    });
    graph.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: route.lang === "fr" ? "Accueil" : "Home",
          item: absoluteUrl(route.lang === "fr" ? "/" : "/en"),
        },
        {
          "@type": "ListItem",
          position: 2,
          name: t(nameKey),
          item: absoluteUrl(route.path),
        },
      ],
    });
  }

  return graph;
};

export const buildJsonLdScript = (route: AppRoute, t: TranslateFn): string =>
  buildJsonLd(route, t)
    .map(
      (item) =>
        `<script type="application/ld+json">${JSON.stringify(item).replace(
          /</g,
          "\\u003c"
        )}</script>`
    )
    .join("\n    ");

export const buildHead = (route: AppRoute, catalog: PageMetaCatalog, t: TranslateFn) =>
  `${buildHeadTags(route, catalog)}\n    ${buildJsonLdScript(route, t)}`;

const setOrCreateMeta = (attr: "name" | "property", key: string, content: string) => {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const setOrCreateLink = (rel: string, href: string, hreflang?: string) => {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    if (hreflang) el.setAttribute("hreflang", hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
};

export const syncClientDocumentMeta = (
  route: AppRoute,
  catalog: PageMetaCatalog
) => {
  const meta = getPageMeta(catalog, route.lang, route.metaKey);
  const canonical = absoluteUrl(route.path);
  const alternate = absoluteUrl(route.alternatePath);
  const frHref = route.lang === "fr" ? canonical : alternate;
  const enHref = route.lang === "en" ? canonical : alternate;

  document.documentElement.lang = route.lang;
  document.title = meta.title;
  setOrCreateMeta("name", "description", meta.description);
  setOrCreateMeta("name", "robots", route.indexable ? "index,follow" : "noindex,nofollow");
  setOrCreateMeta("property", "og:title", meta.title);
  setOrCreateMeta("property", "og:description", meta.ogDescription ?? meta.description);
  setOrCreateMeta("property", "og:url", canonical);
  setOrCreateMeta("property", "og:locale", route.lang === "fr" ? "fr_CA" : "en_CA");
  setOrCreateMeta("name", "theme-color", "#007a6e");
  setOrCreateLink("canonical", canonical);
  setOrCreateLink("alternate", frHref, "fr-CA");
  setOrCreateLink("alternate", enHref, "en-CA");
  setOrCreateLink("alternate", frHref, "x-default");
};
