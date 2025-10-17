import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { useEffect } from "react";
import { useAuth } from "./contexts/AuthContext";
import { currentUser } from "./data/mockData";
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

// Auto-login component to set mock user
const AutoLogin = () => {
  const { login, user } = useAuth();

  useEffect(() => {
    // Auto-login with mock user if not already logged in
    if (!user) {
      login(
        {
          id: String(currentUser.id),
          name: currentUser.full_name,
          email: currentUser.email,
          picture: currentUser.avatar_url || '',
        },
        'mock-token-for-demo'
      );
    }
  }, [login, user]);

  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <AutoLogin />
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
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
