"use client";

import React from "react";
import { portfolioData } from "@/data/portfolioData";
import { BentoSectionHeader } from "@/components/ui/BentoCard";
import { InteractiveDarkCard } from "@/components/ui/InteractiveDarkCard";
import { User, Briefcase, Smartphone, ShieldCheck, GitBranch } from "lucide-react";

const EXPERIENCE_HIGHLIGHTS = [
  { icon: Smartphone, label: "Build Mobile Architecture & Real-Time Systems" },
  { icon: ShieldCheck, label: "Integrate Generative AI & LLM with Jailbreaking" },
  { icon: GitBranch, label: "Distributed Collaboration & CI/CD" },
] as const;

export default function AboutSection() {
  const { personal, experience } = portfolioData;
  const currentRole = experience[0];

  return (
    <section id="about" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-8 lg:px-16 max-w-[1360px] mx-auto relative z-20">
      <BentoSectionHeader
        title="About & Engineering Vision"
        description="How I approach software engineering: combining practical AI agents and LLM workflows with solid mobile architecture to solve real-world problems."
      />

      {/* 12-Column Balanced Bento Grid with Equal Height Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
        {/* ROW 1: Card 1 - Executive Narrative (Col 6) */}
        <InteractiveDarkCard className="lg:col-span-6 gap-5 h-full">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono font-semibold text-slate-800 group-hover:text-neutral-400 tracking-wider uppercase transition-colors duration-300">
                ENGINEERING PROFILE
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/80 text-slate-800 border border-slate-200/80 group-hover:bg-white/10 group-hover:text-white group-hover:border-white/20 text-[11px] font-mono font-medium backdrop-blur-xs transition-colors duration-300">
                NUST
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-slate-900 group-hover:text-white shrink-0 transition-colors duration-300" />
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-white font-sora tracking-tight transition-colors duration-300">
                  About Me
                </h3>
              </div>
              <p className="text-sm font-mono font-semibold text-slate-600 group-hover:text-neutral-300 mt-1 transition-colors duration-300">
                {personal.role}
              </p>
            </div>

            {/* Inner Border Cards inverting cleanly with high contrast */}
            <div className="flex flex-col gap-2.5 pt-2">
              <div className="relative p-4 sm:p-4.5 rounded-2xl border border-slate-200/90 bg-white/40 backdrop-blur-md group-hover:bg-white/[0.06] group-hover:border-white/15 hover:!bg-white/[0.12] hover:!border-white/30 transition-all duration-300">
                <p className="text-xs sm:text-[13px] text-slate-700 group-hover:text-neutral-200 leading-relaxed font-sans italic transition-colors duration-300">
                  &ldquo;There&apos;s something rewarding about turning complex problems into simpler, meaningful solutions. That curiosity drew me to software engineering, while the possibilities of AI inspired me to explore how intelligent technology can make everyday experiences better.&rdquo;
                </p>
              </div>

              <div className="relative p-4 sm:p-4.5 rounded-2xl border border-slate-200/90 bg-white/40 backdrop-blur-md group-hover:bg-white/[0.06] group-hover:border-white/15 hover:!bg-white/[0.12] hover:!border-white/30 transition-all duration-300">
                <p className="text-xs sm:text-[13px] text-slate-700 group-hover:text-neutral-200 leading-relaxed font-sans transition-colors duration-300">
                  Hi, I&apos;m <strong className="text-slate-900 group-hover:text-white font-semibold transition-colors duration-300">Muhammad Azfar</strong>. A Python &amp; AI Engineer and Flutter Developer, currently pursuing my Bachelor&apos;s in Software Engineering at the{" "}
                  <strong className="text-slate-900 group-hover:text-white font-semibold transition-colors duration-300">
                    National University of Sciences and Technology (NUST)
                  </strong>
                  . My work revolves around building AI-powered applications, exploring LLMs, and developing agentic systems that turn ideas into practical solutions.
                </p>
              </div>
            </div>
          </div>
        </InteractiveDarkCard>

        {/* ROW 1: Card 2 - Professional Experience (Col 6) */}
        <InteractiveDarkCard id="experience" className="lg:col-span-6 gap-5 h-full">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-mono font-semibold text-slate-800 group-hover:text-neutral-400 tracking-wider uppercase transition-colors duration-300">
                PROFESSIONAL EXPERIENCE
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/80 text-slate-800 border border-slate-200/80 group-hover:bg-white/10 group-hover:text-white group-hover:border-white/20 text-[10px] sm:text-[11px] font-mono font-medium backdrop-blur-xs whitespace-nowrap shrink-0 transition-colors duration-300">
                {currentRole.period}
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-slate-900 group-hover:text-white shrink-0 transition-colors duration-300" />
                <h3 className="text-lg sm:text-2xl font-bold text-slate-900 group-hover:text-white font-sora tracking-tight leading-snug transition-colors duration-300">
                  {currentRole.role}
                </h3>
              </div>
              <p className="text-xs sm:text-sm font-mono font-semibold text-slate-600 group-hover:text-neutral-300 mt-1 transition-colors duration-300">
                {currentRole.company} · {currentRole.location}
              </p>
            </div>

            {/* 3 Inner Border Cards inverting cleanly with high contrast */}
            <div className="flex flex-col gap-2.5 pt-1 sm:pt-2">
              {EXPERIENCE_HIGHLIGHTS.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="relative flex items-start sm:items-center gap-3 p-3 sm:p-4 rounded-2xl border border-slate-200/90 bg-white/40 backdrop-blur-md group-hover:bg-white/[0.06] group-hover:border-white/15 hover:!bg-white/[0.12] hover:!border-white/30 transition-all duration-300 cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200/90 text-slate-900 group-hover:bg-white/10 group-hover:border-white/20 group-hover:text-white flex items-center justify-center shrink-0 shadow-2xs mt-0.5 sm:mt-0 transition-colors duration-300">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs sm:text-sm font-sans font-medium text-slate-800 group-hover:text-neutral-100 leading-snug transition-colors duration-300">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </InteractiveDarkCard>
      </div>
    </section>
  );
}
