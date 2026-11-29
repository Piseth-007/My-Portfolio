import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ExternalLink, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function CvModal({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#101214]/85 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[88vh] w-full max-w-4xl flex-col border border-[#DDE3E2] bg-[#F4F6F5] p-4 shadow-2xl sm:p-6"
          >
            {/* Top Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDE3E2] pb-4">
              <span className="font-mono-tech text-[11px] font-semibold tracking-[0.2em] text-[#101214] uppercase">
                OFFICIAL CURRICULUM VITAE // LEANG PISETH (PDF)
              </span>

              <div className="flex items-center gap-2">
                <a
                  href={PERSONAL_INFO.cvUrl}
                  download="Leang_Piseth_CV.pdf"
                  className="font-mono-tech inline-flex items-center gap-1.5 bg-[#101214] px-4 py-2 text-[10px] font-medium tracking-[0.16em] text-[#F4F6F5] uppercase transition-colors hover:bg-[#00BCD4] hover:text-[#101214]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>DOWNLOAD PDF</span>
                </a>

                <a
                  href={PERSONAL_INFO.cvUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-tech inline-flex items-center gap-1.5 border border-[#DDE3E2] bg-white px-3.5 py-2 text-[10px] font-medium tracking-[0.16em] text-[#101214] uppercase transition-colors hover:border-[#00BCD4]"
                >
                  <span>OPEN TAB</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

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

            {/* Embedded Official PDF Viewer */}
            <div className="mt-4 flex-1 overflow-hidden border border-[#DDE3E2] bg-[#111416]">
              <iframe
                src={PERSONAL_INFO.cvUrl}
                title="Leang Piseth Official CV PDF"
                className="h-full w-full border-0 bg-white"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
