import { useEffect } from "react";
import { getHubSpotPortalId, loadHubSpotChat } from "@/lib/hubspot";

/** Loads the HubSpot Conversations widget when VITE_HUBSPOT_PORTAL_ID is set. */
export const HubSpotChat = () => {
  useEffect(() => {
    const portalId = getHubSpotPortalId();
    if (!portalId) return;
    loadHubSpotChat(portalId);
  }, []);

  return null;
};
