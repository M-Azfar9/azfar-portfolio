"use client";

import React from "react";
import { portfolioData } from "@/data/portfolioData";
import { User } from "lucide-react";
import WorkingBotSection from "@/components/WorkingBotSection";

export default function AboutSection() {
  const { personal } = portfolioData;

  return (
    <section
      id="about"
      className="w-full bg-[#FFFFFF] py-12 sm:py-20 lg:py-28 px-4 sm:px-8 lg:px-16 relative z-20"
    >
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
        {/* Left Column: Engineering Profile & Narrative */}
        <div className="lg:col-span-6 lg:pr-12 lg:border-r lg:border-slate-200/80 flex flex-col">
          <div className="flex items-center justify-between gap-3 mb-5 sm:mb-7">
            <span className="text-[11px] sm:text-xs font-mono font-semibold text-slate-500 tracking-[0.14em] uppercase">
              ENGINEERING PROFILE
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white text-slate-700 border border-slate-200 text-[11px] font-mono font-medium">
              NUST
            </span>
          </div>

          <div className="mb-5 sm:mb-7">
            <div className="flex items-center gap-2.5">
              <User className="w-5 h-5 sm:w-6 sm:h-6 text-slate-900 shrink-0" />
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-sora tracking-tight">
                About Me
              </h2>
            </div>
            <p className="text-sm sm:text-[15px] font-mono text-slate-600 mt-1.5">
              {personal.role}
            </p>
          </div>

          <blockquote className="border-l-2 border-slate-200 pl-4 sm:pl-5 mb-5 sm:mb-7">
            <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed font-sans italic">
              &ldquo;There&apos;s something rewarding about turning complex problems into simpler, meaningful solutions. That curiosity drew me to software engineering, while the possibilities of AI inspired me to explore how intelligent technology can make everyday experiences better.&rdquo;
            </p>
          </blockquote>

          <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed font-sans">
            Hi, I&apos;m <strong className="text-slate-900 font-semibold">Muhammad Azfar</strong>. A Python &amp; AI Engineer and Flutter Developer, currently pursuing my Bachelor&apos;s in Software Engineering at the{" "}
            <strong className="text-slate-900 font-semibold">
              National University of Sciences and Technology (NUST)
            </strong>
            . My work revolves around building AI-powered applications, exploring LLMs, and developing agentic systems that turn ideas into practical solutions.
          </p>
        </div>

        {/* Right Column: Auto-looping Minecraft Bot Animation (pauses on hover) */}
        <div className="lg:col-span-6 flex items-center justify-center">
          <div className="w-full max-w-[360px] sm:max-w-[440px] lg:max-w-[500px]">
            <WorkingBotSection />
          </div>
        </div>
      </div>
    </section>
  );
}
