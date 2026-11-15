import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter as Router, Navigate, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Tools from "./pages/Tools";
import Education from "./pages/Education";
import Emergence from "./pages/Emergence";
import AaddCampaign from "./pages/AaddCampaign";
import Join from "./pages/Join";
import ToolsAdmin from './pages/ToolsAdmin';
import AdminLayout from './layouts/AdminLayout';
import ApplicationsAdmin from './pages/admin/applications';

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <Router>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="tools">
            <Route index element={<Tools />} />
            <Route path="admin" element={<ToolsAdmin />} />
          </Route>
          <Route path="/education" element={<Education />} />
          <Route path="/emergence" element={<Emergence />} />
          <Route path="/aadd" element={<AaddCampaign />} />
          <Route path="/join" element={<Join />} />
          <Route path="/services/modernize" element={<Navigate to="/tools" replace />} />
          <Route path="/services/automation" element={<Navigate to="/tools" replace />} />
          <Route path="/services/ai-development" element={<Navigate to="/tools" replace />} />
          <Route path="/services/data-science" element={<Navigate to="/tools" replace />} />
          <Route path="/admin" element={
            <AdminLayout>
              <ApplicationsAdmin />
            </AdminLayout>
          } />
        </Routes>
      </Router>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
