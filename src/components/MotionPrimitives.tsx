"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";

const INDUSTRIAL_EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Scroll-driven top conductor rail (0% -> 100% reading progress).
 */
export function ScrollConductorBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[70] h-[4px] origin-left bg-[#fdaf00] pointer-events-none"
    />
  );
}

/**
 * Scroll-driven horizontal conductor divider that draws left-to-right as you scroll.
 */
export function ScrollAccentLine({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "start 55%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
  });

  return (
    <div ref={ref} aria-hidden="true" className={`w-full h-[2px] bg-[#dbe3ee]/40 overflow-hidden ${className}`}>
      <motion.div
        style={prefersReduced ? { scaleX: 1 } : { scaleX: smoothProgress }}
        className="h-full w-full origin-left bg-[#fdaf00]"
      />
    </div>
  );
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
  distance?: number;
}

/**
 * Expressive scroll-in reveal for blocks, cards, and copy.
 */
export function RevealBlock({
  children,
  className = "",
  delay = 0,
  direction = "up",
  distance = 52,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  const offset =
    direction === "up"
      ? { x: 0, y: distance }
      : direction === "left"
        ? { x: distance, y: 0 }
        : direction === "right"
          ? { x: -distance, y: 0 }
          : { x: 0, y: 0 };

  return (
    <motion.div
      initial={
        prefersReduced
          ? { opacity: 1 }
          : { opacity: 0, scale: 0.96, ...offset }
      }
      whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.82,
        delay,
        ease: INDUSTRIAL_EASE,
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface ScrollScrubBlockProps {
  children: React.ReactNode;
  className?: string;
  fromX?: number;
  fromY?: number;
  fromScale?: number;
}

/**
 * True continuous scroll-driven scrub: transforms directly tied to viewport scroll position.
 */
export function ScrollScrubBlock({
  children,
  className = "",
  fromX = 0,
  fromY = 72,
  fromScale = 0.93,
}: ScrollScrubBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 96%", "start 56%"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.4,
  });

  const y = useTransform(smooth, [0, 1], [fromY, 0]);
  const x = useTransform(smooth, [0, 1], [fromX, 0]);
  const scale = useTransform(smooth, [0, 1], [fromScale, 1]);
  const opacity = useTransform(smooth, [0, 1], [0.85, 1]);

  return (
    <motion.div
      ref={ref}
      style={prefersReduced ? undefined : { x, y, scale, opacity }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface MaskedHeadingProps {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
  delay?: number;
}

/**
 * Dramatic baseline masked slide-in reveal for editorial display headlines.
 */
export function MaskedHeading({
  children,
  as = "h2",
  className = "",
  delay = 0,
}: MaskedHeadingProps) {
  const prefersReduced = useReducedMotion();

  const motionProps = {
    initial: prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 56 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 as const },
    transition: {
      duration: 0.85,
      delay,
      ease: INDUSTRIAL_EASE,
    },
    className,
  };

  if (as === "h1") {
    return (
      <div className="overflow-hidden py-1">
        <motion.h1 {...motionProps}>{children}</motion.h1>
      </div>
    );
  }

  if (as === "h3") {
    return (
      <div className="overflow-hidden py-1">
        <motion.h3 {...motionProps}>{children}</motion.h3>
      </div>
    );
  }

  return (
    <div className="overflow-hidden py-1">
      <motion.h2 {...motionProps}>{children}</motion.h2>
    </div>
  );
}

interface ImageCurtainRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Directional clip-path curtain reveal + continuous scroll-driven scale/elevation depth.
 */
export function ImageCurtainReveal({
  children,
  className = "",
  delay = 0,
}: ImageCurtainRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  return (
    <motion.div
      ref={ref}
      style={prefersReduced ? undefined : { y: parallaxY }}
      initial={
        prefersReduced
          ? { opacity: 1 }
          : {
              opacity: 0,
              clipPath: "inset(20% 0% 0% 0%)",
              scale: 1.07,
            }
      }
      whileInView={{
        opacity: 1,
        clipPath: "inset(0% 0% 0% 0%)",
        scale: 1,
      }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.9,
        delay,
        ease: INDUSTRIAL_EASE,
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxBgProps {
  src: string;
  alt: string;
  scrimClassName?: string;
  priority?: boolean;
}

/**
 * Expressive scroll-driven background photography with rich vertical parallax depth.
 */
export function ParallaxBackground({
  src,
  alt,
  scrimClassName = "bg-[#001e48]/85",
}: ParallaxBgProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-16%", "16%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.24, 1.15, 1.24]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none"
    >
      <motion.img
        src={src}
        alt={alt}
        width={1280}
        height={720}
        loading="lazy"
        decoding="async"
        style={prefersReduced ? undefined : { y, scale }}
        className="h-full w-full object-cover object-center will-change-transform"
      />
      <div className={`absolute inset-0 ${scrimClassName}`} />
    </div>
  );
}
