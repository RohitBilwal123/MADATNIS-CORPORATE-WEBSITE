
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import SEOManager from "./components/SEOManager";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Solutions from "./pages/Solutions";
import Team from "./pages/Team";
import GreenInitiative from "./pages/GreenInitiative";
import Documents from "./pages/Documents";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";
import Legal from "./pages/Legal";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <BrowserRouter>
      <SEOManager />
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/team" element={<Team />} />
        <Route
          path="/green-initiative"
          element={<GreenInitiative />}
        />
        <Route path="/documents" element={<Documents />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/privacy"
          element={<Legal type="privacy" />}
        />
        <Route
          path="/terms"
          element={<Legal type="terms" />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
