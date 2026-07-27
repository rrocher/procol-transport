type AnalyticsValue = string | number | boolean;

type GtagFn = (
  command: "event",
  eventName: string,
  eventParams?: Record<string, AnalyticsValue>
) => void;

declare global {
  interface Window {
    gtag?: GtagFn;
  }
}

export const trackEvent = (
  eventName: string,
  eventParams: Record<string, AnalyticsValue> = {}
) => {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  window.gtag("event", eventName, eventParams);
};
