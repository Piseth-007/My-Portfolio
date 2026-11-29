import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/12 bg-[#111416] text-[#F4F6F5]">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-6 px-6 py-8 sm:flex-row md:px-12">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <div className="flex items-baseline gap-2.5">
            <span className="font-display text-xl font-extrabold tracking-tight text-white">
              {PERSONAL_INFO.brandMark}
            </span>
            <span className="font-mono-tech text-[10px] tracking-[0.2em] text-white/45 uppercase">
              © {new Date().getFullYear()} {PERSONAL_INFO.fullName}
            </span>
          </div>
          <span className="font-mono-tech text-[10px] tracking-[0.16em] text-white/40 uppercase">
            {PERSONAL_INFO.location} · {PERSONAL_INFO.coordinates}
          </span>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="font-mono-tech group inline-flex items-center gap-2 border border-white/15 bg-white/[0.03] px-4 py-2 text-[10px] tracking-[0.2em] text-white/75 uppercase transition-colors hover:border-[#00BCD4] hover:text-[#00BCD4]"
        >
          <span>BACK TO TOP</span>
          <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  );
}
