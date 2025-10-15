import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";
import ListSpace from "./pages/ListSpace";
import Explore from "./pages/Explore";
import ListingDetail from "./pages/ListingDetail";
import UserProfile from "./pages/UserProfile";
import Account from "./pages/Account";
import Inbox from "./pages/Inbox";
import Contact from "./pages/Contact";
import About from "./pages/About";
import TermsOfService from "./pages/TermsOfService";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
<Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/list-your-space" element={<ListSpace />} />
        <Route path="/listing/:id" element={<ListingDetail />} />
        <Route path="/profile/:userId" element={<UserProfile />} />
        <Route path="/account" element={<Account />} />
        <Route path="/inbox" element={<Inbox />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
