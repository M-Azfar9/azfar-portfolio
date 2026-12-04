"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { portfolioData } from "@/data/portfolioData";
import { ArrowUp } from "lucide-react";

const FOOTER_LINKS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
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
    <footer className="relative w-full z-10 bg-[#111214] text-white pt-16 sm:pt-24 pb-10 sm:pb-14 px-4 sm:px-8 lg:px-16">
      <div className="max-w-[1360px] mx-auto flex flex-col">
        {/* Monumental Display Headline matching Reference */}
        <div className="flex flex-col items-center text-center">
          <h2 className="font-sora font-extrabold uppercase tracking-[-0.03em] leading-[0.95] text-[#f1f3f5] text-[clamp(2.5rem,9vw,6.75rem)] select-none">
            <span className="block">LET&apos;S WORK</span>
            <span className="block">TOGETHER.</span>
          </h2>
        </div>

        {/* Bottom Footer Row: Brand Identity, Quick Nav, Back to Top */}
        <div className="mt-14 sm:mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
          {/* Left: Brand Identity */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1">
            <span className="font-hero text-2xl sm:text-3xl font-bold tracking-wider text-white">
              AZFAR
            </span>
            <p className="text-xs font-sans text-neutral-400">
              {personal.role} · NUST
            </p>
          </div>

          {/* Center: Quick Nav */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-[13px] font-sora font-semibold text-neutral-300"
          >
            {FOOTER_LINKS.map(({ href, label }) => (
              <motion.a
                key={href}
                href={href}
                whileHover={shouldReduceMotion ? undefined : { y: -1.5, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 450, damping: 24 }}
                className="px-3.5 sm:px-4 py-1.5 rounded-full text-neutral-300 hover:text-[#111214] font-semibold border border-transparent transition-[background-color,color,border-color] duration-200 hover:bg-white cursor-pointer"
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
              className="flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white/10 border border-white/15 text-white hover:bg-white hover:text-[#111214] hover:border-white font-mono text-xs font-semibold transition-[background-color,color,border-color] duration-200 cursor-pointer"
              aria-label="Scroll back to top"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
