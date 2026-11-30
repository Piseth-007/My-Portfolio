import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Certificates', href: '#certificates', id: 'certificates' },
];

export default function Navbar({ isReady = true, onOpenCv }) {
  const [activeSection, setActiveSection] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 240;
      if (window.scrollY < 300) {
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
    <motion.header
      initial={{ opacity: 0, y: -32 }}
      animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: -32 }}
      transition={{ duration: 1.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-none fixed top-4 right-0 left-0 z-50 flex justify-center px-4 sm:top-5"
    >
      {/* Centered Floating Pill Navigation */}
      <div className="pointer-events-auto flex w-full max-w-fit items-center justify-between gap-5 rounded-full border border-slate-200/90 bg-white/92 py-1.5 pr-2 pl-5 shadow-[0_8px_30px_rgba(15,23,42,0.07)] backdrop-blur-md sm:gap-7 sm:pl-6">
        <a
          href="#top"
          onClick={(e) => scrollToId(e, '#top')}
          className="font-display text-base font-extrabold tracking-tight whitespace-nowrap text-[#0A1120] uppercase transition-colors hover:text-[#0E7490] sm:text-[17px]"
        >
          {PERSONAL_INFO.fullName}
        </a>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => scrollToId(e, item.href)}
              className={`text-[13px] font-medium transition-colors ${
                activeSection === item.id
                  ? 'text-[#0A1120]'
                  : 'text-slate-600 hover:text-[#0A1120]'
              }`}
            >
              {item.label}
            </a>
          ))}

          <button
            type="button"
            onClick={onOpenCv}
            className="text-[13px] font-medium text-slate-600 transition-colors hover:text-[#0A1120]"
          >
            CV
          </button>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            onClick={(e) => scrollToId(e, '#contact')}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0A1120] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0E7490]"
          >
            <span>Contact</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-[#0A1120] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Pill Card */}
      {mobileOpen && (
        <div className="pointer-events-auto absolute top-14 right-4 left-4 mx-auto max-w-sm rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-xl backdrop-blur-md md:hidden">
          <div className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => scrollToId(e, item.href)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#0A1120]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCv();
              }}
              className="rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#0A1120]"
            >
              Resume / CV
            </button>
          </div>
        </div>
      )}
    </motion.header>
  );
}
