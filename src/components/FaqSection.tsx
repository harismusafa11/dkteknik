"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { TECHNICAL_FAQS } from "@/data/content";
import { MaskedHeading, RevealBlock } from "./MotionPrimitives";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  return (
    <section id="faq" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4">
            <RevealBlock>
              <p className="font-mono text-xs font-semibold text-[#0b3d78]">
                08 / PERTANYAAN UMUM
              </p>
            </RevealBlock>
            <MaskedHeading className="heading-section mt-2.5 font-extrabold text-[#001e48]">
              Hal yang Paling Sering Ditanyakan Sebelum Pemasangan
            </MaskedHeading>
            <RevealBlock delay={0.1}>
              <p className="mt-4 text-base text-[#334155] leading-relaxed">
                Jawaban singkat mengenai pemilihan sistem penangkal petir, standar nilai
                grounding, Uji Riksa Disnaker, pemantauan CCTV online, dan jangkauan proyek.
              </p>
            </RevealBlock>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#dbe3ee] border-t border-b border-[#dbe3ee]">
            {TECHNICAL_FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const btnId = `faq-btn-${idx}`;
              return (
                <RevealBlock key={item.question} delay={idx * 0.05}>
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#0b3d78]"
                    >
                      <span className="text-base sm:text-lg font-bold text-[#001e48]">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-[#c8d5e6] font-mono text-base font-bold text-[#001e48]"
                      >
                        {isOpen ? "-" : "+"}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        initial={
                          prefersReduced ? { opacity: 1 } : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-4 sm:pr-10 text-sm sm:text-base text-[#334155] leading-relaxed">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
