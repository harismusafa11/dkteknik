"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { NAV_LINKS, SITE_INFO, buildWhatsAppUrl } from "@/data/content";
import { BLOG_POSTS } from "@/data/blog";
import {
  MaskedHeading,
  ParallaxBackground,
  RevealBlock,
} from "./MotionPrimitives";

const REGIONAL_SEO_LINKS = BLOG_POSTS.filter((p) => p.regionGroup !== "panduan");

export function EmergencyCtaAndFooter() {
  const prefersReduced = useReducedMotion();
  const waHref = buildWhatsAppUrl(
    "Selamat pagi/siang/malam Tim DK TEKNIK,\n\nSaya ingin berkonsultasi mengenai kebutuhan pemasangan atau perawatan penangkal petir dan CCTV. Mohon informasinya. Terima kasih."
  );

  return (
    <>
      {/* Full-Bleed Architectural Dusk Image Banner */}
      <section className="relative overflow-hidden bg-[#001e48] py-20 sm:py-24 lg:py-28 text-white">
        <ParallaxBackground
          src="/images/emergency-bg.webp"
          alt=""
          scrimClassName="bg-gradient-to-r from-[#001638]/95 via-[#001e48]/82 to-[#001e48]/48"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <RevealBlock>
                <p className="font-mono text-xs font-semibold text-[#fdaf00]">
                  JANGKAUAN SELURUH INDONESIA / STANDAR SNI
                </p>
              </RevealBlock>
              <MaskedHeading className="heading-section mt-2.5 font-extrabold text-white">
                Lindungi Bangunan &amp; Pantau Aset Anda Bersama Teknisi Berpengalaman
              </MaskedHeading>
              <RevealBlock delay={0.1}>
                <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed">
                  Mulai dari pemasangan baru, perbaikan grounding, pengurusan Uji Riksa Disnaker,
                  hingga instalasi dan perawatan CCTV. Hubungi tim DK TEKNIK langsung untuk
                  konsultasi dan penawaran proyek Anda.
                </p>
              </RevealBlock>

              <RevealBlock delay={0.18} className="mt-8 flex flex-col sm:flex-row gap-3.5">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[54px] items-center justify-center rounded bg-[#fdaf00] px-7 py-3.5 text-base font-bold text-[#001e48] transition-colors hover:bg-[#e39d00]"
                >
                  Konsultasi via WhatsApp
                </a>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="inline-flex min-h-[54px] items-center justify-center rounded border-2 border-white/75 bg-[#001e48]/45 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white hover:text-[#001e48]"
                >
                  Email: {SITE_INFO.email}
                </a>
              </RevealBlock>
            </div>

            {/* Interactive Workshop Location Map Card */}
            <RevealBlock delay={0.14} className="lg:col-span-5">
              <div className="overflow-hidden rounded-lg border border-white/20 bg-[#071429]/90 shadow-xl">
                <div className="aspect-[16/10] w-full bg-[#071429]">
                  <iframe
                    title="Peta Lokasi Workshop DK TEKNIK Comal Pemalang"
                    src={SITE_INFO.mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
                <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/15">
                  <div>
                    <p className="font-mono text-[11px] font-semibold text-[#fdaf00]">
                      LOKASI WORKSHOP
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-white">
                      {SITE_INFO.address}
                    </p>
                  </div>
                  <a
                    href={SITE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] shrink-0 items-center justify-center rounded border border-white/40 px-4 py-2 text-xs font-bold text-white transition-colors hover:border-[#fdaf00] hover:bg-[#fdaf00] hover:text-[#001e48]"
                  >
                    Buka Peta
                  </a>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Clean, Balanced & Well-Spaced Architectural Footer */}
      <footer className="bg-[#071429] text-slate-200 pt-14 pb-12 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-10 border-b border-white/10">
            {/* Column 1: Brand & Workshop */}
            <div className="md:col-span-5 space-y-4">
              <img
                src="/images/logo-dark.webp"
                alt={`${SITE_INFO.brandName} - ${SITE_INFO.tagline}`}
                width={154}
                height={51}
                loading="lazy"
                decoding="async"
                className="h-11 w-auto object-contain"
              />
              <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
                Spesialis pemasangan penangkal petir konvensional dan elektrostatis, sistem
                grounding terukur Earth Tester, Uji Riksa Disnaker, serta instalasi CCTV
                sejak {SITE_INFO.foundedYear}.
              </p>
              <address className="not-italic text-sm text-slate-300">
                <span className="font-semibold text-white">Workshop:</span>{" "}
                <a
                  href={SITE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#fdaf00] underline decoration-white/30 underline-offset-4 transition-colors"
                >
                  {SITE_INFO.address}
                </a>
              </address>
            </div>

            {/* Column 2: Compact 2-Column Navigation Grid (No tall vertical stack) */}
            <div className="md:col-span-4">
              <p className="font-mono text-xs font-semibold text-[#fdaf00] mb-4">
                NAVIGASI
              </p>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-slate-200 hover:text-[#fdaf00] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/#estimasi"
                    className="text-slate-200 hover:text-[#fdaf00] transition-colors"
                  >
                    Estimasi Proyek
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Direct Contact */}
            <div className="md:col-span-3">
              <p className="font-mono text-xs font-semibold text-[#fdaf00] mb-4">
                KONTAK KAMI
              </p>
              <ul className="space-y-3 text-sm">
                <li>
                  <span className="block text-[11px] font-mono text-slate-400">
                    WHATSAPP / TELEPON
                  </span>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-base font-bold text-white hover:text-[#fdaf00]"
                  >
                    {SITE_INFO.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <span className="block text-[11px] font-mono text-slate-400">
                    EMAIL
                  </span>
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="text-slate-100 hover:text-[#fdaf00]"
                  >
                    {SITE_INFO.email}
                  </a>
                </li>
                <li>
                  <span className="block text-[11px] font-mono text-slate-400 mb-1.5">
                    MEDIA SOSIAL
                  </span>
                  <div className="space-y-2">
                    <a
                      href={SITE_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-slate-100 hover:text-[#fdaf00] transition-colors break-all"
                    >
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                        className="shrink-0"
                      >
                        <rect
                          x="2.5"
                          y="2.5"
                          width="19"
                          height="19"
                          rx="5"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                        <circle
                          cx="12"
                          cy="12"
                          r="4.2"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
                      </svg>
                      <span>{SITE_INFO.instagramHandle}</span>
                    </a>
                    <a
                      href={SITE_INFO.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-slate-100 hover:text-[#fdaf00] transition-colors break-all"
                    >
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                        className="shrink-0"
                      >
                        <path
                          d="M14 13.5H16.5L17.5 9.5H14V7.5C14 6.47 14 5.5 16 5.5H17.5V2.14C17.174 2.097 15.943 2 14.643 2C11.928 2 10 3.657 10 6.7V9.5H7V13.5H10V22H14V13.5Z"
                          fill="currentColor"
                        />
                      </svg>
                      <span>{SITE_INFO.facebookHandle}</span>
                    </a>
                  </div>
                </li>
                <li>
                  <span className="block text-[11px] font-mono text-slate-400">
                    WILAYAH LAYANAN
                  </span>
                  <span className="text-slate-200">{SITE_INFO.coverage}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Subtle Single-Block Regional SEO Links + Copyright */}
          <div className="pt-7 flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-400">
              <span className="font-mono text-[11px] font-semibold text-slate-300 mr-1">
                Area Layanan:
              </span>
              {REGIONAL_SEO_LINKS.map((area, i) => (
                <React.Fragment key={area.slug}>
                  <Link
                    href={`/blog/${area.slug}`}
                    className="hover:text-[#fdaf00] transition-colors"
                  >
                    {area.city}
                  </Link>
                  {i < REGIONAL_SEO_LINKS.length - 1 && (
                    <span aria-hidden="true" className="text-white/20">
                      /
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:pr-20 text-xs text-slate-400">
              <p>
                &copy; {new Date().getFullYear()} {SITE_INFO.brandName}. {SITE_INFO.tagline}.
              </p>
              <p>Berdiri sejak {SITE_INFO.foundedYear} | Comal, Pemalang</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Circular Official WhatsApp Button with Tactile Sonar & Specular Hover Effect */}
      <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] sm:bottom-6 sm:right-6 z-40 group flex items-center gap-3">
        <span
          aria-hidden="true"
          className="hidden sm:inline-flex items-center rounded-md bg-[#001e48] px-3.5 py-2 text-xs font-bold text-white shadow-lg border border-white/15 opacity-0 translate-x-3 pointer-events-none transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
        >
          Konsultasi via WhatsApp
        </span>

        <motion.a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Hubungi WhatsApp DK TEKNIK di ${SITE_INFO.whatsappDisplay}`}
          title="Konsultasi via WhatsApp"
          initial={prefersReduced ? { opacity: 1 } : { scale: 0.75, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          whileHover={prefersReduced ? undefined : { scale: 1.12, y: -4 }}
          whileTap={prefersReduced ? undefined : { scale: 0.93 }}
          className="relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25d366] shadow-[0_10px_28px_rgba(37,211,102,0.48)] ring-2 ring-white/90 transition-shadow duration-300 hover:shadow-[0_14px_36px_rgba(37,211,102,0.72)] hover:bg-[#1ebe5d]"
        >
          {/* Ambient sonar pulse ring (hover-amplified, smooth) */}
          {!prefersReduced && (
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.32], opacity: [0.5, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
              className="absolute inset-0 rounded-full border-2 border-[#25d366] pointer-events-none"
            />
          )}

          {/* Subtle specular highlight sheen */}
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/25 to-white/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none"
          />

          <motion.svg
            width="30"
            height="30"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            className="relative z-10 transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-105"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M16.003 3.2C8.943 3.2 3.2 8.943 3.2 16.003C3.2 18.258 3.79 20.46 4.91 22.398L3.09 29.04L9.89 27.256C11.758 28.275 13.86 28.811 16.003 28.811C23.063 28.811 28.806 23.068 28.806 16.008C28.806 8.948 23.063 3.2 16.003 3.2ZM22.36 20.49C22.095 21.235 20.818 21.915 20.22 22.005C19.67 22.087 18.975 22.122 18.208 21.878C17.743 21.73 17.147 21.533 16.384 21.204C13.175 19.818 11.08 16.588 10.92 16.374C10.76 16.16 9.61 14.633 9.61 13.053C9.61 11.473 10.438 10.697 10.731 10.377C11.024 10.057 11.371 9.977 11.584 9.977C11.797 9.977 12.011 9.979 12.198 9.988C12.395 9.998 12.66 9.913 12.92 10.538C13.187 11.18 13.827 12.755 13.907 12.915C13.987 13.075 14.041 13.262 13.934 13.476C13.827 13.69 13.774 13.823 13.614 14.01C13.454 14.197 13.277 14.427 13.133 14.571C12.973 14.731 12.806 14.904 12.993 15.225C13.18 15.545 13.824 16.597 14.778 17.448C16.004 18.541 17.037 18.88 17.357 19.04C17.677 19.2 17.864 19.173 18.051 18.96C18.238 18.746 18.851 18.025 19.065 17.705C19.278 17.385 19.492 17.438 19.785 17.545C20.078 17.652 21.652 18.426 21.972 18.586C22.292 18.746 22.506 18.826 22.586 18.96C22.666 19.093 22.666 19.745 22.36 20.49Z"
              fill="#FFFFFF"
            />
          </motion.svg>
        </motion.a>
      </div>
    </>
  );
}
