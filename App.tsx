import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { HelmetProvider } from "react-helmet-async";
import { PageTransition } from "@/components/PageTransition";
import Index from "./pages/Index";
import About from "./pages/About";
import FAQs from "./pages/FAQs";
import MissedCallTextBack from "./pages/solutions/MissedCallTextBack";
import MissedCallOnboarding from "./pages/solutions/MissedCallOnboarding";
// import AIReceptionist from "./pages/solutions/AIReceptionist"; // Hidden temporarily
import CustomAutomations from "./pages/solutions/CustomAutomations";
import WebsiteDesign from "./pages/solutions/WebsiteDesign";
import TermsOfService from "./pages/TermsOfService";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Index /></PageTransition>} />
        <Route path="/about" element={<PageTransition><About /></PageTransition>} />
        <Route path="/faqs" element={<PageTransition><FAQs /></PageTransition>} />
        <Route path="/solutions/missed-call-text-back" element={<PageTransition><MissedCallTextBack /></PageTransition>} />
        <Route path="/solutions/missed-call-text-back/onboarding" element={<PageTransition><MissedCallOnboarding /></PageTransition>} />
        {/* <Route path="/solutions/ai-receptionist" element={<PageTransition><AIReceptionist /></PageTransition>} /> */}
        <Route path="/solutions/custom-automations" element={<PageTransition><CustomAutomations /></PageTransition>} />
        <Route path="/solutions/website-design" element={<PageTransition><WebsiteDesign /></PageTransition>} />
        <Route path="/terms-of-service" element={<PageTransition><TermsOfService /></PageTransition>} />
        <Route path="/privacy-policy" element={<PageTransition><PrivacyPolicy /></PageTransition>} />
        <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AnimatedRoutes />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
