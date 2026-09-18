export const CALENDLY_URL =
  import.meta.env.VITE_CALENDAR_URL || "https://calendly.com/procol-demo/30min";

export const CONTACT_EMAIL = "info@procol.qc.ca";

export const PROCOL_CORP_URL = "https://procol.qc.ca";

export const getAboutPath = (language: string) =>
  language === "fr" ? "/a-propos" : "/about";

export const getCarriersPath = (language: string) =>
  language === "fr" ? "/transporteurs" : "/carriers";

export const getFoodDistributorsPath = (language: string) =>
  language === "fr" ? "/distributeurs-alimentaires" : "/food-distributors";

/** Aggregate $ recovered this month from unbilled deliveries — update manually each month */
export const FOUND_MONEY_THIS_MONTH = 47200;

/** Assumed share of completed deliveries that never generate an invoice */
export const FOUND_MONEY_UNBILLED_RATE = 0.014;

// Lead magnet: CRM form action URL (ConvertKit, Mailchimp, etc.)
export const LEADMAGNET_FORM_ACTION =
  import.meta.env.VITE_LEADMAGNET_FORM_ACTION ||
  import.meta.env.VITE_MAILCHIMP_FORM_ACTION ||
  "";

export const LEADMAGNET_REDIRECT_BASE =
  import.meta.env.VITE_LEADMAGNET_REDIRECT_BASE || "";

/** Email field name for the CRM (Mailchimp expects "EMAIL"; others may use "email") */
export const LEADMAGNET_EMAIL_FIELD =
  import.meta.env.VITE_LEADMAGNET_EMAIL_FIELD || "EMAIL";

export const LEADMAGNET_FIRST_NAME_FIELD =
  import.meta.env.VITE_LEADMAGNET_FIRST_NAME_FIELD || "FNAME";

export const LEADMAGNET_COMPANY_FIELD =
  import.meta.env.VITE_LEADMAGNET_COMPANY_FIELD || "COMPANY";

/** Parse Mailchimp form action URL and return honeypot field name (b_{u}_{id}), or null */
export function getMailchimpHoneypotName(formAction: string): string | null {
  if (!formAction || !formAction.includes("list-manage.com")) return null;
  try {
    const url = new URL(formAction.replace(/&amp;/g, "&"));
    const u = url.searchParams.get("u");
    const id = url.searchParams.get("id");
    if (u && id) return `b_${u}_${id}`;
  } catch {
    // ignore
  }
  return null;
}

export const getThankYouPath = (lang: string) =>
  `/thank-you?lang=${lang}`;

export const WHITEPAPER_PDF_EN = "/whitepapers/procol-transport-en.pdf";
export const WHITEPAPER_PDF_FR = "/whitepapers/procol-transport-fr.pdf";
