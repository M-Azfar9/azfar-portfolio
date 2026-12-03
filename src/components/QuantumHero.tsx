"use client";

import React, { useRef, type MouseEvent, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { portfolioData } from "@/data/portfolioData";

interface MagneticLinkProps {
  href: string;
  className: string;
  children: ReactNode;
  external?: boolean;
  reducedMotion: boolean;
}

/** Cursor-attracting spring link on fine-pointer devices; falls back to tap feedback on touch. */
function MagneticLink({
  href,
  className,
  children,
  external = false,
  reducedMotion,
}: MagneticLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 320, damping: 22, mass: 0.8 });
  const springY = useSpring(y, { stiffness: 320, damping: 22, mass: 0.8 });

  const handleMouseMove = (e: MouseEvent<HTMLAnchorElement>) => {
    if (reducedMotion || !ref.current) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const rect = ref.current.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * 0.22;

    const maxOffset = 14;
    x.set(Math.max(-maxOffset, Math.min(maxOffset, offsetX)));
    y.set(Math.max(-maxOffset, Math.min(maxOffset, offsetY)));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={className}
      style={reducedMotion ? undefined : { x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={reducedMotion ? undefined : { scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
    >
      {children}
    </motion.a>
  );
}

export default function QuantumHero() {
  const { personal } = portfolioData;
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.75], [0, 32]);
  const contentScale = useTransform(scrollYProgress, [0, 0.75], [1, 0.98]);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: shouldReduceMotion
        ? { duration: 0.2 }
        : { staggerChildren: 0.08, delayChildren: 0.04 },
    },
  };

  const pillVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: shouldReduceMotion ? 0.15 : 0.4, ease: "easeOut" },
    },
  };

  const titleLineVariants: Variants = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.2 } },
      }
    : {
        hidden: { y: "105%", opacity: 0 },
        visible: {
          y: 0,
          opacity: 1,
          transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
        },
      };

  const supportVariants: Variants = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.2 } },
      }
    : {
        hidden: { y: 14, opacity: 0 },
        visible: {
          y: 0,
          opacity: 1,
          transition: { type: "spring", stiffness: 240, damping: 24 },
        },
      };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="w-full bg-[#f8fafc] pt-20 sm:pt-24 pb-6 sm:pb-12 px-3.5 sm:px-8 lg:px-12 relative z-20"
    >
      {/* Framed Rounded Architectural Hero Card */}
      <div className="relative max-w-[1360px] mx-auto rounded-[28px] sm:rounded-[36px] overflow-hidden bg-[#f2f1ed] min-h-[calc(100svh-5.75rem)] sm:min-h-[600px] lg:min-h-[670px] flex items-center border border-slate-200/70 shadow-[0_8px_30px_-8px_rgba(15,23,42,0.06)]">
        {/* Isometric Architectural Grid Background — cleanly framed for both mobile and desktop */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/new-bg.webp"
          alt="Isometric geometric architectural grid"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-[72%_50%] md:object-right-top opacity-90 sm:opacity-95 md:opacity-100 pointer-events-none select-none z-0"
        />

        {/* Soft Directional Scrim for High Text Contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-r from-[#f8fafc]/92 via-[#f8fafc]/68 to-transparent md:from-[#f2f1ed]/65 md:via-transparent md:to-transparent"
        />

        {/* Hero Typography & Actions */}
        <motion.div
          className="relative z-20 w-full px-5 sm:px-12 lg:px-16 py-10 sm:py-16"
          style={
            shouldReduceMotion
              ? undefined
              : { opacity: contentOpacity, y: contentY, scale: contentScale }
          }
        >
          <motion.div
            className="max-w-2xl flex flex-col"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Eyebrow Pill */}
            <motion.div
              variants={pillVariants}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="inline-flex items-center px-3.5 sm:px-4 py-1.5 rounded-full w-fit text-[9.5px] sm:text-[11px] font-mono tracking-[0.07em] sm:tracking-[0.14em] text-[#090d16] font-semibold uppercase border border-[#090d16]/20 bg-white/95 backdrop-blur-sm shadow-[0_2px_10px_-2px_rgba(9,13,22,0.08)] mb-5 sm:mb-6"
            >
              <span>{personal.eyebrow}</span>
            </motion.div>

            {/* Main Title using Deltha Font with fluid mobile sizing */}
            <div className="flex flex-col">
              <h1 className="font-hero font-normal text-[clamp(1.7rem,7.8vw,3rem)] sm:text-5xl md:text-6xl lg:text-[72px] tracking-[0.02em] leading-[1.04] sm:leading-[0.98] uppercase text-[#090d16]">
                <span className="block overflow-hidden py-0.5">
                  <motion.span variants={titleLineVariants} className="block font-normal">
                    MUHAMMAD
                  </motion.span>
                </span>
                <span className="block overflow-hidden py-0.5">
                  <motion.span variants={titleLineVariants} className="block font-normal">
                    AZFAR
                  </motion.span>
                </span>
              </h1>

              {/* Specialization Tagline */}
              <motion.p
                variants={supportVariants}
                className="font-inter font-semibold text-[11px] sm:text-sm md:text-[15px] tracking-[0.08em] sm:tracking-[0.14em] text-slate-800 uppercase mt-3.5 sm:mt-4 leading-relaxed"
              >
                {personal.tagline}
              </motion.p>
            </div>

            {/* Description */}
            <motion.p
              variants={supportVariants}
              className="font-inter font-normal text-[13px] sm:text-sm md:text-[15px] text-slate-700 sm:text-slate-600 max-w-lg leading-relaxed mt-3"
            >
              From intelligent AI workflows and agent swarms to high-performance mobile systems, turning complex architectures into practical software.
            </motion.p>

            {/* Action Buttons: Compact side-by-side pills on both mobile and desktop */}
            <motion.div
              variants={supportVariants}
              className="flex flex-row flex-wrap items-center gap-3 sm:gap-3.5 mt-7 sm:mt-9"
            >
              <MagneticLink
                href={personal.resumeUrl}
                external
                reducedMotion={shouldReduceMotion}
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 rounded-full bg-[#090d16] text-white hover:bg-neutral-800 font-inter font-semibold text-xs sm:text-sm transition-colors duration-150 shadow-sm cursor-pointer group"
              >
                <span>Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticLink>

              <MagneticLink
                href="#contact"
                reducedMotion={shouldReduceMotion}
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 rounded-full border border-[#090d16]/15 sm:border-black/25 bg-white/85 backdrop-blur-sm sm:bg-transparent text-[#090d16] hover:bg-[#090d16] hover:text-white hover:border-[#090d16] font-inter font-semibold text-xs sm:text-sm transition-colors duration-150 cursor-pointer shadow-2xs sm:shadow-none"
              >
                <span>Contact Me</span>
                <span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden="true" />
              </MagneticLink>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
