import React, { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import BackgroundLines from './components/BackgroundLines';
import CustomCursor from './components/CustomCursor';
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
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="relative min-h-screen bg-[#F4F6F5] text-[#101214]">
      {/* Top Viewport Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0%' }}
        className="fixed top-0 right-0 left-0 z-[60] h-[2px] bg-[#00BCD4]"
      />

      {/* Custom Precision Reticle & Scratch Brush Cursor */}
      <CustomCursor />

      {/* Subtle Animated Marching-Squares Topographic Contour Background */}
      <BackgroundLines />

      {/* Fixed Editorial Navigation */}
      <Navbar />

      {/* Main Portfolio Sections */}
      <main>
        <HeroSection onOpenCv={() => setCvOpen(true)} />
        <AboutSection />
        <JourneySection />
        <ProjectsSection />
        <CertificatesSection />
        <ContactSection />
      </main>

      {/* Dark Architectural Footer */}
      <Footer />

      {/* Interactive Curriculum Vitae Sheet & Download Modal */}
      <CvModal isOpen={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
