"use client";

import React, { useRef, useState, useEffect, type MouseEvent, type ReactNode } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import dynamic from "next/dynamic";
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

const DynamicQuantumCosmos = dynamic(
  () => import("./canvas/QuantumCosmosCanvas"),
  { ssr: false }
);

const HERO_SECTIONS = [
  { id: "hero", href: "#hero", label: "Hero" },
  { id: "about", href: "#about", label: "About" },
  { id: "projects", href: "#projects", label: "Projects" },
  { id: "skills", href: "#skills", label: "Skills" },
  { id: "contact", href: "#contact", label: "Contact" },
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
  const [heroHeight, setHeroHeight] = useState<number>(0);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const shouldReduceMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.65], [0, 40]);
  const contentScale = useTransform(scrollYProgress, [0, 0.65], [1, 0.98]);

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

  useEffect(() => {
    if (!heroRef.current) return;
    const updateHeight = () => {
      if (heroRef.current) {
        setHeroHeight(heroRef.current.offsetHeight);
      }
    };

    updateHeight();

    const resizeObserver = new ResizeObserver(() => {
      updateHeight();
    });

    resizeObserver.observe(heroRef.current);
    window.addEventListener("resize", updateHeight);

    // Track active section for right-side pagination dots
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id === "hero" || !entry.target.id ? "hero" : entry.target.id;
            setActiveSection(id);
          }
        });
      },
      { rootMargin: "-20% 0px -40% 0px", threshold: 0.1 }
    );

    HERO_SECTIONS.forEach(({ id }) => {
      const el = id === "hero" ? heroRef.current : document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    return () => {
      resizeObserver.disconnect();
      sectionObserver.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, []);

  return (
    <>
      <section id="hero" ref={heroRef} className="relative w-full min-h-[100svh] sm:min-h-[700px] flex items-center overflow-hidden select-none bg-[#f8fafc]">
        {/* Background Image: Directly visible with object-cover and cache-busting */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/hero-section-bg.webp?v=2"
        alt="Quantum Horizons Cosmic Background"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center z-0 pointer-events-none opacity-70"
        style={{ 
          imageRendering: "-webkit-optimize-contrast",
          opacity: 0.7,
        }}
      />

      {/* Interactive R3F 3D Moving Stars Canvas (Circular dots on top of image) */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <DynamicQuantumCosmos />
      </div>

      {/* Hero UI Content (z-20 on top of image and stars) with scroll-linked dissolve */}
      <motion.div
        className="relative z-20 w-full max-w-[1360px] mx-auto px-5 sm:px-12 lg:px-16 flex flex-col justify-center h-full pt-20 sm:pt-16 pb-12 sm:pb-0"
        style={
          shouldReduceMotion
            ? undefined
            : { opacity: contentOpacity, y: contentY, scale: contentScale }
        }
      >
        <motion.div
          className="max-w-4xl flex flex-col"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Eyebrow Pill with translucent frosted glass and subtle spring hover */}
          <motion.div
            variants={pillVariants}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="inline-flex items-center px-3.5 sm:px-4 py-1.5 rounded-full w-fit text-[10px] sm:text-xs font-mono tracking-[0.14em] sm:tracking-[0.18em] text-black font-bold uppercase mb-4 sm:mb-5"
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.52)",
              backdropFilter: "blur(20px) saturate(180%)",
              WebkitBackdropFilter: "blur(20px) saturate(180%)",
              border: "1px solid rgba(255, 255, 255, 0.8)",
              boxShadow: "0 4px 20px -2px rgba(15, 23, 42, 0.05)"
            }}
          >
            <span>{personal.eyebrow}</span>
          </motion.div>

          {/* Main Title using Deltha Font with Normal Weight */}
          <div className="flex flex-col">
            <h1 className="font-hero font-normal text-3xl sm:text-5xl md:text-6xl lg:text-[76px] xl:text-[86px] tracking-[0.01em] sm:tracking-[0.02em] leading-[0.94] uppercase">
              <span className="block overflow-hidden py-0.5">
                <motion.span variants={titleLineVariants} className="block text-black font-normal">
                  MUHAMMAD
                </motion.span>
              </span>
              <span className="block overflow-hidden py-0.5">
                <motion.span variants={titleLineVariants} className="block text-black font-normal">
                  AZFAR
                </motion.span>
              </span>
            </h1>

            {/* Tagline with spring entrance & balanced typography weight */}
            <motion.p
              variants={supportVariants}
              className="font-inter font-semibold text-xs sm:text-base lg:text-xl tracking-[0.08em] sm:tracking-[0.14em] text-slate-900 uppercase mt-3 sm:mt-4"
            >
              {personal.tagline}
            </motion.p>
          </div>

          {/* Description with spring entrance */}
          <motion.p
            variants={supportVariants}
            className="font-inter font-normal text-xs sm:text-sm md:text-base text-slate-700 max-w-xl leading-relaxed mt-3 sm:mt-4"
          >
            From intelligent AI workflows and agent swarms to high-performance mobile systems, turning complex architectures into practical software.
          </motion.p>

          {/* Action Buttons: Magnetic spring links with tactile tap feedback */}
          <motion.div
            variants={supportVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mt-6 sm:mt-10"
          >
            <MagneticLink
              href={personal.resumeUrl}
              external
              reducedMotion={shouldReduceMotion}
              className="glow-button font-inter font-semibold text-xs sm:text-sm px-8 py-3.5 rounded-full flex items-center justify-center gap-2 cursor-pointer shadow-md group"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticLink>

            <MagneticLink
              href="#contact"
              reducedMotion={shouldReduceMotion}
              className="hero-secondary-btn font-inter font-semibold text-xs sm:text-sm px-8 py-3.5 rounded-full flex items-center justify-center cursor-pointer shadow-xs"
            >
              Contact Me
            </MagneticLink>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Bottom Center: Scroll to explore with spring micro-interaction */}
      <motion.a
        href="#about"
        whileHover={shouldReduceMotion ? undefined : { y: 3 }}
        whileTap={{ scale: 0.92 }}
        transition={{ type: "spring", stiffness: 400, damping: 18 }}
        className="group absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 text-[10px] sm:text-[11px] font-mono text-slate-700 font-semibold tracking-widest uppercase hover:text-black transition-colors duration-200 cursor-pointer"
        aria-label="Scroll to explore"
      >
        <span className="opacity-75 group-hover:opacity-100 transition-opacity">Scroll to explore</span>
        <div className="w-6 h-6 rounded-full border border-black/15 flex items-center justify-center group-hover:border-black/40 group-hover:bg-white/60 transition-colors duration-200">
          <ArrowDown className="w-3 h-3 text-slate-800" />
        </div>
      </motion.a>

      {/* Right margin pagination dots with shared layoutId spring capsule */}
      <div className="fixed right-6 sm:right-10 top-1/2 -translate-y-1/2 z-30 hidden sm:flex flex-col items-center gap-2.5">
        {HERO_SECTIONS.map(({ id, href, label }) => {
          const isActive = activeSection === id;
          return (
            <a
              key={id}
              href={href}
              aria-label={label}
              className="group relative flex items-center justify-center w-4 py-0.5 cursor-pointer"
            >
              {isActive ? (
                <motion.span
                  layoutId="activeHeroDot"
                  className="block w-2 h-6 rounded-full bg-black shadow-sm"
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.01 }
                      : { type: "spring", stiffness: 380, damping: 28 }
                  }
                />
              ) : (
                <span className="block w-2 h-2 rounded-full bg-black/25 group-hover:bg-black/60 transition-colors duration-150" />
              )}
            </a>
          );
        })}
      </div>
    </section>

    {/* Mirror Reflection Transition Zone into Light Theme (#f8fafc) */}
    <div 
      className="relative w-full h-[22vh] min-h-[140px] max-h-[260px] overflow-hidden select-none bg-[#f8fafc] pointer-events-none -mt-[1px]"
      aria-hidden="true"
    >
      {/* Exact Vertically Flipped Mirror of the Hero Bottom: 100% Mathematically Synchronized */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/hero-section-bg.webp?v=2"
        alt=""
        decoding="async"
        className="absolute inset-x-0 w-full object-cover object-center pointer-events-none opacity-70"
        style={{
          height: heroHeight > 0 ? `${heroHeight}px` : "100svh",
          bottom: "100%",
          transformOrigin: "bottom center",
          transform: "scaleY(-1)",
          imageRendering: "-webkit-optimize-contrast",
          opacity: 0.7,
        }}
      />

      {/* Smooth Dissolve into Light Theme Background (#f8fafc) */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, rgba(248, 250, 252, 0.0) 0%, rgba(248, 250, 252, 0.25) 30%, rgba(248, 250, 252, 0.70) 65%, #f8fafc 100%)",
        }}
      />
    </div>
  </>
  );
}
