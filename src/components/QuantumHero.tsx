"use client";

import React, { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { portfolioData } from "@/data/portfolioData";
import WorkingBotSection from "@/components/WorkingBotSection";

const HERO_LOOP_PHRASES = [
  "Multi-agent systems",
  "LLM eval harnesses",
  "Mobile products",
  "Reliable workflows",
  "MCP Servers & Clients",
  "Human-in-the-loop AI",
] as const;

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
      className={`${className} [@media(hover:hover)_and_(pointer:fine)]:hover:scale-[1.02] transition-[color,background-color,border-color,transform]`}
      style={reducedMotion ? undefined : { x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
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
  const measureRef = useRef<HTMLSpanElement>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [isPillHovered, setIsPillHovered] = useState(false);
  const [pillWidth, setPillWidth] = useState<number | null>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsHeroVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setIsTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (!isHeroVisible || !isTabVisible || isPillHovered) return;
    const intervalMs = shouldReduceMotion ? 3200 : 2400;
    const timer = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % HERO_LOOP_PHRASES.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, isHeroVisible, isTabVisible, isPillHovered]);

  const activePhrase = HERO_LOOP_PHRASES[phraseIndex];

  // Measure active phrase pill width for smooth container width transitions
  useEffect(() => {
    const el = measureRef.current;
    if (!el) return;
    setPillWidth(el.offsetWidth);
  }, [activePhrase]);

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

  const isAuroraRunning = isHeroVisible && isTabVisible && !shouldReduceMotion;

  return (
    <section
      id="hero"
      ref={heroRef}
      className="w-full bg-[#F3F3F1] pt-24 sm:pt-28 pb-10 sm:pb-12 px-4 sm:px-8 lg:px-16 relative z-20"
    >
      <div className="relative max-w-[1360px] mx-auto min-h-[calc(100svh-6.5rem)] sm:min-h-[600px] lg:min-h-[650px] flex flex-col justify-between gap-8">
        {/* Hero Content Grid: Left Typography + Right Minecraft Bot */}
        <div className="relative z-20 w-full my-auto py-4 sm:py-8 lg:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              className="lg:col-span-6 flex flex-col"
              variants={containerVariants}
              initial={false}
              animate="visible"
            >
              {/* Eyebrow Pill with Live Availability Radar */}
              <motion.a
                href="#contact"
                variants={pillVariants}
                className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full w-fit text-xs sm:text-[15px] font-inter font-semibold text-[#090d16] border border-[#090d16]/20 bg-white shadow-[0_2px_10px_-2px_rgba(9,13,22,0.08)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#090d16]/45 [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-150 mb-6 sm:mb-7 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#090d16]"
              >
                <span className="relative flex w-2.5 h-2.5 items-center justify-center shrink-0" aria-hidden="true">
                  {!shouldReduceMotion && (
                    <span className="absolute inline-flex h-full w-full rounded-full bg-[#1AC6C8] opacity-75 animate-ping" />
                  )}
                  <span className="relative inline-flex rounded-full w-2 h-2 bg-[#1AC6C8]" />
                </span>
                <span>{personal.eyebrow}</span>
              </motion.a>

              {/* Main Title H1 using Deltha Font */}
              <h1 className="font-hero font-normal text-[clamp(1.9rem,7.8vw,3.3rem)] sm:text-5xl md:text-[58px] lg:text-[68px] tracking-[0.025em] leading-[1.06] sm:leading-[1.02] uppercase text-[#090d16]">
                <span className="block py-0.5">MUHAMMAD</span>
                <span className="block py-0.5">AZFAR</span>
              </h1>

              {/* Hook with Looping Capability Pill */}
              <div className="font-sora mt-6 sm:mt-7 text-[#090d16]">
                <p className="font-semibold text-[21px] sm:text-[28px] lg:text-[34px] tracking-[-0.02em] leading-[1.28] text-[#090d16]/80">
                  Demos are easy. I architect
                </p>
                <div className="mt-2.5 relative text-[24px] sm:text-[34px] lg:text-[42px] font-bold tracking-[-0.025em] leading-[1.15]">
                  {/* Hidden sizer for smooth pill width interpolation */}
                  <span
                    ref={measureRef}
                    aria-hidden="true"
                    className="invisible absolute pointer-events-none whitespace-nowrap px-4 py-1.5 sm:px-5 sm:py-2 font-sora font-bold"
                  >
                    {activePhrase}
                  </span>

                  <div
                    onMouseEnter={() => {
                      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                        setIsPillHovered(true);
                      }
                    }}
                    onMouseLeave={() => setIsPillHovered(false)}
                    style={pillWidth ? { width: `${pillWidth}px` } : undefined}
                    className="hero-aurora-pill relative inline-flex items-center justify-center overflow-hidden rounded-xl border border-[#1AC6C8]/35 [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#1AC6C8]/60 text-white transition-[width,border-color] duration-[220ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none max-w-full"
                  >
                    {/* Layered Aurora Mesh Gradient (#1AC6C8 <-> #0E5F6C) */}
                    <span
                      aria-hidden="true"
                      className={`aurora-lobe-primary pointer-events-none absolute -inset-4 transition-opacity duration-200 ${isPillHovered ? "opacity-100" : "opacity-90"
                        } ${!isAuroraRunning ? "aurora-paused" : ""}`}
                    />
                    <span
                      aria-hidden="true"
                      className={`aurora-lobe-secondary pointer-events-none absolute -inset-4 transition-opacity duration-200 ${isPillHovered ? "opacity-100" : "opacity-85"
                        } ${!isAuroraRunning ? "aurora-paused" : ""}`}
                    />
                    {/* Center legibility veil preserving crisp white contrast */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "radial-gradient(ellipse 88% 68% at 50% 50%, rgba(8, 45, 55, 0.34) 0%, transparent 100%)",
                      }}
                    />

                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={activePhrase}
                        initial={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { transform: "translateY(35%)", opacity: 0, filter: "blur(2px)" }
                        }
                        animate={
                          shouldReduceMotion
                            ? { opacity: 1 }
                            : { transform: "translateY(0%)", opacity: 1, filter: "blur(0px)" }
                        }
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { transform: "translateY(-35%)", opacity: 0, filter: "blur(2px)" }
                        }
                        transition={{
                          duration: shouldReduceMotion ? 0.2 : 0.22,
                          ease: [0.23, 1, 0.32, 1],
                        }}
                        className="relative z-10 inline-block px-4 py-1.5 sm:px-5 sm:py-2 font-sora font-bold whitespace-nowrap"
                      >
                        {activePhrase}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </div>
                <p className="font-semibold text-[21px] sm:text-[28px] lg:text-[34px] tracking-[-0.02em] leading-[1.28] text-[#090d16]/80 mt-2.5">
                  for real-world edge cases.
                </p>

                {/* Interactive 6-Capability Step Indicator */}
                <div
                  role="tablist"
                  aria-label="Core engineering focus areas"
                  className="flex items-center gap-1.5 mt-4"
                >
                  {HERO_LOOP_PHRASES.map((phrase, idx) => {
                    const isActive = idx === phraseIndex;
                    return (
                      <button
                        key={phrase}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={phrase}
                        title={phrase}
                        onClick={() => setPhraseIndex(idx)}
                        className={`h-1.5 rounded-full transition-[width,background-color] duration-[220ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E5F6C] ${isActive
                          ? "w-6 bg-gradient-to-r from-[#0E5F6C] to-[#1AC6C8]"
                          : "w-1.5 bg-slate-300 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#1AC6C8]/70"
                          }`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Action Buttons: Prominent side-by-side pills on both mobile and desktop */}
              <motion.div
                variants={supportVariants}
                className="flex flex-row flex-wrap items-center gap-3.5 sm:gap-4 mt-8 sm:mt-10"
              >
                <MagneticLink
                  href={personal.resumeUrl}
                  external
                  reducedMotion={shouldReduceMotion}
                  className="inline-flex items-center justify-center gap-2.5 px-8 sm:px-9 py-4 rounded-full bg-[#090d16] text-white hover:bg-neutral-800 font-inter font-semibold text-[15px] sm:text-base transition-colors duration-150 shadow-sm cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#090d16]"
                >
                  <span>Resume</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </MagneticLink>

                <MagneticLink
                  href="#contact"
                  reducedMotion={shouldReduceMotion}
                  className="inline-flex items-center justify-center gap-2.5 px-8 sm:px-9 py-4 rounded-full border border-[#090d16]/20 bg-white text-[#090d16] hover:bg-[#090d16] hover:text-white hover:border-[#090d16] font-inter font-semibold text-[15px] sm:text-base transition-colors duration-150 cursor-pointer shadow-2xs sm:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#090d16]"
                >
                  <span>Let&apos;s Talk</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden="true" />
                </MagneticLink>
              </motion.div>
            </motion.div>

            {/* Right Column: Interactive Minecraft Bot */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <div className="w-full max-w-[360px] sm:max-w-[450px] lg:max-w-[560px]">
                <WorkingBotSection />
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Architectural Bottom Hero Strip */}
        <div className="hidden sm:flex items-center justify-between pt-5 border-t border-slate-200/80 text-xs font-mono text-slate-500">
          <span>{personal.location} · NUST Software Engineering</span>
          <a
            href="#about"
            className="inline-flex items-center gap-2 text-slate-700 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#090d16] transition-colors group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#090d16]"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="w-3.5 h-3.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-y-0.5 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]" />
          </a>
        </div>
      </div>
    </section>
  );
}
