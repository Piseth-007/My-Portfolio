import React, { useState } from 'react';
import { motion } from 'framer-motion';
import PageLoader from './components/PageLoader';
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
  const [isLoading, setIsLoading] = useState(true);
  const [cvOpen, setCvOpen] = useState(false);
  const isReady = !isLoading;

  return (
    <div className="relative min-h-screen bg-[#F4F6F5] text-[#101214]">
      <PageLoader isLoading={isLoading} onComplete={() => setIsLoading(false)} />

      <InteractiveBackground />

      <Navbar isReady={isReady} onOpenCv={() => setCvOpen(true)} />

      {/* Cinematic Slow-Motion Settle Wrapper */}
      <motion.div
        initial={{ opacity: 0, scale: 1.03, filter: 'blur(6px)' }}
        animate={
          isReady
            ? {
                opacity: 1,
                scale: 1,
                filter: 'blur(0px)',
                transitionEnd: { filter: 'none', transform: 'none' },
              }
            : { opacity: 0, scale: 1.03, filter: 'blur(6px)' }
        }
        transition={{ duration: 1.75, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: '50% 25%' }}
      >
        <main className="relative z-10">
          <HeroSection isReady={isReady} onOpenCv={() => setCvOpen(true)} />
          <AboutSection />
          <JourneySection />
          <ProjectsSection />
          <CertificatesSection />
          <ContactSection onOpenCv={() => setCvOpen(true)} />
        </main>

        <Footer />
      </motion.div>

      <CvModal isOpen={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
