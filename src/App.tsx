import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import PatientRegistration from "./pages/PatientRegistration";
import HealthDataInput from "./pages/HealthDataInput";
import DigitalTwinCreation from "./pages/DigitalTwinCreation";
import DiseasePrediction from "./pages/DiseasePrediction";
import TreatmentSimulation from "./pages/TreatmentSimulation";
import HealthRiskDashboard from "./pages/HealthRiskDashboard";
import DoctorPanel from "./pages/DoctorPanel";
import Notifications from "./pages/Notifications";
import SettingsPage from "./pages/SettingsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/register" element={<PatientRegistration />} />
          <Route path="/health-data" element={<HealthDataInput />} />
          <Route path="/digital-twin" element={<DigitalTwinCreation />} />
          <Route path="/predictions" element={<DiseasePrediction />} />
          <Route path="/treatment" element={<TreatmentSimulation />} />
          <Route path="/dashboard-view" element={<HealthRiskDashboard />} />
          <Route path="/doctor-panel" element={<DoctorPanel />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
