"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { INDUSTRY_SECTORS, buildWhatsAppUrl, type IndustrySector } from "@/data/content";
import { MaskedHeading, RevealBlock } from "./MotionPrimitives";

function SectorIcon({ id }: { id: IndustrySector["id"] }) {
  switch (id) {
    case "pabrik":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="h-11 w-11" aria-hidden="true">
          <path d="M6 40V22L16 28V22L26 28V14H42V40H6Z" fill="#E8EFF8" stroke="#001E48" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M30 14V8H34V14M36 14V6H40V14" stroke="#FDAF00" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="12" y="32" width="5" height="4" fill="#0B3D78" />
          <rect x="21" y="32" width="5" height="4" fill="#0B3D78" />
          <rect x="31" y="22" width="6" height="6" fill="#FDAF00" />
        </svg>
      );
    case "kantor":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="h-11 w-11" aria-hidden="true">
          <rect x="11" y="8" width="26" height="32" rx="1.5" fill="#E8EFF8" stroke="#001E48" strokeWidth="2.2" />
          <path d="M24 3V8" stroke="#FDAF00" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="16" y="14" width="5" height="5" fill="#0B3D78" />
          <rect x="27" y="14" width="5" height="5" fill="#0B3D78" />
          <rect x="16" y="23" width="5" height="5" fill="#0B3D78" />
          <rect x="27" y="23" width="5" height="5" fill="#0B3D78" />
          <rect x="21" y="32" width="6" height="8" fill="#FDAF00" />
        </svg>
      );
    case "rs":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="h-11 w-11" aria-hidden="true">
          <rect x="9" y="11" width="30" height="29" rx="1.5" fill="#E8EFF8" stroke="#001E48" strokeWidth="2.2" />
          <path d="M24 16V26M19 21H29" stroke="#FDAF00" strokeWidth="3" strokeLinecap="round" />
          <rect x="14" y="31" width="6" height="9" fill="#0B3D78" />
          <rect x="28" y="31" width="6" height="9" fill="#0B3D78" />
          <path d="M6 40H42" stroke="#001E48" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "hotel":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="h-11 w-11" aria-hidden="true">
          <rect x="8" y="12" width="22" height="28" fill="#E8EFF8" stroke="#001E48" strokeWidth="2.2" />
          <rect x="30" y="20" width="10" height="20" fill="#D5E3F4" stroke="#001E48" strokeWidth="2.2" />
          <path d="M14 18H18M22 18H26M14 24H18M22 24H26" stroke="#0B3D78" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="16" y="31" width="6" height="9" fill="#FDAF00" />
          <path d="M19 6V12" stroke="#FDAF00" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case "peternakan":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="h-11 w-11" aria-hidden="true">
          <path d="M6 24L24 12L42 24V40H6V24Z" fill="#E8EFF8" stroke="#001E48" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M24 6V12" stroke="#FDAF00" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="17" y="26" width="14" height="14" fill="#FFFFFF" stroke="#0B3D78" strokeWidth="2" />
          <path d="M17 26L31 40M31 26L17 40" stroke="#0B3D78" strokeWidth="1.6" />
        </svg>
      );
    case "sekolah":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="h-11 w-11" aria-hidden="true">
          <path d="M8 22L24 13L40 22V40H8V22Z" fill="#E8EFF8" stroke="#001E48" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="24" cy="24" r="3.5" fill="#FDAF00" />
          <rect x="20" y="31" width="8" height="9" fill="#0B3D78" />
          <path d="M24 7V13" stroke="#FDAF00" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case "hunian":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="h-11 w-11" aria-hidden="true">
          <path d="M7 24L24 10L41 24" stroke="#001E48" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 21V40H36V21" fill="#E8EFF8" stroke="#001E48" strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="20" y="28" width="8" height="12" fill="#FDAF00" />
          <path d="M24 4V10" stroke="#FDAF00" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case "spbu":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="h-11 w-11" aria-hidden="true">
          <path d="M8 18H40V24H8V18Z" fill="#001E48" />
          <path d="M13 24V40M35 24V40M6 40H42" stroke="#001E48" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="20" y="28" width="8" height="12" rx="1" fill="#E8EFF8" stroke="#0B3D78" strokeWidth="2" />
          <path d="M24 7V18" stroke="#FDAF00" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
  }
}

export function IndustrySectorsSection() {
  const [pageIndex, setPageIndex] = useState(0);
  const [perPage, setPerPage] = useState(4);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const updatePerPage = () => {
      if (window.innerWidth < 640) {
        setPerPage(1);
      } else if (window.innerWidth < 1024) {
        setPerPage(2);
      } else {
        setPerPage(4);
      }
    };
    updatePerPage();
    window.addEventListener("resize", updatePerPage);
    return () => window.removeEventListener("resize", updatePerPage);
  }, []);

  const totalPages = Math.ceil(INDUSTRY_SECTORS.length / perPage);
  const safePage = pageIndex % totalPages;
  const visibleSectors = INDUSTRY_SECTORS.slice(
    safePage * perPage,
    safePage * perPage + perPage
  );

  const waSectorHref = buildWhatsAppUrl(
    "Selamat pagi/siang/malam Tim DK TEKNIK,\n\nSaya ingin berkonsultasi mengenai pemasangan penangkal petir / instalasi CCTV untuk sektor usaha/bangunan kami. Mohon arahan teknisnya. Terima kasih."
  );

  function handlePrev() {
    setPageIndex((prev) => (prev - 1 + totalPages) % totalPages);
  }

  function handleNext() {
    setPageIndex((prev) => (prev + 1) % totalPages);
  }

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24 border-y border-[#dbe3ee]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <RevealBlock>
            <p className="font-mono text-xs font-semibold text-[#0b3d78]">
              02 / CAKUPAN SEKTOR BANGUNAN
            </p>
          </RevealBlock>
          <MaskedHeading className="heading-section mt-2 font-extrabold text-[#001e48]">
            Spesialisasi Industri yang Kami Layani
          </MaskedHeading>
          <RevealBlock delay={0.1}>
            <p className="mt-3 text-base text-[#334155] leading-relaxed">
              Berpengalaman sejak 2015 melayani pemasangan penangkal petir &amp; CCTV untuk
              berbagai sektor di seluruh Indonesia.
            </p>
          </RevealBlock>
        </div>

        {/* Interactive Slider Row */}
        <div className="mt-10 relative flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Lihat sektor sebelumnya"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#dbe3ee] bg-white text-[#001e48] shadow-sm transition-colors hover:border-[#001e48] hover:bg-[#001e48] hover:text-white"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M11.5 4L6.5 9L11.5 14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="flex-1 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${perPage}-${safePage}`}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: -24 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
              >
                {visibleSectors.map((sector) => (
                  <div
                    key={sector.id}
                    className="flex flex-col items-center text-center rounded-xl border border-[#dbe3ee] bg-[#f7f9fc] p-6 sm:p-7 transition-colors hover:border-[#0b3d78] hover:bg-white"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-white border border-[#dbe3ee] shadow-xs">
                      <SectorIcon id={sector.id} />
                    </div>
                    <h3 className="mt-4 text-base sm:text-lg font-extrabold text-[#001e48]">
                      {sector.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#334155] leading-relaxed">
                      {sector.desc}
                    </p>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Lihat sektor berikutnya"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#dbe3ee] bg-white text-[#001e48] shadow-sm transition-colors hover:border-[#001e48] hover:bg-[#001e48] hover:text-white"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M6.5 4L11.5 9L6.5 14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Pagination Dots */}
        <div
          role="tablist"
          aria-label="Halaman spesialisasi industri"
          className="mt-5 flex items-center justify-center gap-1"
        >
          {Array.from({ length: totalPages }).map((_, i) => {
            const active = i === safePage;
            return (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Halaman ${i + 1}`}
                onClick={() => setPageIndex(i)}
                className="flex h-7 min-w-[28px] items-center justify-center px-1"
              >
                <span
                  aria-hidden="true"
                  className={`block h-2.5 rounded-full transition-all ${
                    active ? "w-7 bg-[#001e48]" : "w-2.5 bg-[#cbd5e1] hover:bg-[#94a3b8]"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Dual Action CTAs */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <a
            href={waSectorHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded-lg bg-[#001e48] px-6 py-3 text-sm sm:text-base font-bold text-white transition-colors hover:bg-[#0b3d78]"
          >
            Sektor Lainnya? Konsultasi via WhatsApp
          </a>
          <a
            href="#estimasi"
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded-lg border border-[#c8d5e6] bg-white px-6 py-3 text-sm sm:text-base font-bold text-[#001e48] transition-colors hover:border-[#001e48] hover:bg-[#f0f4fa]"
          >
            Hitung Estimasi Kebutuhan
          </a>
        </div>
      </div>
    </section>
  );
}
