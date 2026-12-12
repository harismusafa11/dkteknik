"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { SERVICE_DIVISIONS, buildWhatsAppUrl } from "@/data/content";
import { MaskedHeading, RevealBlock, ScrollAccentLine } from "./MotionPrimitives";

const EASE = [0.22, 1, 0.36, 1] as const;

export function ServicesSection() {
  const [activeId, setActiveId] = useState<(typeof SERVICE_DIVISIONS)[number]["id"]>("petir");
  const prefersReduced = useReducedMotion();

  const current = SERVICE_DIVISIONS.find((d) => d.id === activeId) ?? SERVICE_DIVISIONS[0];

  return (
    <section id="layanan" className="bg-[#f7f9fc] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-8">
          <div className="lg:col-span-7">
            <RevealBlock>
              <p className="font-mono text-xs font-semibold text-[#0b3d78]">
                01 / RUANG LINGKUP PEKERJAAN
              </p>
            </RevealBlock>
            <MaskedHeading className="heading-section mt-2.5 font-extrabold text-[#001e48]">
              Dua Divisi Instalasi Utama dengan Standar Lapangan Terukur
            </MaskedHeading>
          </div>
          <div className="lg:col-span-5">
            <RevealBlock delay={0.1}>
              <p className="text-base text-[#334155] leading-relaxed">
                Pilih bidang pekerjaan di bawah ini untuk melihat rincian layanan pemasangan,
                perbaikan, perawatan berkala, hingga pendampingan sertifikasi yang ditangani
                tim DK TEKNIK.
              </p>
            </RevealBlock>
          </div>
        </div>
        <ScrollAccentLine className="mb-2" />

        {/* Interactive Division Tabs: Unified 2-Column Segmented Control on Mobile, Inline on Desktop */}
        <RevealBlock delay={0.12} className="mt-8">
          <div
            role="tablist"
            aria-label="Pilih divisi layanan DK TEKNIK"
            className="grid grid-cols-2 sm:inline-flex gap-1.5 sm:gap-2 p-1.5 rounded-lg bg-[#e6edf6] border border-[#cfdbe9] w-full sm:w-auto"
          >
            {SERVICE_DIVISIONS.map((div) => {
              const selected = div.id === activeId;
              return (
                <button
                  key={div.id}
                  id={`tab-${div.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`panel-${div.id}`}
                  onClick={() => setActiveId(div.id)}
                  className={`min-h-[54px] sm:min-h-[50px] px-3 sm:px-5 py-2.5 sm:py-3 rounded-md transition-colors text-left sm:flex sm:items-center sm:gap-2.5 ${
                    selected
                      ? "bg-[#001e48] text-white shadow-sm"
                      : "bg-transparent text-[#001e48] hover:bg-white/75"
                  }`}
                >
                  <span
                    className={`block font-mono text-[10px] sm:text-xs font-semibold leading-none mb-1 sm:mb-0 shrink-0 ${
                      selected ? "text-[#fdaf00]" : "text-[#0b3d78]"
                    }`}
                  >
                    {div.code}
                  </span>
                  <span className="block text-[13px] sm:text-base font-bold leading-snug">
                    {div.tabLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </RevealBlock>

        {/* Active Division Split Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            id={`panel-${current.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${current.id}`}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.42, ease: EASE }}
            className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
          >
            {/* Left Sticky Curated Field Photograph */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="overflow-hidden rounded-lg bg-[#001e48] border border-[#dbe3ee]">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <motion.img
                    key={current.image}
                    src={current.image}
                    alt={current.imageAlt}
                    width={680}
                    height={850}
                    loading="lazy"
                    decoding="async"
                    initial={
                      prefersReduced
                        ? { opacity: 1 }
                        : { opacity: 0.4, scale: 1.06, clipPath: "inset(8% 0% 0% 0%)" }
                    }
                    animate={{
                      opacity: 1,
                      scale: 1,
                      clipPath: "inset(0% 0% 0% 0%)",
                    }}
                    transition={{ duration: 0.65, ease: EASE }}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5 bg-[#001e48] text-white">
                  <p className="font-mono text-[11px] font-semibold text-[#fdaf00]">
                    DOKUMENTASI LAPANGAN DK TEKNIK
                  </p>
                  <p className="mt-1.5 text-sm text-slate-200 leading-relaxed">
                    {current.imageCaption}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Technical Scope List */}
            <div className="lg:col-span-7">
              <h3 className="heading-sub font-extrabold text-[#001e48]">
                {current.title}
              </h3>
              <p className="mt-3 text-base text-[#334155] leading-relaxed">
                {current.summary}
              </p>

              <ol className="mt-8 divide-y divide-[#dbe3ee] border-t border-b border-[#dbe3ee] bg-white rounded-lg px-5 sm:px-7">
                {current.items.map((item, idx) => (
                  <motion.li
                    key={item.name}
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.055, ease: EASE }}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                  >
                    <div className="sm:col-span-5 flex items-baseline gap-3">
                      <span className="font-mono text-xs font-semibold text-[#0b3d78] shrink-0">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="font-bold text-[#001e48] text-base">
                        {item.name}
                      </span>
                    </div>
                    <p className="sm:col-span-7 text-sm sm:text-[15px] text-[#334155] leading-relaxed pl-7 sm:pl-0">
                      {item.detail}
                    </p>
                  </motion.li>
                ))}
              </ol>

              <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-4">
                <a
                  href={buildWhatsAppUrl(current.whatsappPreset)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] items-center justify-center rounded bg-[#fdaf00] px-6 py-3 text-sm sm:text-base font-bold text-[#001e48] transition-colors hover:bg-[#e39d00]"
                >
                  {current.ctaText}
                </a>
                <a
                  href="#estimasi"
                  className="inline-flex min-h-[50px] items-center justify-center rounded border border-[#001e48] px-5 py-3 text-sm sm:text-base font-semibold text-[#001e48] transition-colors hover:bg-[#001e48] hover:text-white"
                >
                  Hitung Kebutuhan Lokasi Anda
                </a>
              </div>
              <p className="mt-4 text-sm text-[#334155]">
                Pelajari panduan teknis lengkap:{" "}
                <Link
                  href={
                    current.id === "petir"
                      ? "/blog/jasa-penangkal-petir-terdekat-standar-sni"
                      : "/blog/panduan-paket-cctv-rumah-kantor-pabrik"
                  }
                  className="font-semibold text-[#001e48] underline underline-offset-4 hover:text-[#0b3d78]"
                >
                  {current.id === "petir"
                    ? "Cara Memilih Jasa Penangkal Petir Standar SNI & Earth Tester"
                    : "Panduan Memilih Paket CCTV 2, 4, 8 hingga 16 Channel"}
                </Link>
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
