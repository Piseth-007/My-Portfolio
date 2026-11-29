import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Printer, X } from 'lucide-react';
import {
  PERSONAL_INFO,
  SPECIALTIES,
  PROJECTS,
  CERTIFICATES,
} from '../data/portfolioData';

export default function CvModal({ isOpen, onClose }) {
  const handleDownloadCvFile = () => {
    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Leang_Piseth_Web_Developer_CV</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 820px; margin: 40px auto; padding: 0 24px; color: #101214; line-height: 1.55; }
  h1 { font-size: 34px; margin: 0; letter-spacing: -0.02em; text-transform: uppercase; }
  .role { color: #0097A7; font-weight: 700; letter-spacing: 0.14em; font-size: 12px; text-transform: uppercase; margin-top: 4px; }
  .meta { font-size: 12px; color: #555; margin-top: 8px; border-bottom: 2px solid #101214; padding-bottom: 16px; }
  h2 { font-size: 13px; letter-spacing: 0.18em; text-transform: uppercase; border-bottom: 1px solid #DDE3E2; padding-bottom: 6px; margin-top: 28px; color: #101214; }
  .item { margin-bottom: 14px; }
  .item-header { display: flex; justify-content: space-between; font-weight: 700; font-size: 14px; }
  .tags { font-size: 11px; color: #00838F; margin-top: 3px; }
</style>
</head>
<body>
  <h1>${PERSONAL_INFO.fullName}</h1>
  <div class="role">${PERSONAL_INFO.levelLabel}</div>
  <div class="meta">${PERSONAL_INFO.location} · ${PERSONAL_INFO.email} · ${PERSONAL_INFO.github}</div>
  <h2>Profile Summary</h2>
  <p>${PERSONAL_INFO.aboutBio.join(' ')}</p>
  <h2>Web Development Skills</h2>
  ${SPECIALTIES.map(
    (s) =>
      `<div class="item"><div class="item-header"><span>${s.title}</span></div><div>${s.description}</div><div class="tags">${s.stack.join(' · ')}</div></div>`
  ).join('')}
  <h2>Selected Web Projects</h2>
  ${PROJECTS.map(
    (p) =>
      `<div class="item"><div class="item-header"><span>${p.title}</span><span>${p.year}</span></div><div>${p.description}</div><div class="tags">${p.stack.join(' · ')}</div></div>`
  ).join('')}
  <h2>Verified Certifications</h2>
  ${CERTIFICATES.map(
    (c) =>
      `<div class="item"><div class="item-header"><span>${c.title}</span><span>${c.date}</span></div><div>${c.issuer} — Credential ID: ${c.credentialId}</div></div>`
  ).join('')}
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Leang_Piseth_Web_Developer_CV.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#101214]/82 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#DDE3E2] bg-[#F4F6F5] p-6 shadow-2xl sm:p-9"
          >
            {/* Top Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDE3E2] pb-4">
              <span className="font-mono-tech text-[11px] font-semibold tracking-[0.2em] text-[#101214] uppercase">
                CURRICULUM VITAE // {PERSONAL_INFO.id}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadCvFile}
                  className="font-mono-tech inline-flex items-center gap-1.5 bg-[#101214] px-3.5 py-2 text-[10px] font-medium tracking-[0.16em] text-[#F4F6F5] uppercase transition-colors hover:bg-[#00BCD4] hover:text-[#101214]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>DOWNLOAD CV</span>
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="font-mono-tech inline-flex items-center gap-1.5 border border-[#DDE3E2] bg-white px-3.5 py-2 text-[10px] font-medium tracking-[0.16em] text-[#101214] uppercase transition-colors hover:border-[#00BCD4]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>PRINT / PDF</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close CV preview"
                  className="flex h-8 w-8 items-center justify-center border border-[#DDE3E2] bg-white text-[#101214] hover:border-[#00BCD4]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Clean Editorial CV Sheet */}
            <div className="mt-6 bg-white p-6 border border-[#DDE3E2] sm:p-8">
              <div className="flex flex-col justify-between gap-4 border-b-2 border-[#101214] pb-5 sm:flex-row sm:items-end">
                <div>
                  <h2 className="font-display text-5xl leading-none font-extrabold text-[#101214] uppercase">
                    {PERSONAL_INFO.fullName}
                  </h2>
                  <div className="font-mono-tech mt-2 text-xs font-semibold tracking-[0.2em] text-[#00BCD4] uppercase">
                    {PERSONAL_INFO.levelLabel}
                  </div>
                </div>
                <div className="font-mono-tech text-[11px] leading-relaxed text-[#929A9C] sm:text-right">
                  <div>{PERSONAL_INFO.location}</div>
                  <div>{PERSONAL_INFO.email}</div>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#929A9C] uppercase">
                  PROFILE SUMMARY
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#101214]/85">
                  {PERSONAL_INFO.aboutBio.join(' ')}
                </p>
              </div>

              <div className="mt-6">
                <h3 className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#929A9C] uppercase">
                  SELECTED WEB PROJECTS
                </h3>
                <div className="mt-3 space-y-3">
                  {PROJECTS.slice(0, 4).map((p) => (
                    <div key={p.id} className="border-l-2 border-[#00BCD4] pl-3.5">
                      <div className="flex items-baseline justify-between">
                        <span className="font-display text-xl font-bold text-[#101214] uppercase">
                          {p.title}
                        </span>
                        <span className="font-mono-tech text-[10px] text-[#929A9C]">
                          {p.year}
                        </span>
                      </div>
                      <p className="text-xs text-[#101214]/75">{p.subtitle}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <h3 className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#929A9C] uppercase">
                  TECHNICAL STACK
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {Array.from(new Set(SPECIALTIES.flatMap((s) => s.stack))).map(
                    (skill) => (
                      <span
                        key={skill}
                        className="font-mono-tech border border-[#DDE3E2] bg-[#F4F6F5] px-2 py-0.5 text-[10px] text-[#101214] uppercase"
                      >
                        {skill}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
