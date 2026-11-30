import React, { useState } from 'react';
import InteractiveBackground from './components/InteractiveBackground';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import JourneySection from './components/JourneySection';
import ProjectsSection from './components/ProjectsSection';
import CertificatesSection from './components/CertificatesSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CvModal from './components/CvModal';

export default function App() {
  const [cvOpen, setCvOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#F4F6F5] text-[#101214]">
      <InteractiveBackground />

      <Navbar onOpenCv={() => setCvOpen(true)} />

      <main className="relative z-10">
        <HeroSection onOpenCv={() => setCvOpen(true)} />
        <AboutSection />
        <JourneySection />
        <ProjectsSection />
        <CertificatesSection />
        <ContactSection onOpenCv={() => setCvOpen(true)} />
      </main>

      <Footer />

      <CvModal isOpen={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
