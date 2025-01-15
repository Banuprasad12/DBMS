import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Sidebar } from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="min-h-screen flex w-full">
          <Sidebar />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/courses" element={<div className="p-8 ml-64">Courses Page</div>} />
            <Route path="/certifications" element={<div className="p-8 ml-64">Certifications Page</div>} />
            <Route path="/workshops" element={<div className="p-8 ml-64">Workshops Page</div>} />
            <Route path="/skills" element={<div className="p-8 ml-64">Skills Page</div>} />
            <Route path="/reports" element={<div className="p-8 ml-64">Reports Page</div>} />
            <Route path="/profile" element={<div className="p-8 ml-64">Profile Page</div>} />
            <Route path="/progress" element={<div className="p-8 ml-64">Progress Page</div>} />
          </Routes>
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;