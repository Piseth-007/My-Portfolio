import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { JOURNEY_MILESTONES } from '../data/portfolioData';

export default function JourneySection() {
  const timelineRef = useRef(null);
  const [expandedIndex, setExpandedIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="journey"
      className="relative z-10 border-b border-[#DDE3E2] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-14 flex flex-wrap items-center justify-between gap-4 border-b border-[#DDE3E2] pb-5">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 bg-[#00BCD4]" />
            <span className="font-mono-tech text-[11px] font-semibold tracking-[0.22em] text-[#101214] uppercase">
              02 // DEVELOPMENT JOURNEY
            </span>
          </div>
          <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#929A9C] uppercase">
            CHRONOLOGY // 2022 — 2026
          </span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Sticky Editorial Summary */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className="font-display text-4xl leading-[0.92] font-extrabold tracking-[-0.02em] text-[#101214] uppercase sm:text-5xl md:text-6xl">
                EVOLUTION OF CRAFT & SYSTEMS.
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#101214]/75 sm:text-base">
                From university coursework at RUPP to hands-on frontend internship experience and personal web apps, each step reflects steady growth as a Junior Web Developer.
              </p>

              <div className="mt-8 inline-flex items-center gap-3 border border-[#DDE3E2] bg-white/60 px-4 py-2.5">
                <span className="h-2 w-2 rounded-full bg-[#00BCD4]" />
                <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#101214] uppercase">
                  CLICK ANY MILESTONE TO INSPECT DELIVERABLES
                </span>
              </div>
            </div>
          </div>

          {/* Right Interactive Vertical Timeline */}
          <div ref={timelineRef} className="relative lg:col-span-8">
            {/* Static Vertical Track */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-[15px] w-px bg-[#DDE3E2] sm:left-[108px]"
            />

            {/* Scroll-Triggered Cyan Progress Beam */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY, transformOrigin: 'top' }}
              className="absolute top-2 bottom-2 left-[15px] w-[2px] bg-[#00BCD4] sm:left-[108px]"
            />

            <div className="space-y-8">
              {JOURNEY_MILESTONES.map((item, idx) => {
                const isExpanded = expandedIndex === idx;
                return (
                  <motion.article
                    key={item.phase}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.55, delay: idx * 0.06 }}
                    className="relative pl-11 sm:pl-36"
                  >
                    {/* Year Label (Desktop left of rail) */}
                    <div className="font-display hidden text-3xl font-extrabold text-[#101214] sm:absolute sm:top-4 sm:left-0 sm:block sm:w-20 sm:text-right">
                      {item.year}
                    </div>

                    {/* Timeline Node Dot */}
                    <button
                      type="button"
                      onClick={() => setExpandedIndex(isExpanded ? -1 : idx)}
                      aria-label={`Toggle milestone ${item.year}`}
                      className={`absolute top-6 left-[9px] z-10 flex h-3.5 w-3.5 items-center justify-center border transition-all duration-300 sm:left-[102px] ${
                        isExpanded
                          ? 'scale-125 border-[#00BCD4] bg-[#00BCD4] shadow-[0_0_12px_rgba(0,188,212,0.6)]'
                          : 'border-[#101214] bg-[#F4F6F5] hover:border-[#00BCD4]'
                      }`}
                    />

                    {/* Milestone Card */}
                    <div
                      onClick={() => setExpandedIndex(isExpanded ? -1 : idx)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setExpandedIndex(isExpanded ? -1 : idx);
                        }
                      }}
                      className={`cursor-pointer border transition-all duration-300 ${
                        isExpanded
                          ? 'border-[#101214] bg-white p-6 shadow-[0_14px_34px_rgba(16,18,20,0.05)] sm:p-7'
                          : 'border-[#DDE3E2] bg-[#F4F6F5]/80 p-6 hover:border-[#00BCD4] hover:bg-white/75 sm:p-7'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <span className="font-display text-xl font-bold text-[#101214] sm:hidden">
                            {item.year}
                          </span>
                          <span className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#00BCD4] uppercase">
                            {item.phase}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#929A9C] uppercase">
                            {item.organization}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 text-[#929A9C] transition-transform duration-300 ${
                              isExpanded ? 'rotate-180 text-[#00BCD4]' : ''
                            }`}
                          />
                        </div>
                      </div>

                      <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#101214] uppercase sm:text-3xl">
                        {item.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#101214]/80 sm:text-[15px]">
                        {item.summary}
                      </p>

                      {/* Expandable Key Milestones & Achievements */}
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          transition={{ duration: 0.3 }}
                          className="mt-5 border-t border-[#DDE3E2] pt-4"
                        >
                          <div className="font-mono-tech mb-2.5 text-[10px] tracking-[0.18em] text-[#929A9C] uppercase">
                            KEY ACHIEVEMENTS & DELIVERABLES
                          </div>
                          <ul className="space-y-2">
                            {item.highlights.map((point, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2.5 text-sm text-[#101214]/85"
                              >
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#00BCD4]" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}

                      {/* Tech Stack Pills */}
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono-tech border border-[#DDE3E2] bg-[#F4F6F5] px-2.5 py-1 text-[10px] tracking-[0.12em] text-[#101214] uppercase"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
