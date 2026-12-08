import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Events from "./pages/Events";
import DeadlinesPage from "./pages/DeadlinesPage";
import NewsPage from "./pages/NewsPage";
import ResourcesPage from "./pages/ResourcesPage";
import AllEvents from "./pages/AllEvents";
import DirectoryPage from "./pages/DirectoryPage";

import LearningPage from "./pages/LearningPage";
import FractionalPage from "./pages/FractionalPage";
import Admin from "./pages/Admin";
import EarlyAccess from "./pages/EarlyAccess";
import StartupShowcase from "./pages/StartupShowcase";
import FeedbackPage from "./pages/FeedbackPage";
import SponsorshipPage from "./pages/SponsorshipPage";
import Groups from "./pages/Groups";
import NotFound from "./pages/NotFound";
import IntelligencePage from "./pages/IntelligencePage";
import LayoffPlaybookPage from "./pages/LayoffPlaybookPage";
import WomenInTechPage from "./pages/WomenInTechPage";
import VoidPage from "./pages/VoidPage";
import VoidAdminPage from "./pages/VoidAdminPage";
import CoffeeMentorPage from "./pages/CoffeeMentorPage";
import GhcSeattlePage from "./pages/GhcSeattlePage";
import GhcModeratorPage from "./pages/GhcModeratorPage";
import CoffeePage from "./pages/CoffeePage";
import CoffeePaperPage from "./pages/CoffeePaperPage";
import PersonCardPage from "./pages/PersonCardPage";
import VouchPage from "./pages/VouchPage";
import CheckinPage from "./pages/CheckinPage";
import CoffeeAdminPage from "./pages/CoffeeAdminPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Events />} />
          <Route path="/deadlines" element={<DeadlinesPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/events" element={<AllEvents />} />
          
          <Route path="/learning" element={<LearningPage />} />
          <Route path="/directory" element={<DirectoryPage />} />
          <Route path="/fractional" element={<FractionalPage />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/void" element={<VoidPage />} />
          <Route path="/void/admin" element={<VoidAdminPage />} />
          <Route path="/early-access" element={<EarlyAccess />} />
          <Route path="/showcase" element={<StartupShowcase />} />
          <Route path="/feedback" element={<FeedbackPage />} />
          <Route path="/sponsorship" element={<SponsorshipPage />} />
          <Route path="/wit" element={<WomenInTechPage />} />
          <Route path="/women-in-tech" element={<Navigate to="/wit" replace />} />
          <Route path="/plan-event" element={<Navigate to="/intelligence?tab=plan" replace />} />
          <Route path="/groups" element={<Groups />} />
          <Route path="/layoff-playbook" element={<LayoffPlaybookPage />} />
          <Route path="/intelligence" element={<IntelligencePage />} />
          <Route path="/coffee" element={<CoffeePage />} />
          <Route path="/coffee/mentor" element={<CoffeeMentorPage />} />
          <Route path="/coffee/paper" element={<CoffeePaperPage />} />
          <Route path="/fair" element={<Navigate to="/groups" replace />} />
          <Route path="/fair/*" element={<Navigate to="/groups" replace />} />
          <Route path="/ghcseattle" element={<GhcSeattlePage />} />
          <Route path="/ghcseattle/moderator" element={<GhcModeratorPage />} />
          <Route path="/p/:shortId" element={<PersonCardPage />} />
          <Route path="/vouch/:token" element={<VouchPage />} />
          <Route path="/checkin/:token" element={<CheckinPage />} />
          <Route path="/admin/coffee" element={<CoffeeAdminPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
