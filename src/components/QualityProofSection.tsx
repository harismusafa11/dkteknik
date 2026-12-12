"use client";

import React from "react";
import { QUALITY_ADVANTAGES } from "@/data/content";
import {
  ImageCurtainReveal,
  MaskedHeading,
  RevealBlock,
  ScrollAccentLine,
  ScrollScrubBlock,
} from "./MotionPrimitives";

export function QualityProofSection() {
  return (
    <section id="standar-uji" className="bg-white py-20 sm:py-24 lg:py-28 border-b border-[#dbe3ee]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Real-World Measurement Evidence */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <RevealBlock>
              <p className="font-mono text-xs font-semibold text-[#0b3d78]">
                04 / BUKTI PENGUKURAN LAPANGAN
              </p>
            </RevealBlock>
            <MaskedHeading className="heading-section mt-2.5 font-extrabold text-[#001e48]">
              Nilai Tahanan Tanah Dibuktikan dengan Alat, Bukan Janji
            </MaskedHeading>
            <RevealBlock delay={0.1}>
              <p className="mt-4 text-base text-[#334155] leading-relaxed">
                Kualitas sistem penangkal petir sangat ditentukan oleh rendahnya nilai resistansi
                grounding. Setiap pengerjaan grounding DK TEKNIK diuji langsung menggunakan
                Digital Earth Tester hingga memenuhi standar aman SNI.
              </p>
            </RevealBlock>
            <ScrollAccentLine className="mt-6" />

            <ImageCurtainReveal delay={0.16} className="mt-7">
              <figure className="overflow-hidden rounded-lg border border-[#dbe3ee] bg-[#071429]">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src="/images/earth-tester-068.webp"
                    alt="Alat ukur DUOYI DY4100 Digital Earth Tester menampilkan angka 0.68 Ohm terhubung pada panel busbar tembaga"
                    width={686}
                    height={914}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="p-5 sm:p-6 bg-[#001e48] text-white">
                  <div className="flex items-baseline justify-between gap-4 border-b border-white/15 pb-3.5">
                    <span className="font-mono text-xs font-semibold text-slate-300">
                      HASIL UKUR AKTUAL (DY4100)
                    </span>
                    <span className="font-mono text-2xl sm:text-3xl font-bold text-[#fdaf00]">
                      0.68 &Omega;
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-slate-200 leading-relaxed">
                    Pembacaan langsung pada bak kontrol busbar tembaga di lokasi proyek. Standar
                    SNI mensyaratkan resistansi di bawah 5 Ohm.
                  </p>
                </figcaption>
              </figure>
            </ImageCurtainReveal>
          </div>

          {/* Right Editorial Specification Ledger: 8 Real Client Guarantees */}
          <div className="lg:col-span-7">
            <RevealBlock>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 border-b-2 border-[#001e48]">
                <div>
                  <p className="font-mono text-xs font-semibold text-[#0b3d78]">
                    STANDAR KERJA DK TEKNIK SEJAK 2015
                  </p>
                  <h3 className="mt-1.5 text-2xl font-extrabold text-[#001e48]">
                    8 Komitmen Layanan di Setiap Proyek
                  </h3>
                </div>
                <span className="font-mono text-xs font-semibold text-[#334155]">
                  SNI / ORIGINAL / BERGARANSI
                </span>
              </div>
            </RevealBlock>

            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 border-b border-[#dbe3ee]">
              {QUALITY_ADVANTAGES.map((adv, idx) => (
                <ScrollScrubBlock
                  key={adv.code}
                  fromY={44 + (idx % 2) * 18}
                  fromScale={0.96}
                  className={`py-6 sm:p-6 ${
                    idx % 2 === 0 ? "sm:border-r sm:border-[#dbe3ee] sm:pl-0" : "sm:pr-0"
                  } ${idx < QUALITY_ADVANTAGES.length - 2 ? "sm:border-b sm:border-[#dbe3ee]" : ""}`}
                >
                  <p className="font-mono text-xs font-semibold text-[#0b3d78]">
                    {adv.code}
                  </p>
                  <h4 className="mt-2 text-lg font-bold text-[#001e48] leading-snug">
                    {adv.title}
                  </h4>
                  <p className="mt-2 text-sm sm:text-[15px] text-[#334155] leading-relaxed">
                    {adv.desc}
                  </p>
                </ScrollScrubBlock>
              ))}
            </div>

            {/* Secondary Evidence Row: Earth Tester 1.60 Ohm + Copper Rod */}
            <RevealBlock delay={0.18} className="mt-8">
              <div className="rounded-lg bg-[#f7f9fc] border border-[#dbe3ee] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <img
                  src="/images/earth-tester-160.webp"
                  alt="Uji lapangan Digital Earth Tester menunjukkan nilai 1.60 Ohm"
                  width={112}
                  height={112}
                  loading="lazy"
                  decoding="async"
                  className="h-24 w-24 sm:h-28 sm:w-28 rounded object-cover shrink-0 border border-[#dbe3ee]"
                />
                <div>
                  <p className="font-mono text-xs font-semibold text-[#0b3d78]">
                    DOKUMENTASI PENGUKURAN LAPANGAN LAINNYA: 1.60 &Omega;
                  </p>
                  <p className="mt-1.5 text-sm sm:text-[15px] text-[#334155] leading-relaxed">
                    Di setiap kondisi tanah, baik tanah keras maupun berbatu, tim kami memastikan
                    kedalaman batang tembaga dan sambungan kabel BC terukur akurat sebelum serah
                    terima pekerjaan.
                  </p>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
