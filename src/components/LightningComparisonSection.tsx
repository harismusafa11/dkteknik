"use client";

import React from "react";
import { LIGHTNING_COMPARISON, buildWhatsAppUrl } from "@/data/content";
import {
  ImageCurtainReveal,
  MaskedHeading,
  ParallaxBackground,
  RevealBlock,
  ScrollAccentLine,
  ScrollScrubBlock,
} from "./MotionPrimitives";

export function LightningComparisonSection() {
  const waDisnakerHref = buildWhatsAppUrl(
    "Selamat pagi/siang/malam Tim DK TEKNIK,\n\nKami membutuhkan konsultasi terkait pengurusan Sertifikasi / Uji Riksa Disnaker untuk sistem penyalur petir bangunan kami. Mohon informasi persyaratan dan estimasinya. Terima kasih."
  );

  return (
    <section
      id="sistem-petir"
      className="relative overflow-hidden bg-[#001e48] py-16 sm:py-20 lg:py-22 text-white"
    >
      {/* Full-Bleed Industrial Background Photo with Scroll-Driven Parallax */}
      <ParallaxBackground
        src="/images/systems-bg.webp"
        alt=""
        scrimClassName="bg-gradient-to-b from-[#001638]/90 via-[#001e48]/78 to-[#071429]/90"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <RevealBlock>
            <p className="font-mono text-xs font-semibold text-[#fdaf00]">
              03 / PANDUAN PEMILIHAN SISTEM PROTEKSI
            </p>
          </RevealBlock>
          <MaskedHeading className="heading-section mt-2.5 font-extrabold text-white">
            Konvensional Splitzen atau Elektrostatis Radius: Pilih Sesuai Skala Bangunan
          </MaskedHeading>
          <RevealBlock delay={0.1}>
            <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed">
              Setiap struktur bangunan memiliki tingkat risiko sambaran dan luas cakupan yang
              berbeda. Berikut perbandingan teknis dua sistem utama yang kami pasang agar
              investasi proteksi tepat sasaran.
            </p>
          </RevealBlock>
          <ScrollAccentLine className="mt-7 max-w-md" />
        </div>

        {/* Two Distinct Architectural Engineering Columns with Continuous Scroll-Driven Scrub */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-8">
          {LIGHTNING_COMPARISON.map((system, idx) => (
            <ScrollScrubBlock
              key={system.id}
              fromX={idx === 0 ? -42 : 42}
              fromY={68}
              fromScale={0.93}
              className="flex flex-col justify-between rounded-lg border border-white/20 bg-[#071429]/82 overflow-hidden"
            >
              <div>
                <ImageCurtainReveal delay={idx * 0.1}>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#001e48]">
                    <img
                      src={system.image}
                      alt={system.imageAlt}
                      width={800}
                      height={500}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </ImageCurtainReveal>

                <div className="p-6 sm:p-8">
                  <p className="font-mono text-[11px] font-semibold text-[#fdaf00]">
                    {system.badge}
                  </p>
                  <h3 className="mt-2 text-2xl font-extrabold text-white leading-snug">
                    {system.name}
                  </h3>

                  <div className="mt-4 border-t border-white/15 pt-4">
                    <p className="text-xs font-mono font-semibold text-slate-300">
                      DIREKOMENDASIKAN UNTUK
                    </p>
                    <p className="mt-1 text-sm sm:text-base font-medium text-white">
                      {system.idealFor}
                    </p>
                  </div>

                  <p className="mt-4 text-sm sm:text-[15px] text-slate-200 leading-relaxed">
                    {system.mechanism}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/15 pt-5">
                    {system.specs.map((spec) => (
                      <li
                        key={spec}
                        className="flex items-start gap-3 text-sm text-slate-100 leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#fdaf00]"
                        />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6 sm:px-8 sm:pb-8">
                <a
                  href={buildWhatsAppUrl(system.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex min-h-[48px] w-full items-center justify-center rounded px-5 py-3 text-sm sm:text-base font-bold transition-colors ${
                    idx === 1
                      ? "bg-[#fdaf00] text-[#001e48] hover:bg-[#e39d00]"
                      : "border-2 border-white/75 text-white hover:bg-white hover:text-[#001e48]"
                  }`}
                >
                  Konsultasikan {idx === 0 ? "Sistem Konvensional" : "Sistem Elektrostatis"}
                </a>
              </div>
            </ScrollScrubBlock>
          ))}
        </div>

        {/* Integrated Disnaker Certification Technical Banner */}
        <RevealBlock delay={0.18} className="mt-8">
          <div className="rounded-lg border border-[#fdaf00]/45 bg-[#001e48]/95 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold text-[#fdaf00]">
                LEGALITAS K3 &amp; KELAYAKAN OPERASI BANGUNAN
              </p>
              <h3 className="mt-1.5 text-xl sm:text-2xl font-bold text-white">
                Butuh Pengurusan Sertifikasi Uji Riksa Disnaker untuk Gedung atau Pabrik?
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-200 leading-relaxed">
                Untuk gedung perkantoran, pabrik, rumah sakit, dan fasilitas komersial, DK TEKNIK
                melayani pengurusan dokumen kelayakan K3 instalasi penyalur petir (Disnaker)
                lengkap dengan hasil uji tahanan tanah Earth Tester.
              </p>
            </div>
            <a
              href={waDisnakerHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] shrink-0 items-center justify-center rounded bg-white px-6 py-3 text-sm sm:text-base font-bold text-[#001e48] transition-colors hover:bg-[#fdaf00]"
            >
              Tanya Persyaratan Disnaker
            </a>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
