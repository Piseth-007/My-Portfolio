import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, FileText, Mail, Phone } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function ContactSection({ onOpenCv }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="bg-white/70 py-20 backdrop-blur-[1px] md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 gap-10 rounded-2xl border border-slate-200/90 bg-[#FAFAFA] p-8 sm:p-12 lg:grid-cols-12 lg:items-center"
        >
          {/* Left CTA */}
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-[11px] font-semibold tracking-[0.2em] text-[#0891B2] uppercase">
              05 // CONTACT
            </p>
            <h2 className="font-heading mt-2 text-4xl leading-[0.95] font-extrabold tracking-tight text-slate-900 uppercase sm:text-5xl">
              Let&apos;s work together
            </h2>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-slate-600">
              I am currently open to Junior Web Developer positions, frontend or full-stack internships, and freelance web projects in Phnom Penh or remote.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PERSONAL_INFO.email}?subject=Opportunity%20for%20Leang%20Piseth`}
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-cyan-700"
              >
                <Mail className="h-4 w-4" />
                <span>Send an Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-900"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-slate-400" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-900"
              >
                <FileText className="h-4 w-4 text-slate-400" />
                <span>View CV</span>
              </button>
            </div>
          </div>

          {/* Right Direct Channels */}
          <div className="lg:col-span-5">
            <div className="divide-y divide-slate-200/80 rounded-xl border border-slate-200/80 bg-white px-5">
              <div className="flex items-center justify-between py-4 text-sm">
                <span className="text-slate-500">Email</span>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="font-medium text-slate-900 transition-colors hover:text-cyan-700"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>

              <div className="flex items-center justify-between py-4 text-sm">
                <span className="text-slate-500">Phone / Telegram</span>
                <a
                  href="tel:+855882737702"
                  className="inline-flex items-center gap-1.5 font-medium text-slate-900 transition-colors hover:text-cyan-700"
                >
                  <Phone className="h-3.5 w-3.5 text-slate-400" />
                  <span>{PERSONAL_INFO.phone}</span>
                </a>
              </div>

              <div className="flex items-center justify-between py-4 text-sm">
                <span className="text-slate-500">GitHub</span>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-slate-900 transition-colors hover:text-cyan-700"
                >
                  <span>{PERSONAL_INFO.githubHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                </a>
              </div>

              <div className="flex items-center justify-between py-4 text-sm">
                <span className="text-slate-500">LinkedIn</span>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-slate-900 transition-colors hover:text-cyan-700"
                >
                  <span>{PERSONAL_INFO.linkedinHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
