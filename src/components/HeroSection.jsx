import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeftRight, ArrowUpRight, Code2, GraduationCap, MapPin } from 'lucide-react';
import ScratchPortrait from './ScratchPortrait';

const SLOW_EASE = [0.16, 1, 0.3, 1];

function CornerFrame({ children, className = '' }) {
  return (
    <div className={`relative px-5 py-4 ${className}`}>
      <span className="pointer-events-none absolute top-0 left-0 h-2.5 w-2.5 border-t border-l border-slate-400/80" />
      <span className="pointer-events-none absolute top-0 right-0 h-2.5 w-2.5 border-t border-r border-slate-400/80" />
      <span className="pointer-events-none absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l border-slate-400/80" />
      <span className="pointer-events-none absolute bottom-0 right-0 h-2.5 w-2.5 border-b border-r border-slate-400/80" />
      {children}
    </div>
  );
}

export default function HeroSection({ isReady = true }) {
  const portraitRef = useRef(null);
  const [isAuraActive, setIsAuraActive] = useState(false);

  const scrollToProjects = (e) => {
    e.preventDefault();
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="top"
      className="relative z-10 min-h-screen overflow-hidden border-b border-slate-200/80 pt-24 lg:pt-0"
    >
      {/* Main Full-Viewport Hero Container */}
      <div className="relative mx-auto flex min-h-screen max-w-[1400px] flex-col justify-between px-6 sm:px-10 lg:px-14">
        {/* Desktop 3-Zone Editorial Layout */}
        <div className="grid flex-1 grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-4">
          {/* LEFT COLUMN: Slow-Motion Masked Name + Staggered Metadata */}
          <div className="z-20 pt-2 lg:col-span-4 lg:pt-12">
            <h1 className="font-display text-[4.4rem] leading-[0.88] font-extrabold tracking-[-0.02em] text-[#0A1120] uppercase sm:text-[5.5rem] xl:text-[6.2rem]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '110%', opacity: 0 }}
                  animate={isReady ? { y: '0%', opacity: 1 } : { y: '110%', opacity: 0 }}
                  transition={{ duration: 1.55, delay: 0.15, ease: SLOW_EASE }}
                  className="block"
                >
                  LEANG
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '110%', opacity: 0 }}
                  animate={isReady ? { y: '0%', opacity: 1 } : { y: '110%', opacity: 0 }}
                  transition={{ duration: 1.55, delay: 0.32, ease: SLOW_EASE }}
                  className="block"
                >
                  PISETH
                </motion.span>
              </span>
            </h1>

            <ul className="mt-7 space-y-2.5 text-xs font-medium tracking-[0.08em] text-[#0A1120]/85 uppercase sm:text-[13px]">
              {[
                { icon: MapPin, text: 'PHNOM PENH, CAMBODIA' },
                { icon: GraduationCap, text: 'IT ENGINEERING, YEAR 3 AT RUPP' },
                { icon: Code2, text: 'FRONTEND, FULL-STACK AND REST APIS' },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.li
                    key={item.text}
                    initial={{ opacity: 0, y: 18 }}
                    animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                    transition={{
                      duration: 1.35,
                      delay: 0.52 + idx * 0.14,
                      ease: SLOW_EASE,
                    }}
                    className="flex items-center gap-2.5"
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0 text-[#0E7490]" />
                    <span>{item.text}</span>
                  </motion.li>
                );
              })}
            </ul>
          </div>

          {/* CENTER PORTRAIT: Slow-Motion Rise from Bottom */}
          <motion.div
            initial={{ opacity: 0, y: 68, scale: 0.96 }}
            animate={
              isReady
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 68, scale: 0.96 }
            }
            transition={{ duration: 1.9, delay: 0.12, ease: SLOW_EASE }}
            className="relative z-10 flex items-end justify-center lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-0"
          >
            <div className="pointer-events-auto">
              <ScratchPortrait
                ref={portraitRef}
                isReady={isReady}
                onModeChange={setIsAuraActive}
              />
            </div>
          </motion.div>
          <div className="hidden lg:col-span-4 lg:block" />

          {/* RIGHT COLUMN: Staggered Slow-Motion Telemetry Blocks */}
          <aside
            aria-label="At a glance"
            className="z-20 flex flex-col gap-3.5 pb-6 lg:col-span-4 lg:items-end lg:pt-14 lg:pb-0"
          >
            <div className="w-full space-y-3.5 lg:max-w-[275px]">
              {/* Block 1: CURRENTLY */}
              <motion.div
                initial={{ opacity: 0, x: 28 }}
                animate={isReady ? { opacity: 1, x: 0 } : { opacity: 0, x: 28 }}
                transition={{ duration: 1.5, delay: 0.35, ease: SLOW_EASE }}
              >
                <CornerFrame>
                  <div className="text-[10px] font-semibold tracking-[0.15em] text-[#0E7490] uppercase">
                    CURRENTLY
                  </div>
                  <div className="mt-1.5 text-xs font-bold tracking-[0.06em] text-[#0A1120] uppercase">
                    JUNIOR WEB DEVELOPER
                  </div>
                  <div className="mt-0.5 text-[11px] leading-snug tracking-[0.04em] text-slate-500 uppercase">
                    ROYAL UNIVERSITY OF PHNOM PENH
                  </div>
                </CornerFrame>
              </motion.div>

              {/* Block 2: LATEST PROJECT */}
              <motion.div
                initial={{ opacity: 0, x: 28 }}
                animate={isReady ? { opacity: 1, x: 0 } : { opacity: 0, x: 28 }}
                transition={{ duration: 1.5, delay: 0.52, ease: SLOW_EASE }}
              >
                <CornerFrame>
                  <div className="text-[10px] font-semibold tracking-[0.15em] text-[#0E7490] uppercase">
                    LATEST PROJECT
                  </div>
                  <a
                    href="#projects"
                    onClick={scrollToProjects}
                    className="mt-1.5 block text-xs font-bold tracking-[0.06em] text-[#0A1120] uppercase transition-colors hover:text-[#0E7490]"
                  >
                    BOTANIQ E-COMMERCE
                  </a>
                  <div className="mt-0.5 text-[11px] tracking-[0.04em] text-slate-500 uppercase">
                    REACT &amp; LARAVEL, 2026
                  </div>

                  {/* Slow-Motion Drawn Editorial Curve */}
                  <svg
                    viewBox="0 0 200 28"
                    fill="none"
                    aria-hidden="true"
                    className="mt-2.5 h-6 w-full"
                  >
                    <motion.path
                      d="M2 24 C 34 10, 52 5, 76 6 C 110 7, 146 13, 198 23"
                      stroke="#0A1120"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={
                        isReady
                          ? { pathLength: 1, opacity: 1 }
                          : { pathLength: 0, opacity: 0 }
                      }
                      transition={{ duration: 1.9, delay: 0.72, ease: SLOW_EASE }}
                    />
                  </svg>
                </CornerFrame>
              </motion.div>

              {/* Block 3: AT A GLANCE */}
              <motion.div
                initial={{ opacity: 0, x: 28 }}
                animate={isReady ? { opacity: 1, x: 0 } : { opacity: 0, x: 28 }}
                transition={{ duration: 1.5, delay: 0.68, ease: SLOW_EASE }}
              >
                <CornerFrame>
                  <div className="text-[10px] font-semibold tracking-[0.15em] text-[#0E7490] uppercase">
                    AT A GLANCE
                  </div>
                  <div className="mt-2.5 grid grid-cols-3 gap-3">
                    <div>
                      <div className="text-[9px] font-medium tracking-[0.1em] text-slate-500 uppercase">
                        PROJECTS
                      </div>
                      <div className="font-display mt-0.5 text-2xl leading-none font-extrabold text-[#0A1120]">
                        10+
                      </div>
                    </div>
                    <div>
                      <div className="text-[9px] font-medium tracking-[0.1em] text-slate-500 uppercase">
                        SKILLS
                      </div>
                      <div className="font-display mt-0.5 text-2xl leading-none font-extrabold text-[#0A1120]">
                        15+
                      </div>
                    </div>
                    <div>
                      <div className="text-[9px] font-medium tracking-[0.1em] text-slate-500 uppercase">
                        AWARDS
                      </div>
                      <div className="font-display mt-0.5 text-2xl leading-none font-extrabold text-[#0A1120]">
                        4
                      </div>
                    </div>
                  </div>
                </CornerFrame>
              </motion.div>
            </div>
          </aside>
        </div>

        {/* Bottom Corner Controls: Slow-Motion Fade Up */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 1.5, delay: 0.78, ease: SLOW_EASE }}
          className="relative z-30 flex items-center justify-between pb-7 sm:pb-9"
        >
          <button
            type="button"
            onClick={() => portraitRef.current?.triggerSwap()}
            className="group flex items-center gap-3 text-left focus:outline-none"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-400/80 bg-white/70 text-[#0A1120] transition-all duration-200 group-hover:border-[#0E7490] group-hover:bg-white group-hover:text-[#0E7490]">
              <ArrowLeftRight className="h-4 w-4" />
            </span>
            <span>
              <span className="block text-[11px] font-bold tracking-[0.08em] text-[#0A1120] uppercase transition-colors group-hover:text-[#0E7490]">
                {isAuraActive ? 'HIDE AURA' : 'SHOW AURA'}
              </span>
              <span className="block text-[11px] text-slate-500">
                Switch portrait
              </span>
            </span>
          </button>

          {/* Offset-Framed Architectural VIEW PROJECTS Button */}
          <a
            href="#projects"
            onClick={scrollToProjects}
            className="group relative inline-block focus:outline-none"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-1.5 -right-1.5 h-full w-full border border-[#0E7490]/45 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
            <span className="relative inline-flex items-center gap-2.5 border border-[#0E7490]/75 bg-[#F4F6F5]/90 px-5 py-3 text-xs font-semibold tracking-[0.12em] text-[#0E7490] uppercase backdrop-blur-xs transition-colors duration-200 group-hover:bg-[#0E7490] group-hover:text-white">
              <span>VIEW PROJECTS</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
