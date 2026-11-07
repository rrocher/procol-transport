import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Routes, Route, useLocation } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Index from "./pages/Index";
import About from "./pages/About";
import Carriers from "./pages/Carriers";
import FoodDistributors from "./pages/FoodDistributors";
import Producers from "./pages/Producers";
import ThankYou from "./pages/ThankYou";
import NotFound from "./pages/NotFound";
import LegalPage from "./pages/LegalPage";

const queryClient = new QueryClient();

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return;
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <LanguageProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Index />} />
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
            <Route path="/thank-you" element={<ThankYou />} />
            <Route path="/merci" element={<ThankYou />} />
            <Route path="/privacy" element={<LegalPage kind="privacy" />} />
            <Route path="/confidentialite" element={<LegalPage kind="privacy" />} />
            <Route path="/terms" element={<LegalPage kind="terms" />} />
            <Route path="/eula" element={<LegalPage kind="terms" />} />
            <Route path="/conditions" element={<LegalPage kind="terms" />} />
            <Route path="/support" element={<LegalPage kind="support" />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
