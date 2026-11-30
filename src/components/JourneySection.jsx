import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCE } from '../data/portfolioData';

export default function JourneySection() {
  return (
    <section id="experience" className="border-b border-slate-200/80 bg-transparent py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Header */}
          <div className="lg:col-span-4">
            <p className="font-mono-tech text-[11px] font-semibold tracking-[0.2em] text-[#0891B2] uppercase">
              02 // EXPERIENCE
            </p>
            <h2 className="font-heading mt-2 text-3xl leading-[0.95] font-extrabold tracking-tight text-slate-900 uppercase sm:text-4xl">
              Internship, training &amp; education
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Hands-on industry internship experience alongside technical training and university engineering studies.
            </p>
          </div>

          {/* Right Clean Timeline */}
          <div className="lg:col-span-8">
            <div className="relative space-y-8 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-slate-200">
              {EXPERIENCE.map((item, idx) => (
                <motion.article
                  key={item.role}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="relative pl-8"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-2 left-0 h-3.5 w-3.5 rounded-full border-2 ${
                      idx === 0
                        ? 'border-cyan-600 bg-white'
                        : 'border-slate-300 bg-[#FAFAFA]'
                    }`}
                  />

                  <div className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-2xs">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-heading text-lg font-bold text-slate-900">
                        {item.role}
                      </h3>
                      <span className="font-mono-clean text-xs font-medium text-slate-400">
                        {item.period}
                      </span>
                    </div>

                    <div className="mt-1 text-sm font-medium text-cyan-700">
                      {item.organization}
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {item.summary}
                    </p>

                    {item.highlights?.length > 0 && (
                      <ul className="mt-3.5 space-y-1.5 border-t border-slate-100 pt-3">
                        {item.highlights.map((point, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-sm text-slate-600"
                          >
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
