"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { SITE_INFO, buildWhatsAppUrl } from "@/data/content";

const EASE = [0.22, 1, 0.36, 1] as const;

const HERO_FACTS = [
  { label: "PENGALAMAN", value: "Berdiri Sejak 2015" },
  { label: "BUKTI UKUR", value: "Uji Earth Tester SNI" },
  { label: "CAKUPAN PROYEK", value: "Seluruh Indonesia" },
  { label: "JAMINAN KUALITAS", value: "Bergaransi Resmi" },
] as const;

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "34%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.2]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.12]);

  const waSurveyHref = buildWhatsAppUrl(
    "Selamat pagi/siang/malam Tim DK TEKNIK,\n\nSaya tertarik untuk berkonsultasi mengenai pemasangan penangkal petir / instalasi CCTV. Mohon arahan teknis serta informasi penjadwalan survei lokasi. Terima kasih."
  );

  return (
    <section
      id="beranda"
      ref={heroRef}
      className="relative min-h-[640px] lg:min-h-[88dvh] flex flex-col justify-between overflow-hidden bg-[#001e48] text-white pt-[74px]"
    >
      {/* Full-Bleed Architectural Photography with Scroll-Driven Depth */}
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none"
      >
        <motion.img
          src="/images/hero-bg.webp"
          alt=""
          width={1280}
          height={720}
          fetchPriority="high"
          decoding="sync"
          style={prefersReduced ? undefined : { y: bgY, scale: bgScale }}
          className="h-full w-full object-cover object-center lg:object-[72%_center] will-change-transform"
        />
        {/* Multi-stop directional scrim guaranteeing WCAG AAA contrast over entire text zone */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(96deg, rgba(0,22,56,0.94) 0%, rgba(0,30,72,0.84) 48%, rgba(0,30,72,0.46) 78%, rgba(0,22,56,0.68) 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-44"
          style={{
            background:
              "linear-gradient(to top, rgba(7,20,41,0.95) 0%, rgba(7,20,41,0) 100%)",
          }}
        />
      </div>

      {/* Main Focal Content */}
      <motion.div
        style={prefersReduced ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-12 sm:pt-20 lg:pt-24 lg:pb-16"
      >
        <div className="max-w-2xl lg:max-w-[660px]">
          <motion.p
            initial={prefersReduced ? { opacity: 1 } : { y: 12 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="text-sm sm:text-base font-semibold text-[#fdaf00] tracking-normal mb-4"
          >
            {SITE_INFO.brandName}: {SITE_INFO.tagline}
          </motion.p>

          <div className="overflow-hidden">
            <motion.h1
              initial={prefersReduced ? { opacity: 1, y: 0 } : { y: 24 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="heading-hero font-extrabold text-white"
            >
              Proteksi Petir Terukur &amp; Instalasi CCTV Rapi untuk Bangunan Anda
            </motion.h1>
          </div>

          <motion.p
            initial={prefersReduced ? { opacity: 1 } : { y: 16 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease: EASE }}
            className="mt-6 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl"
          >
            Mulai dari penangkal petir konvensional dan elektrostatis radius, perbaikan grounding
            teruji Earth Tester, pengurusan Uji Riksa Disnaker, hingga paket CCTV 2 sampai 16
            channel. Dikerjakan teknisi berpengalaman sejak 2015 dengan garansi resmi.
          </motion.p>

          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            className="mt-9 flex flex-col sm:flex-row sm:items-center gap-3.5"
          >
            <a
              href={waSurveyHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center rounded bg-[#fdaf00] px-7 py-3.5 text-base font-bold text-[#001e48] transition-colors hover:bg-[#e39d00]"
            >
              Konsultasi Proyek via WhatsApp
            </a>
            <a
              href="#layanan"
              className="inline-flex min-h-[52px] items-center justify-center rounded border-2 border-white/75 bg-[#001e48]/40 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white hover:text-[#001e48]"
            >
              Lihat Daftar Layanan
            </a>
          </motion.div>

          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-200"
          >
            <span>Survei lokasi &amp; konsultasi teknis</span>
            <span aria-hidden="true" className="text-[#fdaf00]">/</span>
            <span>Material standar SNI &amp; original</span>
            <span aria-hidden="true" className="text-[#fdaf00]">/</span>
            <span>Workshop: Comal, Pemalang</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Architectural Verified Proof Strip anchored at Hero Foot */}
      <div className="relative z-10 border-t border-white/15 bg-[#071429]/85">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/15">
            {HERO_FACTS.map((fact, idx) => (
              <motion.div
                key={fact.label}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.42 + idx * 0.08, ease: EASE }}
                className="py-4 sm:py-5 lg:px-6 first:lg:pl-0"
              >
                <p className="font-mono text-[11px] font-semibold text-[#fdaf00]">
                  {fact.label}
                </p>
                <p className="mt-1 text-sm sm:text-base font-bold text-white">
                  {fact.value}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
