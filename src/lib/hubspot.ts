import { trackEvent } from "@/lib/analytics";

declare global {
  interface Window {
    HubSpotConversations?: {
      on: (event: string, callback: (...args: unknown[]) => void) => void;
      widget?: { open: () => void; close: () => void };
    };
    hsConversationsSettings?: {
      loadImmediately?: boolean;
    };
    hsConversationsOnReady?: Array<() => void>;
  }
}

const SCRIPT_ID = "hs-script-loader";

export const getHubSpotPortalId = (): string =>
  (import.meta.env.VITE_HUBSPOT_PORTAL_ID as string | undefined)?.trim() ?? "";

/** HubSpot regional host, e.g. js-eu1.hs-scripts.com for EU portals. */
export const getHubSpotScriptHost = (): string =>
  (import.meta.env.VITE_HUBSPOT_SCRIPT_HOST as string | undefined)?.trim() ||
  "js.hs-scripts.com";

export const loadHubSpotChat = (portalId: string) => {
  if (typeof document === "undefined" || !portalId) return;
  if (document.getElementById(SCRIPT_ID)) return;

  window.hsConversationsSettings = {
    loadImmediately: true,
  };

  const previousReady = window.hsConversationsOnReady ?? [];
  window.hsConversationsOnReady = [
    ...previousReady,
    () => {
      window.HubSpotConversations?.on("conversationStarted", () => {
        trackEvent("chat_started", { source: "hubspot" });
      });
    },
  ];

  const host = getHubSpotScriptHost();
  const script = document.createElement("script");
  script.id = SCRIPT_ID;
  script.type = "text/javascript";
  script.async = true;
  script.defer = true;
  script.src = `https://${host}/${portalId}.js`;
  document.body.appendChild(script);
};
