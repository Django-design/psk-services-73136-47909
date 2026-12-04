import type { ReactNode } from "react";
import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import Countries from "./pages/Countries";
import CountryPage from "./pages/CountryPage";
import Employers from "./pages/Employers";
import About from "./pages/About";
import Contact from "./pages/Contact";
import AccountingOutsourcing from "./pages/AccountingOutsourcing";
import OutsourcingMarket from "./pages/OutsourcingMarket";
import PayrollNepal from "./pages/PayrollNepal";
import Blog from "./pages/Blog";
import BlogDetail from "./pages/BlogDetail";
import Careers from "./pages/Careers";
import References from "./pages/References";
import Booking from "./pages/Booking";
import AdminAppointments from "./pages/AdminAppointments";
import AdminVacancies from "./pages/AdminVacancies";
import Auth from "./pages/Auth";
import NotFound from "./pages/NotFound";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const queryClient = new QueryClient();

// Old /hire-for-<country> URLs now redirect to the new country pages.
const legacyHireSlugs = ["romania", "croatia", "cyprus", "uae", "qatar"];

// Careers, booking, admin and auth keep their original dark portal styling.
const LegacyShell = ({ children }: { children: ReactNode }) => (
  <div className="legacy-dark min-h-screen">{children}</div>
);

// Scroll to top on route change unless the URL targets an in-page anchor.
const ScrollManager = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollManager />
        <Navbar />
        <main className="min-h-screen">
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/employers" element={<Employers />} />
            <Route path="/countries" element={<Countries />} />
            <Route path="/countries/:slug" element={<CountryPage />} />
            <Route path="/accounting-outsourcing" element={<AccountingOutsourcing />} />
            <Route path="/accounting-outsourcing/:market" element={<OutsourcingMarket />} />
            <Route path="/payroll-nepal" element={<PayrollNepal />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />

            <Route path="/services" element={<Navigate to="/employers" replace />} />
            {legacyHireSlugs.map((s) => (
              <Route key={s} path={`/hire-for-${s}`} element={<Navigate to={`/countries/${s}`} replace />} />
            ))}

            <Route path="/careers" element={<LegacyShell><Careers /></LegacyShell>} />
            <Route path="/references" element={<LegacyShell><References /></LegacyShell>} />
            <Route path="/booking" element={<LegacyShell><Booking /></LegacyShell>} />
            <Route path="/auth" element={<LegacyShell><Auth /></LegacyShell>} />
            <Route path="/admin/appointments" element={<LegacyShell><AdminAppointments /></LegacyShell>} />
            <Route path="/admin/vacancies" element={<LegacyShell><AdminVacancies /></LegacyShell>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
