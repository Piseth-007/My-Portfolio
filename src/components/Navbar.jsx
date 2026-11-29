import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { PERSONAL_INFO } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'ABOUT', href: '#about', id: 'about' },
  { label: 'JOURNEY', href: '#journey', id: 'journey' },
  { label: 'WORK', href: '#work', id: 'work' },
  { label: 'CERTIFICATES', href: '#certificates', id: 'certificates' },
  { label: 'CONTACT', href: '#contact', id: 'contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('');
  const [hoveredNav, setHoveredNav] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + 240;
      if (window.scrollY < 320) {
        setActiveSection('');
        return;
      }

      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToId = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    if (href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#DDE3E2] bg-[#F4F6F5]/90 backdrop-blur-md'
          : 'border-b border-[#DDE3E2]/70 bg-[#F4F6F5]/65 backdrop-blur-[2px]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 md:h-[72px] md:px-12">
        {/* Top-left: PISETH. / FULL STACK DEVELOPER */}
        <a
          href="#top"
          onClick={(e) => scrollToId(e, '#top')}
          className="group flex items-baseline gap-2.5 focus:outline-none"
        >
          <span className="font-display text-2xl font-extrabold tracking-tight text-[#101214] transition-colors group-hover:text-[#00BCD4]">
            {PERSONAL_INFO.brandMark}
          </span>
          <span className="font-mono-tech hidden text-[10px] tracking-[0.2em] text-[#929A9C] uppercase sm:inline-block">
            / {PERSONAL_INFO.role}
          </span>
        </a>

        {/* Center: ABOUT / JOURNEY / WORK / CERTIFICATES / CONTACT */}
        <nav
          aria-label="Primary Navigation"
          onMouseLeave={() => setHoveredNav(null)}
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isCurrent = (hoveredNav || activeSection) === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => scrollToId(e, item.href)}
                onMouseEnter={() => setHoveredNav(item.id)}
                className={`font-mono-tech relative px-3.5 py-2 text-[11px] font-medium tracking-[0.18em] uppercase transition-colors duration-200 ${
                  activeSection === item.id
                    ? 'text-[#101214]'
                    : 'text-[#929A9C] hover:text-[#101214]'
                }`}
              >
                {item.label}
                {isCurrent && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute right-3.5 bottom-0.5 left-3.5 h-[1.5px] bg-[#00BCD4]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Top-right: [ HIRE ME -> ] */}
        <div className="hidden items-center lg:flex">
          <MagneticButton
            as="a"
            href="#contact"
            onClick={(e) => scrollToId(e, '#contact')}
            className="font-mono-tech group inline-flex items-center gap-2 border border-[#101214] bg-[#101214] px-4 py-2 text-[11px] font-medium tracking-[0.18em] text-[#F4F6F5] uppercase transition-colors duration-300 hover:border-[#00BCD4] hover:bg-[#00BCD4] hover:text-[#101214]"
          >
            <span>[ HIRE ME</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            <span>]</span>
          </MagneticButton>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="flex h-10 w-10 items-center justify-center border border-[#DDE3E2] bg-[#F4F6F5] text-[#101214] transition-colors hover:border-[#00BCD4] lg:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-[#DDE3E2] bg-[#F4F6F5] lg:hidden"
          >
            <div className="flex flex-col divide-y divide-[#DDE3E2] px-6 py-4">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => scrollToId(e, item.href)}
                  className="font-mono-tech flex items-center justify-between py-3.5 text-xs tracking-[0.2em] text-[#101214] uppercase transition-colors hover:text-[#00BCD4]"
                >
                  <span>{item.label}</span>
                  <span className="text-[10px] text-[#929A9C]">0{idx + 1}</span>
                </a>
              ))}
              <div className="pt-4">
                <a
                  href="#contact"
                  onClick={(e) => scrollToId(e, '#contact')}
                  className="font-mono-tech flex w-full items-center justify-center gap-2 bg-[#101214] py-3.5 text-xs font-medium tracking-[0.2em] text-[#F4F6F5] uppercase transition-colors hover:bg-[#00BCD4] hover:text-[#101214]"
                >
                  <span>[ HIRE ME → ]</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
