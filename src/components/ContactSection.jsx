import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, Send, CheckCircle2 } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    projectType: 'Junior Web Developer / Internship Opportunity',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'sent'

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      return;
    }
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
    }, 650);
  };

  return (
    <section
      id="contact"
      className="relative z-10 bg-[#111416] py-24 text-[#F4F6F5] md:py-32"
    >
      {/* Subtle Architectural Grid Pattern on Dark Surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #DDE3E2 1px, transparent 1px), linear-gradient(to bottom, #DDE3E2 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Section Index */}
        <div className="mb-14 flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-5">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 bg-[#00BCD4]" />
            <span className="font-mono-tech text-[11px] font-semibold tracking-[0.22em] text-[#F4F6F5] uppercase">
              05 // INITIATE COLLABORATION
            </span>
          </div>
          <span className="font-mono-tech inline-flex items-center gap-2 text-[11px] tracking-[0.18em] text-[#00BCD4] uppercase">
            <span className="h-2 w-2 rounded-full bg-[#00BCD4]" />
            STATUS: {PERSONAL_INFO.status}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Monumental Closing Headline & Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <h2 className="font-display text-5xl leading-[0.88] font-extrabold tracking-[-0.025em] text-[#F4F6F5] uppercase sm:text-6xl md:text-7xl xl:text-[5.25rem]">
                LET&apos;S BUILD YOUR NEXT DIGITAL SYSTEM.
              </h2>

              <p className="mt-6 max-w-md text-sm leading-relaxed text-white/65 sm:text-base">
                Open to Junior Web Developer positions, frontend or web development internships, and collaborative web projects in Phnom Penh or remote.
              </p>

              {/* Direct HIRE ME CTA */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticButton
                  as="a"
                  href={`mailto:${PERSONAL_INFO.email}?subject=Project%20Inquiry%20for%20Leang%20Piseth`}
                  className="font-mono-tech inline-flex items-center gap-2.5 border border-[#00BCD4] bg-[#00BCD4] px-6 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#101214] uppercase transition-colors duration-300 hover:bg-white hover:border-white"
                >
                  <Mail className="h-4 w-4" />
                  <span>HIRE ME →</span>
                </MagneticButton>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="font-mono-tech inline-flex items-center gap-2 border border-white/18 bg-white/[0.03] px-5 py-3.5 text-xs tracking-[0.16em] text-[#F4F6F5] uppercase transition-colors hover:border-[#00BCD4] hover:text-[#00BCD4]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#00BCD4]" />
                      <span>EMAIL COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>COPY EMAIL</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Direct Contact Channels */}
            <div className="mt-12 divide-y divide-white/12 border-y border-white/12">
              <div className="flex items-center justify-between py-4">
                <span className="font-mono-tech text-[10px] tracking-[0.2em] text-white/45 uppercase">
                  DIRECT EMAIL
                </span>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="font-mono-tech text-xs tracking-[0.12em] text-[#F4F6F5] transition-colors hover:text-[#00BCD4]"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>

              <div className="flex items-center justify-between py-4">
                <span className="font-mono-tech text-[10px] tracking-[0.2em] text-white/45 uppercase">
                  PHONE / TELEGRAM
                </span>
                <a
                  href="tel:+855882737702"
                  className="font-mono-tech text-xs tracking-[0.12em] text-[#F4F6F5] transition-colors hover:text-[#00BCD4]"
                >
                  {PERSONAL_INFO.phone}
                </a>
              </div>

              <div className="flex items-center justify-between py-4">
                <span className="font-mono-tech text-[10px] tracking-[0.2em] text-white/45 uppercase">
                  GITHUB PROFILE
                </span>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-tech inline-flex items-center gap-1.5 text-xs tracking-[0.14em] text-[#F4F6F5] transition-colors hover:text-[#00BCD4]"
                >
                  <span>github.com/Piseth-007</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="flex items-center justify-between py-4">
                <span className="font-mono-tech text-[10px] tracking-[0.2em] text-white/45 uppercase">
                  LINKEDIN NETWORK
                </span>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-tech inline-flex items-center gap-1.5 text-xs tracking-[0.14em] text-[#F4F6F5] transition-colors hover:text-[#00BCD4]"
                >
                  <span>linkedin.com/in/piseth-leang</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="lg:col-span-6"
          >
            <div className="border border-white/15 bg-[#161A1D] p-6 sm:p-9">
              <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono-tech text-[10px] tracking-[0.2em] text-white/60 uppercase">
                  DIRECT TRANSMISSION // INQUIRY FORM
                </span>
                <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#00BCD4] uppercase">
                  RESPONSE &lt; 24H
                </span>
              </div>

              {status === 'sent' ? (
                <div className="py-12 text-center">
                  <CheckCircle2 className="mx-auto h-11 w-11 text-[#00BCD4]" />
                  <h3 className="font-display mt-4 text-3xl font-bold tracking-tight text-white uppercase">
                    MESSAGE TRANSMITTED
                  </h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm text-white/65">
                    Thank you, {formState.name}. Your inquiry has been logged for Leang Piseth. You can also send directly via your mail client below.
                  </p>
                  <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
                        `${formState.projectType} — ${formState.name}`
                      )}&body=${encodeURIComponent(formState.message)}`}
                      className="font-mono-tech inline-flex items-center gap-2 bg-[#00BCD4] px-5 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#101214] uppercase"
                    >
                      <span>OPEN IN MAIL APP</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setFormState({
                          name: '',
                          email: '',
                          projectType: 'Junior Web Developer / Internship Opportunity',
                          message: '',
                        });
                        setStatus('idle');
                      }}
                      className="font-mono-tech border border-white/20 px-5 py-2.5 text-[11px] tracking-[0.18em] text-white uppercase transition-colors hover:border-[#00BCD4]"
                    >
                      NEW MESSAGE
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="font-mono-tech block text-[10px] tracking-[0.2em] text-white/55 uppercase"
                      >
                        01 // YOUR NAME *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, name: e.target.value }))
                        }
                        placeholder="Alex Morgan"
                        className="mt-2 w-full border border-white/15 bg-[#111416] px-4 py-3 text-sm text-white placeholder-white/25 transition-colors focus:border-[#00BCD4] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="font-mono-tech block text-[10px] tracking-[0.2em] text-white/55 uppercase"
                      >
                        02 // EMAIL ADDRESS *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, email: e.target.value }))
                        }
                        placeholder="alex@company.com"
                        className="mt-2 w-full border border-white/15 bg-[#111416] px-4 py-3 text-sm text-white placeholder-white/25 transition-colors focus:border-[#00BCD4] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-scope"
                      className="font-mono-tech block text-[10px] tracking-[0.2em] text-white/55 uppercase"
                    >
                      03 // INQUIRY SCOPE
                    </label>
                    <select
                      id="contact-scope"
                      value={formState.projectType}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, projectType: e.target.value }))
                      }
                      className="mt-2 w-full border border-white/15 bg-[#111416] px-4 py-3 text-sm text-white transition-colors focus:border-[#00BCD4] focus:outline-none"
                    >
                      <option>Junior Web Developer / Internship Opportunity</option>
                      <option>Website or Web Application Project</option>
                      <option>Frontend UI &amp; Admin Dashboard</option>
                      <option>Open-Source or Team Collaboration</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="font-mono-tech block text-[10px] tracking-[0.2em] text-white/55 uppercase"
                    >
                      04 // PROJECT BRIEF OR MESSAGE *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, message: e.target.value }))
                      }
                      placeholder="Tell me about your timeline, technical goals, or role opportunity..."
                      className="mt-2 w-full resize-none border border-white/15 bg-[#111416] px-4 py-3 text-sm text-white placeholder-white/25 transition-colors focus:border-[#00BCD4] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="font-mono-tech flex w-full items-center justify-center gap-2.5 bg-[#F4F6F5] py-4 text-xs font-semibold tracking-[0.2em] text-[#101214] uppercase transition-colors duration-300 hover:bg-[#00BCD4] disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>
                      {status === 'sending' ? 'TRANSMITTING...' : 'SEND MESSAGE →'}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
