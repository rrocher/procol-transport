import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { LanguageFromRoute } from "@/contexts/LanguageContext";
import Index from "./pages/Index";
import About from "./pages/About";
import Carriers from "./pages/Carriers";
import FoodDistributors from "./pages/FoodDistributors";
import Producers from "./pages/Producers";
import ThankYou from "./pages/ThankYou";
import NotFound from "./pages/NotFound";
import LegalPage from "./pages/LegalPage";
import OrderAutomation from "./pages/OrderAutomation";
import DeliveryAutomation from "./pages/DeliveryAutomation";
import SupplierInvoiceAutomation from "./pages/SupplierInvoiceAutomation";

export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return;
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Index />} />
    <Route path="/en" element={<Index />} />
    <Route path="/about" element={<About />} />
    <Route path="/a-propos" element={<About />} />
    <Route path="/team" element={<Navigate to="/about" replace />} />
    <Route path="/equipe" element={<Navigate to="/a-propos" replace />} />
    <Route path="/carriers" element={<Carriers />} />
    <Route path="/transporteurs" element={<Carriers />} />
    <Route path="/food-distributors" element={<FoodDistributors />} />
    <Route path="/distributeurs-alimentaires" element={<FoodDistributors />} />
    <Route path="/producers" element={<Producers />} />
    <Route path="/producteurs" element={<Producers />} />
    <Route path="/order-automation" element={<OrderAutomation />} />
    <Route path="/automatisation-commandes" element={<OrderAutomation />} />
    <Route path="/delivery-automation" element={<DeliveryAutomation />} />
    <Route path="/automatisation-livraisons" element={<DeliveryAutomation />} />
    <Route path="/supplier-invoice-automation" element={<SupplierInvoiceAutomation />} />
    <Route path="/automatisation-factures-fournisseurs" element={<SupplierInvoiceAutomation />} />
    <Route path="/thank-you" element={<ThankYou />} />
    <Route path="/merci" element={<ThankYou />} />
    <Route path="/privacy" element={<LegalPage kind="privacy" />} />
    <Route path="/confidentialite" element={<LegalPage kind="privacy" />} />
    <Route path="/terms" element={<LegalPage kind="terms" />} />
    <Route path="/eula" element={<Navigate to="/terms" replace />} />
    <Route path="/conditions" element={<LegalPage kind="terms" />} />
    <Route path="/support" element={<LegalPage kind="support" />} />
    <Route path="/soutien" element={<LegalPage kind="support" />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export const AppShell = () => (
  <LanguageFromRoute>
    <ScrollToTop />
    <AppRoutes />
  </LanguageFromRoute>
);
