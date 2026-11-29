import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { PERSONAL_INFO, SPECIALTIES } from '../data/portfolioData';

function AnimatedCounter({ target, suffix = '', zeroPad = false }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1100;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (target - start) * eased);
      setCount(current);
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [isInView, target]);

  const formatted = zeroPad && count < 10 ? `0${count}` : `${count}${suffix}`;

  return <span ref={ref}>{formatted}</span>;
}

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-10 border-b border-[#DDE3E2] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Section Index Header */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-[#DDE3E2] pb-5">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 bg-[#00BCD4]" />
            <span className="font-mono-tech text-[11px] font-semibold tracking-[0.22em] text-[#101214] uppercase">
              01 // ABOUT & PHILOSOPHY
            </span>
          </div>
          <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#929A9C] uppercase">
            PROFILE_SPEC // {PERSONAL_INFO.id}
          </span>
        </div>

        {/* Editorial Split Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Large Editorial Heading + Animated Stats */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <h2 className="font-display text-4xl leading-[0.94] font-extrabold tracking-[-0.02em] text-[#101214] uppercase sm:text-5xl md:text-6xl xl:text-[4.25rem]">
              {PERSONAL_INFO.aboutHeadline}
            </h2>

            {/* Animated Statistics Bar */}
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="border border-[#DDE3E2] bg-white/55 p-5">
                <div className="font-mono-tech text-[10px] tracking-[0.18em] text-[#929A9C] uppercase">
                  PUBLIC REPOS
                </div>
                <div className="font-display mt-2 text-4xl font-extrabold text-[#101214]">
                  <AnimatedCounter target={10} suffix="+" />
                </div>
              </div>

              <div className="border border-[#DDE3E2] bg-white/55 p-5">
                <div className="font-mono-tech text-[10px] tracking-[0.18em] text-[#929A9C] uppercase">
                  CORE STACK
                </div>
                <div className="font-display mt-2 text-4xl font-extrabold text-[#101214]">
                  <AnimatedCounter target={14} suffix="+" />
                </div>
              </div>

              <div className="border border-[#DDE3E2] bg-white/55 p-5">
                <div className="font-mono-tech text-[10px] tracking-[0.18em] text-[#929A9C] uppercase">
                  CERTIFICATIONS
                </div>
                <div className="font-display mt-2 text-4xl font-extrabold text-[#101214]">
                  <AnimatedCounter target={4} zeroPad />
                </div>
              </div>

              <div className="border border-[#DDE3E2] bg-white/55 p-5">
                <div className="font-mono-tech text-[10px] tracking-[0.18em] text-[#929A9C] uppercase">
                  COMMITMENT
                </div>
                <div className="font-display mt-2 text-4xl font-extrabold text-[#00BCD4]">
                  <AnimatedCounter target={100} suffix="%" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Personal Introduction Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div className="space-y-5 text-base leading-relaxed text-[#101214]/85 sm:text-[17px]">
              {PERSONAL_INFO.aboutBio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-[#DDE3E2] pt-6">
              <div className="font-mono-tech mb-2 text-[10px] tracking-[0.2em] text-[#929A9C] uppercase">
                ENGINEERING APPROACH
              </div>
              <p className="font-mono-tech text-xs leading-relaxed text-[#101214]">
                CLEAN ARCHITECTURE · TYPE-SAFE INTERFACES · NORMALIZED DATA SCHEMAS · MOTION WITH PURPOSE
              </p>
            </div>
          </motion.div>
        </div>

        {/* Technical Specialties Matrix */}
        <div className="mt-20">
          <div className="font-mono-tech mb-6 text-[11px] font-medium tracking-[0.2em] text-[#929A9C] uppercase">
            TECHNICAL SPECIALTIES // WEB DEVELOPMENT TOOLKIT
          </div>

          <div className="grid grid-cols-1 border-t border-l border-[#DDE3E2] md:grid-cols-2 xl:grid-cols-4">
            {SPECIALTIES.map((spec, idx) => (
              <motion.article
                key={spec.index}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="group flex flex-col justify-between border-r border-b border-[#DDE3E2] bg-[#F4F6F5]/75 p-7 transition-colors duration-300 hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#00BCD4] uppercase">
                      {spec.code}
                    </span>
                    <span className="font-display text-2xl font-bold text-[#929A9C]/50 transition-colors group-hover:text-[#101214]">
                      {spec.index}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-2xl leading-tight font-bold tracking-tight text-[#101214] uppercase">
                    {spec.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#101214]/75">
                    {spec.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[#DDE3E2] pt-4">
                  {spec.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech border border-[#DDE3E2] bg-[#F4F6F5] px-2 py-1 text-[10px] tracking-[0.1em] text-[#101214] uppercase transition-colors group-hover:border-[#00BCD4]/45"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
