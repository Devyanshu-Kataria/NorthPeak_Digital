import React from 'react';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import WorkSection from './components/WorkSection';
import PricingSection from './components/PricingSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="app-container">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Services Section */}
      <ServicesSection />

      {/* 3. Work Section (Light Grey background with Stats Cards & Client Testimonials) */}
      <WorkSection />

      {/* 4. Pricing & Investment Tiers */}
      <PricingSection />

      {/* 5. Contact / Get a Quote Section */}
      <ContactSection />

      {/* 6. Footer */}
      <Footer />
    </div>
  );
}
