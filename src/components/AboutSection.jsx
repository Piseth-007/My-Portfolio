import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import TechIcon from './TechIcon';
import { PERSONAL_INFO, SKILL_GROUPS } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section id="about" className="border-b border-slate-200/80 bg-white/70 py-20 backdrop-blur-[1px] md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Bio & Education */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <p className="font-mono-tech text-[11px] font-semibold tracking-[0.2em] text-[#0891B2] uppercase">
              01 // ABOUT
            </p>
            <h2 className="font-heading mt-2 text-3xl leading-[0.95] font-extrabold tracking-tight text-slate-900 uppercase sm:text-4xl">
              Focused on clean interfaces &amp; reliable web systems
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
              {PERSONAL_INFO.aboutBio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 flex items-start gap-3.5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-cyan-700 shadow-2xs ring-1 ring-slate-200/80">
                <GraduationCap className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-900">
                  {PERSONAL_INFO.education.degree}
                </div>
                <div className="mt-0.5 text-sm text-slate-600">
                  {PERSONAL_INFO.education.school}
                </div>
                <div className="font-mono-clean mt-1 text-xs text-slate-400">
                  {PERSONAL_INFO.education.period}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Grouped Technical Skills */}
          <motion.div
            id="skills"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <p className="font-mono-tech text-[11px] font-semibold tracking-[0.2em] text-[#0891B2] uppercase">
              SKILLS &amp; STACK
            </p>
            <h3 className="font-heading mt-2 text-3xl leading-[0.95] font-extrabold tracking-tight text-slate-900 uppercase sm:text-4xl">
              Technologies I work with
            </h3>

            <div className="mt-6 space-y-5">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.category}
                  className="rounded-xl border border-slate-200/80 bg-[#FAFAFA] p-5"
                >
                  <div className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                    {group.category}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-200/90 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-2xs transition-colors hover:border-slate-300"
                      >
                        <TechIcon name={skill} className="h-4 w-4 shrink-0" />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
