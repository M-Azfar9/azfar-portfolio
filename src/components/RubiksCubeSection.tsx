"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import {
  Briefcase,
  Smartphone,
  ShieldCheck,
  Layers,
  GitBranch,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { SkillIcon } from "@/components/ui/SkillIcon";

const ExperiencePhysicsBox = dynamic(() => import("./ExperiencePhysicsBox"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[380px] sm:h-[460px] lg:h-[520px] rounded-2xl bg-white border border-[#E2E8F0]" />
  ),
});

const BULLET_ICONS = [Smartphone, ShieldCheck, Layers, GitBranch] as const;

export default function RubiksCubeSection() {
  const { experience } = portfolioData;
  const currentRole = experience[0];
  const [showDetails, setShowDetails] = useState(false);

  return (
    <section
      id="experience"
      className="w-full bg-[#F3F3F1] py-16 sm:py-24 lg:py-28 px-4 sm:px-8 lg:px-16 relative z-20"
    >
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Right Column on Desktop (First on Mobile): Professional Experience */}
        <div className="order-1 lg:order-2 lg:col-span-6 lg:pl-4 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
            <span className="text-[11px] sm:text-xs font-mono font-semibold text-slate-600 tracking-[0.14em] uppercase">
              PROFESSIONAL EXPERIENCE
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white text-slate-700 border border-slate-200 text-[11px] font-mono font-medium whitespace-nowrap shrink-0">
              {currentRole.period}
            </span>
          </div>

          <div className="mb-5">
            <div className="flex items-center gap-2.5">
              <Briefcase className="w-5 h-5 sm:w-6 sm:h-6 text-slate-900 shrink-0" />
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-sora tracking-tight leading-snug">
                {currentRole.role}
              </h2>
            </div>
            <p className="text-sm sm:text-[15px] font-mono text-slate-600 mt-1.5">
              {currentRole.company} · {currentRole.location}
            </p>
            {currentRole.summary && (
              <p className="text-sm text-slate-600 leading-relaxed mt-3">
                {currentRole.summary}
              </p>
            )}
          </div>

          {/* Career Progression Timeline */}
          {currentRole.progression && currentRole.progression.length > 0 && (
            <div className="mb-6 pl-3.5 border-l-2 border-slate-200 space-y-2.5">
              {currentRole.progression.map((step, idx) => (
                <div key={step.role} className="relative flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <span
                    className={`absolute -left-[19px] top-1.5 w-2 h-2 rounded-full ${
                      idx === 0 ? "bg-slate-900" : "bg-slate-400"
                    }`}
                  />
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="text-xs sm:text-sm font-semibold text-slate-900">
                      {step.role}
                    </span>
                    {step.note && (
                      <span className="text-[11px] text-slate-500">
                        · {step.note}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] font-mono text-slate-500 whitespace-nowrap">
                    {step.period}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* 4 Concise Impact Bullets */}
          <div className="flex flex-col gap-2.5 mb-6">
            {currentRole.description.map((point, idx) => {
              const Icon = BULLET_ICONS[idx % BULLET_ICONS.length];
              return (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 sm:p-3.5 rounded-xl border border-slate-200/80 bg-white hover:border-slate-300 transition-colors duration-200"
                >
                  <div className="w-7 h-7 rounded-lg bg-slate-50 border border-slate-200/80 text-slate-800 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs sm:text-[13.5px] font-sans text-slate-700 leading-relaxed">
                    {point}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Tech Stack Chips */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {currentRole.technologies.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-slate-200/90 text-[11px] font-mono text-slate-700"
              >
                <SkillIcon name={tech} size="sm" />
                <span>{tech}</span>
              </span>
            ))}
          </div>

          {/* Optional Expandable Role Details Drawer */}
          {currentRole.detailedSections && currentRole.detailedSections.length > 0 && (
            <div className="border-t border-slate-200/80 pt-4">
              <button
                type="button"
                onClick={() => setShowDetails((prev) => !prev)}
                aria-expanded={showDetails}
                className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-slate-900 hover:text-slate-600 transition-colors cursor-pointer"
              >
                <span>{showDetails ? "Hide Role Details" : "View Role Details"}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    showDetails ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                aria-hidden={!showDetails}
                className={`grid transition-[grid-template-rows,opacity] duration-[260ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${
                  showDetails
                    ? "grid-rows-[1fr] opacity-100 mt-4"
                    : "grid-rows-[0fr] opacity-0 mt-0 pointer-events-none"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="space-y-4 pt-4 border-t border-slate-200/60">
                    {currentRole.detailedSections.map((section) => (
                      <div key={section.title}>
                        <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-900 mb-2 flex items-center gap-1.5">
                          <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
                          {section.title}
                        </h3>
                        <ul className="space-y-1.5 pl-5 list-disc text-xs sm:text-[13px] text-slate-600 leading-relaxed marker:text-slate-400">
                          {section.points.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Left Column on Desktop (Second on Mobile): Interactive Monochrome Physics Box */}
        <div className="order-2 lg:order-1 lg:col-span-6 lg:pr-12 lg:border-r lg:border-slate-200/80 lg:sticky lg:top-28 flex items-center justify-center w-full">
          <div className="w-full max-w-[540px]">
            <ExperiencePhysicsBox />
          </div>
        </div>
      </div>
    </section>
  );
}
