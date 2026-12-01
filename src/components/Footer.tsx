"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { portfolioData } from "@/data/portfolioData";
import { BentoCard } from "@/components/ui/BentoCard";
import { ArrowUp } from "lucide-react";

const FOOTER_LINKS = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const;

export default function Footer() {
  const { personal } = portfolioData;
  const shouldReduceMotion = Boolean(useReducedMotion());

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full z-10 pt-2 pb-10 sm:pb-16 px-4 sm:px-8 lg:px-16 max-w-[1360px] mx-auto">
      <BentoCard hoverEffect={false} className="p-6 sm:p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
        {/* Left: Brand Identity */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1">
          <span className="font-hero text-2xl sm:text-3xl font-bold tracking-wider text-slate-900">
            AZFAR
          </span>
          <p className="text-xs font-sans text-slate-500">
            {personal.role} · NUST
          </p>
        </div>

        {/* Center: Quick Nav in Sora with Black-Invert Pill on Hover */}
        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-[13px] font-sora font-semibold text-slate-800">
          {FOOTER_LINKS.map(({ href, label }) => (
            <motion.a
              key={href}
              href={href}
              whileHover={shouldReduceMotion ? undefined : { y: -1.5, scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 450, damping: 24 }}
              className="px-3.5 sm:px-4 py-1.5 rounded-full text-slate-800 hover:text-white font-semibold border border-transparent transition-[background-color,color,border-color,box-shadow] duration-200 hover:bg-[#090d16] hover:border-neutral-800 hover:shadow-[0_8px_20px_-4px_rgba(9,13,22,0.3)] cursor-pointer"
            >
              {label}
            </motion.a>
          ))}
        </nav>

        {/* Right: Back to Top */}
        <div className="flex items-center">
          <motion.button
            onClick={scrollToTop}
            whileHover={shouldReduceMotion ? undefined : { y: -1.5, scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 450, damping: 24 }}
            className="flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white border border-slate-200 text-slate-800 hover:bg-[#090d16] hover:text-white hover:border-neutral-800 hover:shadow-[0_8px_20px_-4px_rgba(9,13,22,0.3)] shadow-xs font-mono text-xs font-semibold transition-[background-color,color,border-color,box-shadow] duration-200 cursor-pointer"
            aria-label="Scroll back to top"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </motion.button>
        </div>
      </BentoCard>
    </footer>
  );
}
