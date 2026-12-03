"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { portfolioData } from "@/data/portfolioData";

const NAV_ITEMS = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const;

export default function QuantumNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const { personal } = portfolioData;

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#f8fafc]/90 backdrop-blur-md pt-[env(safe-area-inset-top,0px)]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between text-[#090d16]">
        {/* Brand / Logo: AZFAR in Deltha font */}
        <a href="#" className="flex items-center cursor-pointer group shrink-0">
          <span className="font-hero text-lg sm:text-xl tracking-[0.06em] text-[#090d16] font-bold group-hover:opacity-70 transition-opacity duration-200">
            AZFAR
          </span>
        </a>

        {/* Desktop Nav Links with Black-Invert Pill on Hover */}
        <nav className="hidden lg:flex items-center gap-2 text-[13px] font-medium tracking-wide text-slate-800">
          {NAV_ITEMS.map(({ href, label }) => (
            <motion.a
              key={href}
              href={href}
              whileHover={shouldReduceMotion ? undefined : { y: -1.5, scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 450, damping: 24 }}
              className="px-4 py-1.5 rounded-full text-slate-800 hover:text-white font-medium tracking-wide border border-transparent transition-[background-color,color,border-color,box-shadow] duration-200 hover:bg-[#090d16] hover:border-neutral-800 hover:shadow-[0_8px_20px_-4px_rgba(9,13,22,0.3)] cursor-pointer"
            >
              {label}
            </motion.a>
          ))}
        </nav>

        {/* Right Actions: Monochrome Social Circles + Contact Me Pill */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <motion.a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 450, damping: 22 }}
            className="w-9 h-9 rounded-full flex items-center justify-center bg-[#090d16] text-white hover:bg-neutral-800 transition-colors duration-150 cursor-pointer shadow-xs"
            aria-label="GitHub Profile"
            title="GitHub"
          >
            <svg
              className="w-4 h-4 fill-current"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
          </motion.a>

          <motion.a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 450, damping: 22 }}
            className="w-9 h-9 rounded-full flex items-center justify-center bg-[#090d16] text-white hover:bg-neutral-800 transition-colors duration-150 cursor-pointer shadow-xs"
            aria-label="LinkedIn Profile"
            title="LinkedIn"
          >
            <svg
              className="w-4 h-4 fill-current"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0-.02-3.28 1.64 1.64 0 0 0 .02 3.28M5.07 18.5h2.78v-8.37H5.07v8.37z" />
            </svg>
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 450, damping: 24 }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#090d16] text-white text-xs font-semibold hover:bg-neutral-800 transition-colors duration-150 cursor-pointer shadow-xs ml-0.5"
          >
            Contact Me
          </motion.a>

          {/* Mobile hamburger */}
          <motion.button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            whileTap={{ scale: 0.92 }}
            className="lg:hidden text-[#090d16] hover:text-neutral-700 p-1.5 cursor-pointer ml-1"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Drawer with AnimatePresence enter & exit spring transitions */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-nav-drawer"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0, transition: { duration: 0.12 } }
                : { opacity: 0, y: -8, scale: 0.98, transition: { duration: 0.16, ease: "easeOut" } }
            }
            transition={{ type: "spring", stiffness: 350, damping: 26 }}
            style={{ transformOrigin: "top center" }}
            className="lg:hidden mx-4 mb-3 mt-1 p-4 rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-lg flex flex-col gap-2 text-sm text-[#090d16]"
          >
            {NAV_ITEMS.map(({ href, label }) => (
              <motion.a
                key={href}
                href={href}
                onClick={() => setMobileMenuOpen(false)}
                whileTap={{ scale: 0.97 }}
                className="min-h-[44px] flex items-center px-4 py-2 text-slate-800 hover:text-white font-semibold rounded-xl border border-transparent transition-colors duration-150 hover:bg-[#090d16] hover:border-neutral-800"
              >
                {label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
