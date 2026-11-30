import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import { CERTIFICATES } from '../data/portfolioData';

export default function CertificatesSection() {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <section
      id="certificates"
      className="border-b border-slate-200/80 bg-transparent py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div>
          <p className="font-mono-tech text-[11px] font-semibold tracking-[0.2em] text-[#0891B2] uppercase">
            04 // CREDENTIALS
          </p>
          <h2 className="font-heading mt-2 text-3xl leading-[0.95] font-extrabold tracking-tight text-slate-900 uppercase sm:text-4xl">
            Certificates &amp; honors
          </h2>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATES.map((cert, idx) => (
            <motion.button
              key={cert.id}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              onClick={() => setActiveCert(cert)}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white text-left shadow-2xs transition-all duration-200 hover:border-slate-300 hover:shadow-sm"
            >
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-100 bg-slate-100 p-3">
                <img
                  src={cert.image}
                  alt={`${cert.title} — ${cert.issuer}`}
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <h3 className="font-heading text-sm font-bold leading-snug text-slate-900 group-hover:text-cyan-700">
                  {cert.title}
                </h3>
                <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                  <span>{cert.issuer}</span>
                  <span className="font-mono-clean text-[11px] text-slate-400">
                    {cert.date}
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Clean Certificate Lightbox */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/75 p-4 backdrop-blur-xs sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-xl sm:p-6"
            >
              <div className="mb-4 flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <h3 className="font-heading text-lg font-bold text-slate-900">
                    {activeCert.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {activeCert.issuer} · {activeCert.date}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={activeCert.image}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
                  >
                    <span>Open Original</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveCert(null)}
                    aria-label="Close certificate preview"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-center rounded-xl bg-slate-100 p-4">
                <img
                  src={activeCert.image}
                  alt={activeCert.title}
                  className="max-h-[68vh] w-auto max-w-full object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
