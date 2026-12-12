"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from "motion/react";
import { WORK_PROCESS_STEPS } from "@/data/content";
import { MaskedHeading, RevealBlock, ScrollAccentLine, ScrollScrubBlock } from "./MotionPrimitives";

export function WorkProcessSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 82%", "end 55%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
  });

  const lineScaleY = useTransform(smoothProgress, [0, 1], [0, 1]);

  return (
    <section id="alur-kerja" className="overflow-x-clip bg-white py-20 sm:py-24 lg:py-28 border-b border-[#dbe3ee]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Context */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <RevealBlock>
              <p className="font-mono text-xs font-semibold text-[#0b3d78]">
                06 / PROSEDUR PENGERJAAN
              </p>
            </RevealBlock>
            <MaskedHeading className="heading-section mt-2.5 font-extrabold text-[#001e48]">
              Lima Tahap Kerja Terstruktur dari Survei hingga Uji Tahanan
            </MaskedHeading>
            <RevealBlock delay={0.1}>
              <p className="mt-4 text-base text-[#334155] leading-relaxed">
                Setiap proyek rumah tinggal, perkantoran, maupun pabrik melalui alur kerja
                yang jelas agar material, keamanan instalasi, dan hasil pengujian bisa
                dipertanggungjawabkan.
              </p>
            </RevealBlock>
            <ScrollAccentLine className="mt-6" />
          </div>

          {/* Right Scroll-Driven Vertical Copper Conductor Timeline */}
          <div ref={trackRef} className="lg:col-span-8 relative pl-8 sm:pl-12">
            {/* Base track line */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-4 left-[11px] sm:left-[15px] w-[3px] bg-[#dbe3ee]"
            />
            {/* Scroll-driven active gold conductor fill */}
            <motion.div
              aria-hidden="true"
              style={prefersReduced ? { scaleY: 1 } : { scaleY: lineScaleY }}
              className="absolute top-2 bottom-4 left-[11px] sm:left-[15px] w-[3px] origin-top bg-[#fdaf00]"
            />

            <ol className="space-y-8 sm:space-y-10">
              {WORK_PROCESS_STEPS.map((item) => (
                <li key={item.step} className="relative">
                  <ScrollScrubBlock
                    fromX={48}
                    fromY={44}
                    fromScale={0.95}
                  >
                    {/* Step Conductor Node */}
                    <span
                      aria-hidden="true"
                      className="absolute -left-8 sm:-left-12 top-1.5 flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded-sm bg-[#001e48] font-mono text-[11px] sm:text-xs font-bold text-[#fdaf00] shadow-md"
                    >
                      {item.step}
                    </span>

                    <div className="rounded-lg border border-[#dbe3ee] bg-[#f7f9fc] p-5 sm:p-7">
                      <h3 className="text-lg sm:text-xl font-bold text-[#001e48]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-base text-[#334155] leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </ScrollScrubBlock>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
