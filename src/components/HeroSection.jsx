import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, ArrowRight, MapPin, FileText } from 'lucide-react';
import ScratchPortrait from './ScratchPortrait';
import MagneticButton from './MagneticButton';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function HeroSection({ onOpenCv }) {
  const [scratchProgress, setScratchProgress] = useState(0);
  const [localTime, setLocalTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Phnom_Penh',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setLocalTime(`${formatted} ICT`);
      } catch {
        setLocalTime('UTC+07:00');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollToProjects = (e) => {
    e.preventDefault();
    const el = document.getElementById('work');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.09, delayChildren: 0.1 },
    },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="top"
      className="relative z-10 flex min-h-screen flex-col justify-between border-b border-[#DDE3E2] pt-20 md:pt-24"
    >
      {/* Subtle Giant Editorial Background Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden text-center select-none"
      >
        <span className="font-display block text-[22vw] leading-none font-extrabold tracking-[-0.04em] text-[#101214]/[0.024] uppercase">
          WEB DEV
        </span>
      </div>

      {/* Main 3-Column Editorial Stage */}
      <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-10 px-6 pt-4 pb-8 md:px-12 lg:grid-cols-12 lg:gap-6 lg:pt-2">
        {/* LEFT COLUMN: Editorial Identity Typography */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-4"
        >
          {/* Developer Identifier */}
          <motion.div variants={fadeUp} className="mb-4 flex items-center gap-3">
            <span className="h-[1.5px] w-7 bg-[#00BCD4]" />
            <span className="font-mono-tech text-[11px] font-semibold tracking-[0.22em] text-[#00BCD4] uppercase">
              {PERSONAL_INFO.id}
            </span>
          </motion.div>

          {/* Monumental Bold Condensed Name */}
          <motion.h1
            variants={fadeUp}
            className="font-display text-[4.4rem] leading-[0.86] font-extrabold tracking-[-0.025em] text-[#101214] uppercase sm:text-[5.5rem] lg:text-[5.8rem] xl:text-[6.8rem]"
          >
            <span className="block">{PERSONAL_INFO.firstName}</span>
            <span className="block text-[#101214]">{PERSONAL_INFO.lastName}</span>
          </motion.h1>

          {/* Role & Location Metadata Strip */}
          <motion.div
            variants={fadeUp}
            className="mt-6 flex flex-col gap-2 border-l-2 border-[#00BCD4] pl-4"
          >
            <div className="font-mono-tech text-xs font-semibold tracking-[0.18em] text-[#101214] uppercase">
              {PERSONAL_INFO.levelLabel}
            </div>
            <div className="font-mono-tech flex items-center gap-1.5 text-[11px] tracking-[0.16em] text-[#929A9C] uppercase">
              <MapPin className="h-3 w-3 text-[#00BCD4]" />
              <span>{PERSONAL_INFO.location}</span>
            </div>
          </motion.div>

          {/* Short Editorial Introduction */}
          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-sm text-sm leading-relaxed text-[#101214]/80 sm:text-[15px]"
          >
            {PERSONAL_INFO.shortIntro}
          </motion.p>
        </motion.div>

        {/* CENTER COLUMN: Signature Scratch-to-Reveal Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
          className="order-1 flex items-end justify-center lg:order-2 lg:col-span-4"
        >
          <ScratchPortrait onProgressChange={setScratchProgress} />
        </motion.div>

        {/* RIGHT COLUMN: Technical Information Panel */}
        <motion.aside
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
          aria-label="Developer Technical Telemetry"
          className="order-3 flex flex-col justify-center lg:col-span-4 lg:pl-6 xl:pl-12"
        >
          <div className="tech-corner border border-[#DDE3E2] bg-[#F4F6F5]/85 p-5 backdrop-blur-sm sm:p-6">
            {/* Panel Header */}
            <div className="flex items-center justify-between border-b border-[#DDE3E2] pb-3.5">
              <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#929A9C] uppercase">
                SYS_TELEMETRY // 01
              </span>
              <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#101214] uppercase">
                {localTime}
              </span>
            </div>

            {/* Status & Location Rows */}
            <div className="divide-y divide-[#DDE3E2] border-b border-[#DDE3E2]">
              <div className="flex items-center justify-between py-3.5">
                <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#929A9C] uppercase">
                  STATUS
                </span>
                <span className="font-mono-tech inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-[#101214] uppercase">
                  <span className="h-2 w-2 rounded-full bg-[#00BCD4] shadow-[0_0_8px_#00BCD4]" />
                  {PERSONAL_INFO.status}
                </span>
              </div>

              <div className="flex items-center justify-between py-3.5">
                <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#929A9C] uppercase">
                  LOCATION
                </span>
                <span className="font-mono-tech text-[11px] font-medium tracking-[0.14em] text-[#101214] uppercase">
                  {PERSONAL_INFO.location}
                </span>
              </div>
            </div>

            {/* Portfolio Statistics */}
            <div className="pt-4">
              <div className="font-mono-tech mb-3 text-[10px] tracking-[0.2em] text-[#929A9C] uppercase">
                PORTFOLIO STATISTICS
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {PERSONAL_INFO.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="border border-[#DDE3E2] bg-white/50 p-3 transition-colors duration-300 hover:border-[#00BCD4]"
                  >
                    <div className="font-display text-3xl leading-none font-bold text-[#101214]">
                      {stat.isZeroPadded
                        ? `0${stat.value}`
                        : `${stat.value}${stat.suffix}`}
                    </div>
                    <div className="font-mono-tech mt-1.5 text-[9px] tracking-[0.14em] text-[#929A9C] uppercase">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Layer Readout */}
            <div className="mt-4 border-t border-[#DDE3E2] pt-3.5">
              <div className="font-mono-tech mb-1.5 flex items-center justify-between text-[9px] tracking-[0.18em] uppercase">
                <span className="text-[#929A9C]">GOLD TRAIL INTENSITY</span>
                <span className="font-semibold text-[#101214]">
                  {scratchProgress > 0 ? `${scratchProgress}% ACTIVE` : 'READY'}
                </span>
              </div>
              <div className="h-1 w-full overflow-hidden bg-[#DDE3E2]">
                <div
                  style={{ width: `${scratchProgress}%` }}
                  className="h-full bg-[#00BCD4] transition-all duration-150"
                />
              </div>
            </div>
          </div>
        </motion.aside>
      </div>

      {/* BOTTOM ACTION & SOCIAL BAR */}
      <div className="border-t border-[#DDE3E2] bg-[#F4F6F5]/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-6 py-4 sm:flex-row md:px-12">
          {/* Primary Bottom CTAs: DOWNLOAD CV (direct PDF) + PREVIEW + VIEW PROJECTS -> */}
          <div className="flex w-full flex-wrap items-center justify-center gap-3 sm:w-auto sm:justify-start">
            <MagneticButton
              as="a"
              href={PERSONAL_INFO.cvUrl}
              download="Leang_Piseth_CV.pdf"
              className="font-mono-tech group inline-flex items-center gap-2.5 border border-[#101214] bg-[#101214] px-5 py-2.5 text-[11px] font-medium tracking-[0.18em] text-[#F4F6F5] uppercase transition-colors duration-300 hover:border-[#00BCD4] hover:bg-[#00BCD4] hover:text-[#101214]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>DOWNLOAD CV</span>
            </MagneticButton>

            <button
              type="button"
              onClick={onOpenCv}
              className="font-mono-tech inline-flex items-center gap-2 border border-[#DDE3E2] bg-white/70 px-4 py-2.5 text-[11px] font-medium tracking-[0.16em] text-[#101214] uppercase transition-colors duration-300 hover:border-[#00BCD4] hover:text-[#00BCD4]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>PREVIEW CV</span>
            </button>

            <MagneticButton
              as="a"
              href="#work"
              onClick={scrollToProjects}
              className="font-mono-tech group inline-flex items-center gap-2 border border-[#DDE3E2] bg-white/70 px-5 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#101214] uppercase transition-colors duration-300 hover:border-[#00BCD4] hover:text-[#00BCD4]"
            >
              <span>VIEW PROJECTS</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>
          </div>

          {/* Small Social Links: GITHUB / LINKEDIN / EMAIL */}
          <div className="font-mono-tech flex items-center gap-4 text-[11px] tracking-[0.18em] text-[#929A9C] uppercase">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[#00BCD4]"
            >
              <span>GITHUB</span>
              <ArrowDownRight className="h-3 w-3 -rotate-90" />
            </a>
            <span className="text-[#DDE3E2]">/</span>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[#00BCD4]"
            >
              <span>LINKEDIN</span>
              <ArrowDownRight className="h-3 w-3 -rotate-90" />
            </a>
            <span className="text-[#DDE3E2]">/</span>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-1 transition-colors hover:text-[#00BCD4]"
            >
              <span>EMAIL</span>
              <ArrowDownRight className="h-3 w-3 -rotate-90" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
