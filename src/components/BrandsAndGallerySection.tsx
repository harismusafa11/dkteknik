"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  CLIENT_PORTFOLIO,
  GALLERY_PHOTOS,
} from "@/data/content";
import {
  ImageCurtainReveal,
  MaskedHeading,
  RevealBlock,
  ScrollAccentLine,
  ScrollScrubBlock,
} from "./MotionPrimitives";

const PORTFOLIO_TABS = [
  { id: "klien", label: "Proyek Klien", count: CLIENT_PORTFOLIO.length },
  { id: "teknis", label: "Detail Teknis & Uji Ukur", count: GALLERY_PHOTOS.length },
] as const;

type PortfolioTabId = (typeof PORTFOLIO_TABS)[number]["id"];

const FILTER_OPTIONS = [
  { id: "all", label: "Semua" },
  { id: "petir", label: "Penangkal Petir" },
  { id: "grounding", label: "Grounding & Uji" },
  { id: "cctv", label: "Instalasi CCTV" },
] as const;

type FilterId = (typeof FILTER_OPTIONS)[number]["id"];

interface LightboxItem {
  id: string;
  src: string;
  title: string;
  categoryLabel: string;
  caption: string;
}

export function BrandsAndGallerySection() {
  const [activeTab, setActiveTab] = useState<PortfolioTabId>("klien");
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");
  const [selectedItem, setSelectedItem] = useState<LightboxItem | null>(null);
  const [lightboxList, setLightboxList] = useState<LightboxItem[]>([]);
  const prefersReduced = useReducedMotion();

  const filteredPhotos = useMemo(() => {
    if (activeFilter === "all") return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  function openClientLightbox(idx: number) {
    const list: LightboxItem[] = CLIENT_PORTFOLIO.map((c) => ({
      id: c.id,
      src: c.src,
      title: c.clientName,
      categoryLabel: `Portofolio Klien / ${c.sector}`,
      caption: c.caption,
    }));
    setLightboxList(list);
    setSelectedItem(list[idx]);
  }

  function openGalleryLightbox(idx: number) {
    const list: LightboxItem[] = filteredPhotos.map((p) => ({
      id: p.id,
      src: p.src,
      title: p.title,
      categoryLabel: p.categoryLabel,
      caption: p.caption,
    }));
    setLightboxList(list);
    setSelectedItem(list[idx]);
  }

  useEffect(() => {
    if (!selectedItem || lightboxList.length === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedItem(null);
      } else if (e.key === "ArrowRight") {
        const idx = lightboxList.findIndex((p) => p.id === selectedItem.id);
        if (idx >= 0) {
          setSelectedItem(lightboxList[(idx + 1) % lightboxList.length]);
        }
      } else if (e.key === "ArrowLeft") {
        const idx = lightboxList.findIndex((p) => p.id === selectedItem.id);
        if (idx >= 0) {
          setSelectedItem(
            lightboxList[(idx - 1 + lightboxList.length) % lightboxList.length]
          );
        }
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedItem, lightboxList]);

  return (
    <section
      id="dokumentasi"
      className="overflow-x-clip bg-[#f7f9fc] py-16 sm:py-20 lg:py-24 border-b border-[#dbe3ee]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Unified Portfolio & Technical Field Documentation */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <RevealBlock>
                <p className="font-mono text-xs font-semibold text-[#0b3d78]">
                  07 / PORTOFOLIO &amp; DOKUMENTASI LAPANGAN
                </p>
              </RevealBlock>
              <MaskedHeading className="heading-section mt-2.5 font-extrabold text-[#001e48]">
                Dipercaya Perusahaan, Plant Industri &amp; Fasilitas Publik
              </MaskedHeading>
            </div>

            {/* Clean Segmented Switch between Client Portfolio and Technical Docs */}
            <div
              role="tablist"
              aria-label="Pilih tampilan portofolio atau dokumentasi teknis"
              className="grid grid-cols-2 sm:inline-flex gap-1.5 p-1.5 rounded-lg bg-[#e6edf6] border border-[#cfdbe9] w-full sm:w-auto shrink-0"
            >
              {PORTFOLIO_TABS.map((tab) => {
                const selected = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-[46px] px-4 py-2.5 rounded-md text-xs sm:text-sm font-bold transition-colors ${
                      selected
                        ? "bg-[#001e48] text-white shadow-sm"
                        : "bg-transparent text-[#001e48] hover:bg-white/75"
                    }`}
                  >
                    {tab.label}{" "}
                    <span
                      className={`ml-1 font-mono text-[11px] ${
                        selected ? "text-[#fdaf00]" : "text-[#0b3d78]"
                      }`}
                    >
                      ({tab.count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <ScrollAccentLine className="mt-6" />

          <AnimatePresence mode="wait">
            {activeTab === "klien" ? (
              <motion.div
                key="tab-klien"
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
              >
                {CLIENT_PORTFOLIO.map((client, idx) => (
                  <ScrollScrubBlock
                    key={client.id}
                    fromY={48 + (idx % 3) * 14}
                    fromScale={0.95}
                  >
                    <article className="group relative overflow-hidden rounded-xl bg-[#071429] border border-[#001e48]/15 shadow-[0_10px_30px_-12px_rgba(0,30,72,0.28)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-14px_rgba(0,30,72,0.42)]">
                      <button
                        type="button"
                        onClick={() => openClientLightbox(idx)}
                        className="relative block w-full aspect-[4/5] overflow-hidden text-left cursor-zoom-in"
                      >
                        <img
                          src={client.src}
                          alt={`${client.clientName} - ${client.sector}`}
                          width={960}
                          height={1200}
                          loading="lazy"
                          decoding="async"
                          style={{
                            objectPosition: client.objectPosition || "center center",
                          }}
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />

                        <div
                          aria-hidden="true"
                          className="absolute inset-0 transition-opacity duration-300"
                          style={{
                            background:
                              "linear-gradient(to top, rgba(0,22,56,0.97) 0%, rgba(0,22,56,0.78) 38%, rgba(0,22,56,0.16) 68%, rgba(0,22,56,0.04) 100%)",
                          }}
                        />

                        <span className="absolute top-4 left-4 rounded bg-[#001e48]/88 px-3 py-1 font-mono text-[11px] font-semibold text-[#fdaf00] border border-white/15">
                          PROYEK {String(idx + 1).padStart(2, "0")}
                        </span>

                        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                          <p className="font-mono text-[11px] font-semibold text-[#fdaf00] tracking-wide">
                            {client.sector.toUpperCase()}
                          </p>
                          <h3 className="mt-1.5 font-display text-xl sm:text-[22px] font-extrabold text-white leading-snug">
                            {client.clientName}
                          </h3>
                          <p className="mt-2 text-sm text-slate-200 leading-relaxed line-clamp-2">
                            {client.caption}
                          </p>
                        </div>

                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#fdaf00] transition-transform duration-300 ease-out group-hover:scale-x-100"
                        />
                      </button>
                    </article>
                  </ScrollScrubBlock>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="tab-teknis"
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8"
              >
                <div
                  role="group"
                  aria-label="Filter kategori dokumentasi lapangan"
                  className="flex flex-wrap gap-2"
                >
                  {FILTER_OPTIONS.map((opt) => {
                    const active = activeFilter === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setActiveFilter(opt.id)}
                        className={`min-h-[44px] rounded px-4 py-2 text-sm font-semibold transition-colors border ${
                          active
                            ? "bg-[#001e48] text-white border-[#001e48]"
                            : "bg-white text-[#001e48] border-[#c8d5e6] hover:border-[#001e48]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {filteredPhotos.length === 0 ? (
                  <div className="mt-8 rounded-lg border border-[#dbe3ee] bg-white p-10 text-center">
                    <p className="text-base font-semibold text-[#001e48]">
                      Tidak ada foto pada kategori yang dipilih.
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveFilter("all")}
                      className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded bg-[#001e48] px-5 py-2.5 text-sm font-bold text-white"
                    >
                      Tampilkan Semua Dokumentasi
                    </button>
                  </div>
                ) : (
                  <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredPhotos.map((photo, idx) => (
                      <ImageCurtainReveal key={photo.id} delay={(idx % 3) * 0.06}>
                        <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#dbe3ee] bg-white">
                          <button
                            type="button"
                            onClick={() => openGalleryLightbox(idx)}
                            aria-label={`Lihat foto penuh: ${photo.title}`}
                            className="relative aspect-[4/3] w-full overflow-hidden bg-[#071429] text-left block cursor-zoom-in"
                          >
                            <img
                              src={photo.src}
                              alt={photo.title}
                              width={800}
                              height={600}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </button>
                          <div className="flex flex-1 flex-col p-5">
                            <p className="font-mono text-[11px] font-semibold text-[#0b3d78]">
                              {photo.categoryLabel.toUpperCase()}
                            </p>
                            <h3 className="mt-1.5 text-lg font-bold text-[#001e48]">
                              {photo.title}
                            </h3>
                            <p className="mt-2 text-sm text-[#334155] leading-relaxed">
                              {photo.caption}
                            </p>
                          </div>
                        </article>
                      </ImageCurtainReveal>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Keyboard-Accessible Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#071429]/92 p-4 sm:p-6"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full overflow-hidden rounded-lg bg-[#001e48] border border-white/20 text-white shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/15 px-5 py-3.5">
                <div>
                  <p className="font-mono text-[11px] font-semibold text-[#fdaf00]">
                    {selectedItem.categoryLabel.toUpperCase()}
                  </p>
                  <p className="text-base font-bold text-white">{selectedItem.title}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded border border-white/30 px-4 text-sm font-bold text-white hover:bg-white hover:text-[#001e48]"
                >
                  Tutup (Esc)
                </button>
              </div>
              <div className="bg-[#071429] flex items-center justify-center max-h-[68vh] overflow-hidden">
                <img
                  src={selectedItem.src}
                  alt={selectedItem.title}
                  className="max-h-[68vh] w-auto object-contain"
                />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5">
                <p className="text-sm text-slate-200 leading-relaxed">
                  {selectedItem.caption}
                </p>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      const idx = lightboxList.findIndex(
                        (p) => p.id === selectedItem.id
                      );
                      setSelectedItem(
                        lightboxList[
                          (idx - 1 + lightboxList.length) % lightboxList.length
                        ]
                      );
                    }}
                    className="min-h-[44px] rounded border border-white/30 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
                  >
                    Sebelumnya
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const idx = lightboxList.findIndex(
                        (p) => p.id === selectedItem.id
                      );
                      setSelectedItem(
                        lightboxList[(idx + 1) % lightboxList.length]
                      );
                    }}
                    className="min-h-[44px] rounded bg-[#fdaf00] px-4 py-2 text-sm font-bold text-[#001e48] hover:bg-[#e39d00]"
                  >
                    Berikutnya
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
