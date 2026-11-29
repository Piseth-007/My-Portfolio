import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ArrowUpRight, ExternalLink, ShieldCheck, X } from 'lucide-react';
import { CERTIFICATES } from '../data/portfolioData';

function CertificateDocumentPreview({ cert, large = false }) {
  return (
    <div
      className={`relative overflow-hidden border border-[#DDE3E2] bg-[#111416] text-[#F4F6F5] select-none ${
        large ? 'p-4 sm:p-6' : 'aspect-[16/11] p-3.5'
      }`}
    >
      {/* Subtle architectural grid backdrop behind framed certificate */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(221,227,226,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(221,227,226,0.16) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {cert.image ? (
        <div className="relative z-10 flex h-full w-full items-center justify-center">
          <img
            src={cert.image}
            alt={`${cert.title} — ${cert.issuer}`}
            loading="lazy"
            className={
              large
                ? 'max-h-[66vh] w-auto max-w-full object-contain shadow-[0_18px_48px_rgba(0,0,0,0.65)]'
                : 'h-full w-full object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.55)]'
            }
          />
        </div>
      ) : (
        <div className="relative z-10 flex h-full flex-col justify-between p-4">
          <div className="flex items-center justify-between border-b border-white/12 pb-2.5">
            <span className="font-mono-tech text-[9px] tracking-[0.2em] text-[#00BCD4] uppercase">
              VERIFIED CREDENTIAL // {cert.id}
            </span>
            <ShieldCheck className="h-4 w-4 text-[#00BCD4]" />
          </div>
          <div className="font-display text-2xl font-extrabold uppercase">
            {cert.title}
          </div>
          <div className="font-mono-tech text-[9px] text-white/60 uppercase">
            {cert.issuer} · {cert.date}
          </div>
        </div>
      )}
    </div>
  );
}

export default function CertificatesSection() {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <section
      id="certificates"
      className="relative z-10 border-b border-[#DDE3E2] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Section Index */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-[#DDE3E2] pb-5">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 bg-[#00BCD4]" />
            <span className="font-mono-tech text-[11px] font-semibold tracking-[0.22em] text-[#101214] uppercase">
              04 // CERTIFICATES & AWARDS
            </span>
          </div>
          <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#929A9C] uppercase">
            VERIFIED CREDENTIALS // 0{CERTIFICATES.length} OFFICIAL DOCUMENTS
          </span>
        </div>

        {/* Section Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="font-display text-4xl leading-[0.92] font-extrabold tracking-[-0.02em] text-[#101214] uppercase sm:text-5xl md:text-6xl">
            CERTIFIED TRAINING & HONORS.
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-[#101214]/75 sm:text-base">
            Official internship completion, Top Achiever recognition, and intensive web development training certificates from KRU IT Solution and ETEC Center.
          </p>
        </div>

        {/* Elegant 2-Column Museum-Framed Certificate Gallery */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {CERTIFICATES.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: idx * 0.07 }}
              onClick={() => setActiveCert(cert)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveCert(cert);
                }
              }}
              className="tech-corner group flex cursor-pointer flex-col justify-between border border-[#DDE3E2] bg-white/70 p-5 transition-all duration-300 hover:border-[#00BCD4] hover:bg-white hover:shadow-[0_18px_40px_rgba(16,18,20,0.06)] sm:p-6"
            >
              <div>
                {/* Smooth Certificate Preview */}
                <div className="overflow-hidden border border-[#DDE3E2]">
                  <div className="transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                    <CertificateDocumentPreview cert={cert} />
                  </div>
                </div>

                {/* Metadata */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em] text-[#929A9C] uppercase">
                  <span>{cert.issuer}</span>
                  <span className="text-[#101214]">{cert.date}</span>
                </div>

                <h3 className="font-display mt-2 text-2xl leading-tight font-bold text-[#101214] uppercase transition-colors group-hover:text-[#00BCD4] sm:text-3xl">
                  {cert.title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-[#101214]/75 sm:text-sm">
                  {cert.focus}
                </p>
              </div>

              {/* View Certificate Trigger */}
              <div className="mt-6 flex items-center justify-between border-t border-[#DDE3E2] pt-4">
                <span className="font-mono-tech inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.18em] text-[#101214] uppercase transition-colors group-hover:text-[#00BCD4]">
                  <Award className="h-3.5 w-3.5 text-[#00BCD4]" />
                  <span>VIEW CERTIFICATE</span>
                </span>

                <div className="flex items-center gap-3">
                  <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#929A9C] uppercase">
                    {cert.credentialId}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#929A9C] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00BCD4]" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* High-Resolution Certificate Lightbox Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#101214]/85 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-[#DDE3E2] bg-[#F4F6F5] p-5 shadow-2xl sm:p-7"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#DDE3E2] pb-4">
                <div>
                  <div className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#00BCD4] uppercase">
                    OFFICIAL CERTIFICATE // {activeCert.credentialId}
                  </div>
                  <h3 className="font-display mt-0.5 text-2xl font-extrabold text-[#101214] uppercase sm:text-3xl">
                    {activeCert.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  {activeCert.image && (
                    <a
                      href={activeCert.image}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono-tech inline-flex items-center gap-1.5 border border-[#DDE3E2] bg-white px-3 py-2 text-[10px] font-medium tracking-[0.16em] text-[#101214] uppercase transition-colors hover:border-[#00BCD4]"
                    >
                      <span>FULL IMAGE</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveCert(null)}
                    aria-label="Close certificate modal"
                    className="flex h-9 w-9 items-center justify-center border border-[#DDE3E2] bg-white text-[#101214] transition-colors hover:border-[#00BCD4]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <CertificateDocumentPreview cert={activeCert} large />

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {activeCert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono-tech border border-[#DDE3E2] bg-white px-2.5 py-1 text-[10px] tracking-[0.14em] text-[#101214] uppercase"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#929A9C] uppercase">
                  {activeCert.issuer} · {activeCert.date}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
