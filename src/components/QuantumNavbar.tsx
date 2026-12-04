"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { portfolioData } from "@/data/portfolioData";

const NAV_ITEMS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const;

export default function QuantumNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll();
  const headerRef = useRef<HTMLElement>(null);
  const rafRef = useRef<number | null>(null);
  const { personal } = portfolioData;

  const updateScrollState = useCallback(() => {
    const scrollY = window.scrollY;
    setIsScrolled(scrollY > 16);

    if (scrollY < 140) {
      setActiveSection(null);
      return;
    }

    if (
      window.innerHeight + scrollY >=
      document.documentElement.scrollHeight - 80
    ) {
      setActiveSection("#contact");
      return;
    }

    const probeY = scrollY + 140;
    let matched: string | null = null;
    for (const { href } of NAV_ITEMS) {
      const el = document.getElementById(href.slice(1));
      if (el && el.offsetTop <= probeY) {
        matched = href;
      }
    }
    setActiveSection(matched);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        updateScrollState();
      });
    };

    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      updateScrollState();
    });

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [updateScrollState]);

  // Close mobile drawer on Escape or outside pointer press
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Mobile Drawer Scrim */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-nav-backdrop"
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{
              opacity: 0,
              transition: {
                duration: shouldReduceMotion ? 0.1 : 0.14,
                ease: [0.23, 1, 0.32, 1],
              },
            }}
            transition={{
              duration: shouldReduceMotion ? 0.1 : 0.16,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="lg:hidden fixed inset-0 z-40 bg-slate-950/15 backdrop-blur-[1px]"
          />
        )}
      </AnimatePresence>

      <header
        ref={headerRef}
        className="fixed top-0 inset-x-0 z-50 pt-[env(safe-area-inset-top,0px)]"
      >
        {/* Top Bar Shell */}
        <div
          className={`relative border-b transition-[background-color,border-color,backdrop-filter] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
            isScrolled
              ? "bg-white/85 backdrop-blur-md border-slate-200/80"
              : "bg-[#F3F3F1]/85 backdrop-blur-sm border-transparent"
          }`}
        >
          <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 h-16 sm:h-[72px] flex items-center justify-between gap-4 text-[#090d16]">
            {/* Brand Wordmark */}
            <a
              href="#"
              aria-label="Muhammad Azfar Home"
              className="inline-flex items-center cursor-pointer group shrink-0 rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#090d16]"
            >
              <span className="font-hero text-lg sm:text-xl tracking-[0.06em] text-[#090d16] font-bold transition-opacity duration-150 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-70">
                AZFAR
              </span>
            </a>

            {/* Centered Floating Pill Navigation */}
            <LayoutGroup id="desktop-nav">
              <nav
                aria-label="Primary Navigation"
                onPointerLeave={() => setHoveredHref(null)}
                className="hidden lg:flex items-center gap-0.5 p-1 rounded-full bg-white/85 border border-slate-200/90"
              >
                {NAV_ITEMS.map(({ href, label }) => {
                  const isActive = activeSection === href;
                  const isHovered = hoveredHref === href && !isActive;

                  return (
                    <a
                      key={href}
                      href={href}
                      onClick={() => setActiveSection(href)}
                      onPointerEnter={(e) => {
                        if (e.pointerType === "mouse") {
                          setHoveredHref(href);
                        }
                      }}
                      aria-current={isActive ? "location" : undefined}
                      className={`relative px-4 py-1.5 rounded-full text-[13px] font-inter font-medium tracking-wide active:scale-[0.97] transition-[color,transform] duration-[140ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-colors motion-reduce:active:scale-100 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#090d16] ${
                        isActive
                          ? "text-white"
                          : shouldReduceMotion
                            ? "text-slate-600 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#090d16] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-slate-100/80"
                            : "text-slate-600 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#090d16]"
                      }`}
                    >
                      <AnimatePresence>
                        {isHovered && !shouldReduceMotion && (
                          <motion.span
                            key="navbar-hover-pill"
                            layoutId="navbar-hover-pill"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{
                              opacity: 0,
                              transition: {
                                duration: 0.12,
                                ease: [0.23, 1, 0.32, 1],
                              },
                            }}
                            transition={{
                              duration: 0.16,
                              ease: [0.23, 1, 0.32, 1],
                            }}
                            className="absolute inset-0 z-0 rounded-full bg-slate-100/90"
                            aria-hidden="true"
                          />
                        )}
                      </AnimatePresence>

                      {isActive && (
                        <motion.span
                          layoutId="navbar-active-pill"
                          initial={
                            shouldReduceMotion
                              ? false
                              : { opacity: 0.75, scale: 0.96 }
                          }
                          animate={{ opacity: 1, scale: 1 }}
                          transition={
                            shouldReduceMotion
                              ? { duration: 0.12 }
                              : { type: "spring", stiffness: 420, damping: 34 }
                          }
                          className="absolute inset-0 z-[1] rounded-full bg-[#090d16]"
                          aria-hidden="true"
                        />
                      )}

                      <span className="relative z-10">{label}</span>
                    </a>
                  );
                })}
              </nav>
            </LayoutGroup>

            {/* Right Utility & Primary CTA Cluster */}
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                title="GitHub"
                className="w-9 h-9 rounded-full flex items-center justify-center bg-white/85 border border-slate-200/90 text-slate-700 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#090d16] [@media(hover:hover)_and_(pointer:fine)]:hover:text-white [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#090d16] active:scale-[0.95] transition-[background-color,color,border-color,transform] duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#090d16]"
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
              </a>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
                className="w-9 h-9 rounded-full flex items-center justify-center bg-white/85 border border-slate-200/90 text-slate-700 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#090d16] [@media(hover:hover)_and_(pointer:fine)]:hover:text-white [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#090d16] active:scale-[0.95] transition-[background-color,color,border-color,transform] duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#090d16]"
              >
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0-.02-3.28 1.64 1.64 0 0 0 .02 3.28M5.07 18.5h2.78v-8.37H5.07v8.37z" />
                </svg>
              </a>

              {/* Mobile Drawer Trigger with Morphing Icon */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-menu"
                aria-label={
                  mobileMenuOpen
                    ? "Close Navigation Menu"
                    : "Open Navigation Menu"
                }
                className="lg:hidden relative overflow-hidden w-9 h-9 rounded-full flex items-center justify-center bg-white/85 border border-slate-200/90 text-[#090d16] active:scale-[0.94] transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#090d16]"
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  {mobileMenuOpen ? (
                    <motion.span
                      key="close-icon"
                      initial={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.85, rotate: -45 }
                      }
                      animate={
                        shouldReduceMotion
                          ? { opacity: 1 }
                          : { opacity: 1, scale: 1, rotate: 0 }
                      }
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0, transition: { duration: 0.1 } }
                          : {
                              opacity: 0,
                              scale: 0.85,
                              rotate: 45,
                              transition: {
                                duration: 0.12,
                                ease: [0.23, 1, 0.32, 1],
                              },
                            }
                      }
                      transition={{
                        duration: shouldReduceMotion ? 0.12 : 0.16,
                        ease: [0.23, 1, 0.32, 1],
                      }}
                      className="flex items-center justify-center"
                    >
                      <X className="w-4 h-4" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="menu-icon"
                      initial={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.85, rotate: 45 }
                      }
                      animate={
                        shouldReduceMotion
                          ? { opacity: 1 }
                          : { opacity: 1, scale: 1, rotate: 0 }
                      }
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0, transition: { duration: 0.1 } }
                          : {
                              opacity: 0,
                              scale: 0.85,
                              rotate: -45,
                              transition: {
                                duration: 0.12,
                                ease: [0.23, 1, 0.32, 1],
                              },
                            }
                      }
                      transition={{
                        duration: shouldReduceMotion ? 0.12 : 0.16,
                        ease: [0.23, 1, 0.32, 1],
                      }}
                      className="flex items-center justify-center"
                    >
                      <Menu className="w-4 h-4" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>

          {/* Scroll-Linked Reading Progress Hairline */}
          {!shouldReduceMotion && (
            <motion.div
              aria-hidden="true"
              style={{ scaleX: scrollYProgress, transformOrigin: "left" }}
              className={`pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-r from-[#0E5F6C] to-[#1AC6C8] transition-opacity duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)] ${
                isScrolled ? "opacity-90" : "opacity-0"
              }`}
            />
          )}
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              id="mobile-nav-menu"
              aria-label="Mobile Navigation"
              key="mobile-nav-drawer"
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -6, scale: 0.96 }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, scale: 1 }
              }
              exit={
                shouldReduceMotion
                  ? { opacity: 0, transition: { duration: 0.12 } }
                  : {
                      opacity: 0,
                      y: -6,
                      scale: 0.96,
                      transition: {
                        duration: 0.14,
                        ease: [0.23, 1, 0.32, 1],
                      },
                    }
              }
              transition={{
                duration: shouldReduceMotion ? 0.12 : 0.18,
                ease: [0.23, 1, 0.32, 1],
              }}
              style={{ transformOrigin: "top right" }}
              className="lg:hidden mx-4 mb-3 mt-2 p-3.5 rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-lg flex flex-col gap-1 text-sm text-[#090d16]"
            >
              {NAV_ITEMS.map(({ href, label }, idx) => {
                const isActive = activeSection === href;
                return (
                  <a
                    key={href}
                    href={href}
                    onClick={() => {
                      setActiveSection(href);
                      setMobileMenuOpen(false);
                    }}
                    aria-current={isActive ? "location" : undefined}
                    className={`min-h-[44px] flex items-center justify-between px-4 py-2 rounded-xl font-inter font-medium transition-[color,background-color,transform] duration-[140ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-colors motion-reduce:active:scale-100 active:scale-[0.98] ${
                      isActive
                        ? "bg-[#090d16] text-white"
                        : "text-slate-700 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-slate-100/80 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#090d16]"
                    }`}
                  >
                    <span>{label}</span>
                    <span
                      className={`text-[11px] font-mono ${
                        isActive ? "text-[#1AC6C8]" : "text-slate-400"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </a>
                );
              })}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
