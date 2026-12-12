"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { NAV_LINKS, SITE_INFO, buildWhatsAppUrl } from "@/data/content";

interface NavbarProps {
  solid?: boolean;
}

export function Navbar({ solid = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(solid);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (solid) {
      setScrolled(true);
      return;
    }
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [solid]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const waHeaderHref = buildWhatsAppUrl(
    "Selamat pagi/siang/malam Tim DK TEKNIK,\n\nSaya ingin berkonsultasi mengenai kebutuhan pemasangan penangkal petir / instalasi CCTV untuk bangunan kami. Mohon informasi jadwal survei lokasi serta estimasi penawarannya. Terima kasih."
  );

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-[#dbe3ee] shadow-[0_6px_24px_-12px_rgba(0,30,72,0.18)]"
            : "bg-[#001e48]/70 border-b border-white/15"
        }`}
      >
        <div className="mx-auto flex h-[68px] sm:h-[74px] max-w-7xl items-center justify-between gap-2 px-3.5 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label={`${SITE_INFO.brandName} Beranda`}
            className="flex items-center py-1 shrink-0"
          >
            <img
              src={scrolled ? "/images/logo-light.webp" : "/images/logo-dark.webp"}
              alt={`${SITE_INFO.brandName} - ${SITE_INFO.tagline}`}
              className="h-9 sm:h-11 w-auto object-contain"
              width={166}
              height={55}
            />
          </Link>

          <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-2.5 text-sm font-medium rounded transition-colors ${
                  scrolled
                    ? "text-[#0b192c] hover:text-[#0b3d78] hover:bg-[#f0f4fa]"
                    : "text-white/95 hover:text-[#fdaf00] hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center">
            <a
              href={waHeaderHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center rounded bg-[#fdaf00] px-5 py-2.5 text-sm font-bold text-[#001e48] transition-colors hover:bg-[#e39d00]"
            >
              Hubungi Kami
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className={`lg:hidden inline-flex min-h-[42px] sm:min-h-[44px] min-w-[76px] sm:min-w-[82px] shrink-0 items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap rounded border px-3 sm:px-3.5 py-2 text-sm font-semibold transition-colors ${
              scrolled
                ? "border-[#001e48]/25 text-[#001e48] bg-white hover:bg-[#f0f4fa]"
                : "border-white/35 text-white bg-[#001e48]/50 hover:bg-white/10"
            }`}
          >
            <span>{menuOpen ? "Tutup" : "Menu"}</span>
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              aria-hidden="true"
            >
              {menuOpen ? (
                <path
                  d="M4 4L14 14M14 4L4 14"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
              ) : (
                <path
                  d="M2.5 4.5H15.5M2.5 9H15.5M2.5 13.5H15.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi mobile"
          className="fixed inset-0 z-[60] lg:hidden"
        >
          <div
            className="absolute inset-0 bg-[#071429]/75"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute top-0 right-0 bottom-0 w-[min(86vw,340px)] max-h-[100dvh] bg-[#001e48] text-white flex flex-col justify-between p-4 sm:p-6 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-2xl overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-3.5 sm:pb-5 border-b border-white/15">
                <img
                  src="/images/logo-dark.webp"
                  alt={SITE_INFO.brandName}
                  width={140}
                  height={46}
                  className="h-8 sm:h-9 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-[40px] sm:min-h-[44px] min-w-[44px] items-center justify-center rounded border border-white/25 px-3 text-xs sm:text-sm font-semibold text-white hover:bg-white/10"
                >
                  Tutup
                </button>
              </div>

              <nav aria-label="Menu mobile" className="mt-3.5 sm:mt-6 flex flex-col gap-0.5 sm:gap-1.5">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[42px] sm:min-h-[46px] items-center justify-between rounded px-3 text-[15px] sm:text-base font-semibold text-white hover:bg-white/10 hover:text-[#fdaf00]"
                  >
                    <span>{link.label}</span>
                  </Link>
                ))}
              </nav>
            </div>

            <div className="mt-4 sm:mt-8 border-t border-white/15 pt-3.5 sm:pt-5 space-y-2.5 sm:space-y-3">
              <p className="text-xs text-slate-300 leading-relaxed">
                {SITE_INFO.address}
                <br />
                Wilayah Layanan: {SITE_INFO.coverage}
              </p>
              <a
                href={waHeaderHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] sm:min-h-[48px] w-full items-center justify-center whitespace-nowrap rounded bg-[#fdaf00] px-3.5 py-2.5 text-[13px] sm:text-sm font-bold text-[#001e48]"
              >
                Hubungi Kami via WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
