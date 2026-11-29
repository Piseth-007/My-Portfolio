import React from 'react';

/**
 * Bespoke high-contrast editorial UI & architectural system previews
 * tailored to Leang Piseth's real projects on GitHub & Render/Vercel.
 */
export default function ProjectArtwork({ type, project }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111416] text-[#F4F6F5] select-none">
      {/* Subtle architectural grid background inside frame */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(221,227,226,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(221,227,226,0.14) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Top Browser / System Frame Chrome */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 bg-[#161A1D] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-[#00BCD4]" />
          <span className="font-mono-tech ml-2 truncate text-[9px] tracking-[0.16em] text-white/55 uppercase">
            {project.demo
              ? project.demo.replace('https://', '').replace(/\/$/, '')
              : `${project.id} // ${project.category}`}
          </span>
        </div>
        <span className="font-mono-tech shrink-0 text-[9px] tracking-[0.18em] text-[#00BCD4] uppercase">
          {project.demo ? '● LIVE' : `BUILD_${project.year}`}
        </span>
      </div>

      {/* Real Uploaded Project Screenshot when available */}
      {project.image ? (
        <div className="relative z-10 h-[calc(100%-37px)] w-full overflow-hidden bg-[#111416]">
          <img
            src={project.image}
            alt={`${project.title} live interface screenshot`}
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
        </div>
      ) : (
        /* Bespoke Application Composition per Project */
        <div className="relative z-10 flex h-[calc(100%-37px)] flex-col justify-between p-5 sm:p-7">
        {type === 'botaniq' && (
          <div className="grid h-full grid-cols-12 gap-4">
            {/* Editorial Botanical Storefront Card */}
            <div className="col-span-7 flex flex-col justify-between border border-white/12 bg-[#F4F6F5] p-4 text-[#101214] sm:p-5">
              <div className="font-mono-tech flex items-center justify-between text-[8px] tracking-[0.2em] uppercase">
                <span className="font-bold text-[#101214]">BOTANIQ // SKINCARE</span>
                <span className="border border-[#101214]/25 px-1.5 py-0.5 text-[#101214]">
                  EN / ខ្មែរ
                </span>
              </div>

              <div>
                <div className="font-mono-tech text-[8px] tracking-[0.18em] text-[#00BCD4] uppercase">
                  BOTANICAL FORMULATION · 50ML
                </div>
                <div className="font-display mt-1 text-3xl leading-[0.9] font-extrabold uppercase sm:text-4xl">
                  CENTELLA BARRIER SERUM
                </div>
                <p className="mt-1.5 text-[10px] leading-relaxed text-[#101214]/70">
                  React 19 + Laravel 11 Sanctum storefront with Cloudinary media, OAuth 2.0 & printable receipts.
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-[#DDE3E2] pt-2.5">
                <div>
                  <span className="font-display text-2xl font-bold">$28.00</span>
                  <span className="font-mono-tech ml-2 text-[8px] text-[#929A9C]">IN STOCK</span>
                </div>
                <span className="bg-[#101214] px-3 py-1.5 font-mono text-[8px] tracking-[0.18em] text-[#F4F6F5] uppercase">
                  CHECKOUT →
                </span>
              </div>
            </div>

            {/* Bakong KHQR + Telegram Order Telemetry */}
            <div className="col-span-5 flex flex-col justify-between border border-white/12 bg-[#161A1D] p-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-2 font-mono text-[8px]">
                <span className="tracking-[0.16em] text-white/70 uppercase">BAKONG KHQR</span>
                <span className="text-[#00BCD4]">SANCTUM API</span>
              </div>

              {/* Stylized QR Matrix */}
              <div className="my-auto flex flex-col items-center justify-center py-2">
                <div className="grid grid-cols-5 gap-1 border border-[#00BCD4]/50 bg-white/5 p-2.5">
                  {[
                    1, 1, 0, 1, 1,
                    1, 0, 1, 0, 1,
                    0, 1, 1, 1, 0,
                    1, 0, 1, 0, 1,
                    1, 1, 0, 1, 1,
                  ].map((bit, i) => (
                    <span
                      key={i}
                      className={`h-2.5 w-2.5 ${
                        bit ? 'bg-[#00BCD4]' : 'bg-white/12'
                      }`}
                    />
                  ))}
                </div>
                <span className="font-mono-tech mt-2 text-[8px] tracking-[0.16em] text-white/60 uppercase">
                  DYNAMIC QR + ABA PAYWAY
                </span>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[8px]">
                <span className="text-white/45">TELEGRAM BOT</span>
                <span className="text-[#00BCD4]">INSTANT ALERT ✓</span>
              </div>
            </div>
          </div>
        )}

        {type === 'admission' && (
          <div className="grid h-full grid-cols-12 gap-4">
            <div className="col-span-5 flex flex-col justify-between border border-white/12 bg-[#F4F6F5] p-4 text-[#101214]">
              <div>
                <div className="font-mono-tech text-[8px] tracking-[0.2em] text-[#00BCD4] uppercase">
                  VUE.JS PORTAL // STUDENT_REG
                </div>
                <div className="font-display mt-1.5 text-2xl leading-none font-extrabold uppercase">
                  UNIVERSITY REGISTRATION
                </div>
                <div className="mt-3 space-y-1.5 border-t border-[#DDE3E2] pt-2.5">
                  <div className="font-mono-tech flex justify-between text-[9px]">
                    <span className="text-[#929A9C]">FACULTY</span>
                    <span className="font-semibold">ITE / ENG</span>
                  </div>
                  <div className="font-mono-tech flex justify-between text-[9px]">
                    <span className="text-[#929A9C]">API STATUS</span>
                    <span className="font-semibold text-[#00BCD4]">200 OK</span>
                  </div>
                </div>
              </div>
              <div className="bg-[#101214] px-2.5 py-1.5 text-center font-mono text-[8px] tracking-[0.2em] text-[#F4F6F5] uppercase">
                ENROLLMENT VERIFIED →
              </div>
            </div>

            <div className="col-span-7 flex flex-col justify-between border border-white/12 bg-[#171B1E] p-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="font-mono-tech text-[9px] tracking-[0.16em] text-white/60 uppercase">
                  PHP REST API // REGISTRATION QUEUE
                </span>
                <span className="font-mono-tech text-[9px] text-[#00BCD4]">DECOUPLED</span>
              </div>

              <div className="space-y-2 py-2">
                {[
                  ['REG-2026-01', 'Information Tech Eng', 'APPROVED'],
                  ['REG-2026-02', 'Computer Science', 'PENDING'],
                  ['REG-2026-03', 'Data Engineering', 'APPROVED'],
                ].map(([code, dept, st]) => (
                  <div
                    key={code}
                    className="flex items-center justify-between border border-white/8 bg-white/[0.03] px-3 py-2 text-[10px]"
                  >
                    <span className="font-mono-tech text-white/90">{code}</span>
                    <span className="text-white/55">{dept}</span>
                    <span
                      className={`font-mono-tech text-[8px] tracking-widest ${
                        st === 'APPROVED' ? 'text-[#00BCD4]' : 'text-white/50'
                      }`}
                    >
                      {st}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-2">
                <span className="font-mono-tech text-[8px] text-white/45 uppercase">
                  FRONTEND + API DUAL REPOSITORIES
                </span>
                <div className="h-1.5 w-24 bg-white/10">
                  <div className="h-full w-4/5 bg-[#00BCD4]" />
                </div>
              </div>
            </div>
          </div>
        )}

        {type === 'hotel' && (
          <div className="grid h-full grid-cols-12 gap-4">
            <div className="col-span-7 flex flex-col justify-between border border-white/12 bg-[#F4F6F5] p-5 text-[#101214]">
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[9px] tracking-[0.2em] text-[#929A9C] uppercase">
                  KHMERSTAY // SIEM REAP & PHNOM PENH
                </span>
                <span className="font-mono-tech border border-[#101214] px-2 py-0.5 text-[8px] uppercase">
                  VUE.JS
                </span>
              </div>
              <div>
                <div className="font-display text-3xl leading-[0.9] font-extrabold uppercase sm:text-4xl">
                  HERITAGE SANCTUARY RESORT
                </div>
                <p className="mt-2 text-[11px] text-[#101214]/70">
                  Cambodia-inspired boutique hotel reservation experience with responsive room filtering & instant stay booking.
                </p>
              </div>
              <div className="grid grid-cols-3 border-t border-[#DDE3E2] pt-3">
                <div>
                  <div className="font-mono-tech text-[8px] text-[#929A9C]">CHECK-IN</div>
                  <div className="font-mono-tech text-[10px] font-semibold">14 DEC</div>
                </div>
                <div>
                  <div className="font-mono-tech text-[8px] text-[#929A9C]">CHECK-OUT</div>
                  <div className="font-mono-tech text-[10px] font-semibold">18 DEC</div>
                </div>
                <div className="flex items-center justify-center bg-[#00BCD4] font-mono text-[9px] font-semibold text-[#101214]">
                  BOOK STAY →
                </div>
              </div>
            </div>

            <div className="col-span-5 flex flex-col justify-between border border-white/12 bg-[#161A1D] p-4">
              <div className="font-mono-tech text-[9px] tracking-[0.18em] text-white/60 uppercase">
                STAY CALENDAR
              </div>
              <div className="grid grid-cols-7 gap-1 py-2 text-center font-mono text-[9px]">
                {Array.from({ length: 21 }).map((_, idx) => {
                  const selected = idx >= 8 && idx <= 12;
                  return (
                    <div
                      key={idx}
                      className={`py-1.5 ${
                        selected
                          ? 'bg-[#00BCD4] font-bold text-[#101214]'
                          : 'border border-white/10 text-white/60'
                      }`}
                    >
                      {idx + 6}
                    </div>
                  );
                })}
              </div>
              <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[9px]">
                <span className="text-white/50">VERCEL LIVE</span>
                <span className="text-[#00BCD4]">$125 / NIGHT</span>
              </div>
            </div>
          </div>
        )}

        {type === 'roomkhmer' && (
          <div className="grid h-full grid-cols-12 gap-4">
            <div className="col-span-8 flex flex-col justify-between border border-white/12 bg-[#161A1D] p-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="font-mono-tech text-[9px] tracking-[0.18em] text-[#00BCD4] uppercase">
                  ROOMKHMER // PHNOM PENH DISTRICTS
                </span>
                <span className="font-mono-tech text-[9px] text-white/50">FIREBASE SYNC</span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 py-2">
                {[
                  ['TOUL KORK (RUPP)', '$110 / MO', 'NEAR CAMPUS', true],
                  ['BOEUNG KENG KANG', '$185 / MO', 'FURNISHED STUDIO', true],
                  ['SEN SOK', '$95 / MO', 'WI-FI + PARKING', false],
                  ['CHAMKAR MON', '$150 / MO', 'BALCONY UNIT', false],
                ].map(([district, price, note, highlight]) => (
                  <div
                    key={district}
                    className={`border p-2.5 ${
                      highlight
                        ? 'border-[#00BCD4]/60 bg-[#00BCD4]/10'
                        : 'border-white/10 bg-white/[0.02]'
                    }`}
                  >
                    <div className="flex justify-between font-mono text-[9px]">
                      <span className="font-bold text-white">{district}</span>
                      <span className="text-[#00BCD4]">{price}</span>
                    </div>
                    <div className="font-mono-tech mt-1.5 text-[8px] tracking-wider text-white/55">
                      {note}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[8px] text-white/50">
                <span>BUILT FOR STUDENTS & WORKERS</span>
                <span className="text-[#00BCD4]">REACT + FIREBASE</span>
              </div>
            </div>

            <div className="col-span-4 flex flex-col justify-between border border-white/12 bg-[#F4F6F5] p-4 text-[#101214]">
              <div>
                <div className="font-mono-tech text-[8px] tracking-[0.18em] text-[#929A9C] uppercase">
                  QUICK FILTER
                </div>
                <div className="font-display mt-1.5 text-2xl leading-none font-extrabold uppercase">
                  VERIFIED ROOMS
                </div>
                <div className="mt-3 space-y-1.5 border-t border-[#DDE3E2] pt-2.5 font-mono text-[9px]">
                  <div className="flex justify-between">
                    <span>A/C & Wi-Fi</span>
                    <span className="text-[#00BCD4]">✓</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Moto Parking</span>
                    <span className="text-[#00BCD4]">✓</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Student Rate</span>
                    <span className="text-[#00BCD4]">✓</span>
                  </div>
                </div>
              </div>
              <div className="bg-[#101214] py-1.5 text-center font-mono text-[8px] tracking-[0.18em] text-[#F4F6F5] uppercase">
                VIEW LISTINGS →
              </div>
            </div>
          </div>
        )}

        {type === 'inventory' && (
          <div className="flex h-full flex-col justify-between border border-white/12 bg-[#161A1D] p-4">
            <div className="grid grid-cols-3 gap-3 border-b border-white/10 pb-3">
              <div className="border border-white/10 bg-white/[0.03] p-2.5">
                <div className="font-mono-tech text-[8px] text-white/50">ENGINE</div>
                <div className="font-display mt-0.5 text-2xl font-bold text-white">PHP + MYSQL</div>
              </div>
              <div className="border border-white/10 bg-white/[0.03] p-2.5">
                <div className="font-mono-tech text-[8px] text-white/50">AUTH GUARD</div>
                <div className="font-display mt-0.5 text-2xl font-bold text-[#00BCD4]">ACTIVE</div>
              </div>
              <div className="border border-white/10 bg-white/[0.03] p-2.5">
                <div className="font-mono-tech text-[8px] text-white/50">SCHEMA</div>
                <div className="font-display mt-0.5 text-2xl font-bold text-white">RELATIONAL</div>
              </div>
            </div>

            <div className="space-y-1.5 py-2 font-mono text-[9px]">
              {[
                ['SKU-INV-101', 'Botanical Cleanser Batch', '+180 UNITS', 'IN STOCK'],
                ['SKU-INV-104', 'POS Thermal Receipt Roll', '+95 UNITS', 'VERIFIED'],
                ['SKU-INV-109', 'Hydrating Serum 30ml', 'LOW (12)', 'REORDER'],
              ].map(([sku, name, delta, tag], idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between border border-white/8 bg-[#F4F6F5]/[0.03] px-3 py-2"
                >
                  <span className="text-[#00BCD4]">{sku}</span>
                  <span className="text-white/85">{name}</span>
                  <span className="text-white/70">{delta}</span>
                  <span className="border border-white/15 px-1.5 py-0.5 text-[8px] text-white/60">
                    {tag}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[8px] text-white/45 uppercase">
              <span>INVENTORY-STOCK-PHP & SOLIS-SKIN</span>
              <span className="text-[#00BCD4]">TAILWIND + JQUERY</span>
            </div>
          </div>
        )}
        </div>
      )}
    </div>
  );
}
