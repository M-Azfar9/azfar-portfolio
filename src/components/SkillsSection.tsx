"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { SkillIcon } from "@/components/ui/SkillIcon";

const MARQUEE_ROWS = [
  {
    direction: "left" as const,
    duration: 28,
    offsetClass: "pl-0",
    items: ["Python", "PyTorch", "LangGraph", "LangChain", "MCP", "Hugging Face", "FastAPI"],
  },
  {
    direction: "right" as const,
    duration: 32,
    offsetClass: "pl-8 sm:pl-12",
    items: ["Flutter", "Dart", "Firebase", "Supabase", "Google Maps", "Docker", "AWS"],
  },
  {
    direction: "left" as const,
    duration: 30,
    offsetClass: "pl-4 sm:pl-6",
    items: ["TensorFlow", "Keras", "Scikit-learn", "Qdrant", "PostgreSQL", "MongoDB"],
  },
  {
    direction: "right" as const,
    duration: 26,
    offsetClass: "pl-10 sm:pl-14",
    items: ["LangSmith", "DeepEval", "GitHub Actions", "Vercel", "Git", "Linux"],
  },
];

export default function SkillsSection() {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <section
      id="skills"
      className="w-full bg-[#F8F9FA] py-16 sm:py-24 lg:py-32 px-4 sm:px-8 lg:px-16 relative z-20"
    >
      <div className="max-w-[1360px] mx-auto">
      <style>{`
        .skills-wall:hover .skills-marquee-track {
          animation-play-state: paused !important;
        }
        @media (prefers-reduced-motion: reduce) {
          .skills-marquee-track {
            animation: none !important;
          }
        }
      `}</style>

      {/* Editorial 2-Column Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: 4-Row Staggered Icon Marquee Wall */}
          <div className="lg:col-span-7 skills-wall relative overflow-hidden marquee-mask py-2">
            <div className="flex flex-col gap-3.5 sm:gap-4">
              {MARQUEE_ROWS.map((row, rowIdx) => {
                const repeated = [...row.items, ...row.items, ...row.items, ...row.items];
                const animName =
                  row.direction === "left" ? "marqueeScrollLeft" : "marqueeScrollRight";

                return (
                  <div key={rowIdx} className={`w-full overflow-hidden ${row.offsetClass}`}>
                    <div
                      className="skills-marquee-track flex flex-row flex-nowrap items-center gap-3.5 sm:gap-4 w-max"
                      style={{
                        animation: `${animName} ${row.duration}s linear infinite`,
                        willChange: "transform",
                      }}
                    >
                      {repeated.map((skill, idx) => (
                        <div
                          key={`${skill}-${idx}`}
                          title={skill}
                          className="group/tile w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white border border-slate-200/80 shadow-[0_4px_14px_-4px_rgba(15,23,42,0.06)] flex items-center justify-center shrink-0 transition-transform duration-200 hover:-translate-y-0.5 hover:border-slate-300"
                        >
                          <SkillIcon name={skill} />
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Editorial Heading, Description & Action Pills */}
          <div className="lg:col-span-5 flex flex-col items-start text-left">
            <span className="text-xs font-mono font-semibold tracking-[0.14em] text-slate-600 uppercase mb-3">
              Technical Architecture Matrix
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#090d16] font-sora leading-[1.12]">
              Production stack across AI, mobile, and cloud
            </h2>

            <p className="text-sm sm:text-base text-slate-600 font-sans leading-relaxed mt-4 max-w-md">
              Core technologies, frameworks, and developer tools I use to build evaluated agentic workflows, fine-tuned models, and scalable cross-platform apps.
            </p>

            {/* Action Pill -> Navigates to dedicated /skills page */}
            <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-start gap-3 mt-7 w-full sm:w-auto">
              <motion.div
                whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 400, damping: 24 }}
                className="w-full sm:w-auto"
              >
                <Link
                  href="/skills"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#090d16] text-white hover:bg-neutral-800 font-inter font-semibold text-xs sm:text-sm transition-colors duration-150 shadow-sm cursor-pointer"
                >
                  <span>View All Tech Stacks</span>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
