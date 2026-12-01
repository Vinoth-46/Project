import { useEffect } from 'react';
import Navbar from './components/Navbar';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ChatBot from './components/ChatBot';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import TNApprovalRules2026 from './sections/TNApprovalRules2026';
import ServicesSection from './sections/ServicesSection';
import InteractiveBuilding from './sections/InteractiveBuilding';
import TransparencySection from './sections/TransparencySection';
import ConsultationPackage from './sections/ConsultationPackage';
import ReviewsSection from './sections/ReviewsSection';
import ServiceZoneMap from './sections/ServiceZoneMap';
import FAQSection from './sections/FAQSection';
import ContactSection from './sections/ContactSection';
import Footer from './sections/Footer';
import { initAnalyticsListeners } from './lib/analytics';

function App() {
  // Track scroll-to-bottom, WhatsApp/Call clicks, and phone number copying
  useEffect(() => {
    const cleanup = initAnalyticsListeners();
    return cleanup;
  }, []);

  return (
    <div className="relative min-h-screen bg-brand-primary text-brand-text">
      {/* Navigation */}
      <Navbar />

      {/* Main Content — Conversion Funnel Order */}
      <main className="relative overflow-x-hidden">
        {/* 1. Hero */}
        <HeroSection />

        {/* 2. Trust (Credentials + Authority) */}
        <AboutSection />

        {/* 3. New 2026 TN Building Approval Rules */}
        <TNApprovalRules2026 />

        {/* 4. Services */}
        <ServicesSection />

        {/* 5. Engineering Expertise (Interactive Proof) */}
        <InteractiveBuilding />
        <TransparencySection />

        {/* 6. Packages & Pricing */}
        <ConsultationPackage />
        <ReviewsSection />

        {/* 7. Service Area Map, FAQ & Contact */}
        <ServiceZoneMap />
        <FAQSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Persistent WhatsApp Button on Every Screen */}
      <FloatingWhatsApp />

      {/* AI Civil Engineering Assistant */}
      <ChatBot />
    </div>
  );
}

export default App;
