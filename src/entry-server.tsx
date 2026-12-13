import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PAGE_META, translate } from "@/contexts/LanguageContext";
import { AppShell } from "./AppShell";
import {
  APP_ROUTES,
  REDIRECT_ROUTES,
  SITE_ORIGIN,
  getRouteByPath,
  type AppRoute,
} from "@/lib/routes";
import { buildHead } from "@/lib/seo";

export { APP_ROUTES, REDIRECT_ROUTES, SITE_ORIGIN };

export type RenderResult = {
  html: string;
  head: string;
  lang: string;
  route?: AppRoute;
};

export function render(url: string): RenderResult {
  const pathname = url.split("?")[0] || "/";
  const route = getRouteByPath(pathname);
  const lang = route?.lang ?? "fr";
  const queryClient = new QueryClient();

  const html = renderToString(
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <StaticRouter location={url}>
          <AppShell />
        </StaticRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );

  const head = route
    ? buildHead(route, PAGE_META, (key) => translate(lang, key))
    : buildHead(
        {
          path: pathname,
          lang,
          alternatePath: lang === "fr" ? "/en" : "/",
          pageKey: "notFound",
          metaKey: "home",
          indexable: false,
        },
        PAGE_META,
        (key) => translate(lang, key)
      );

  return { html, head, lang, route };
}
