"use client";

import React, { useState } from "react";
import { portfolioData } from "@/data/portfolioData";
import { BentoSectionHeader } from "@/components/ui/BentoCard";
import { InteractiveDarkCard } from "@/components/ui/InteractiveDarkCard";
import { Copy, Check, ArrowUpRight } from "lucide-react";

export default function ContactSection() {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" className="pt-20 sm:pt-28 lg:pt-36 pb-8 sm:pb-12 px-4 sm:px-8 lg:px-16 max-w-[1360px] mx-auto relative z-10">
      <BentoSectionHeader
        title="Let's Build Frontier Systems."
        description="I'm always open to discussing new opportunities, technical collaborations, or impactful engineering challenges. Feel free to reach out directly."
      />

      {/* Main Unified Contact Card with Interactive 3D Dark Inversion */}
      <InteractiveDarkCard
        tiltMax={2}
        className="p-7 sm:p-10 gap-6 sm:gap-8 w-full"
      >
        {/* Card Heading */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 sm:mb-8">
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 group-hover:text-white font-sora tracking-tight transition-colors duration-300">
              Contact Me
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 group-hover:text-neutral-300 font-sans mt-1.5 transition-colors duration-300">
              Direct channels to get in touch for engineering roles, technical consultations, or project collaborations.
            </p>
          </div>
        </div>

        {/* 3 Inner Border Cards inverting cleanly with high contrast */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 w-full">
          {/* Card 1: Email + Copy Icon */}
          <div className="relative group/inner flex flex-col justify-between p-5 sm:p-6 rounded-2xl border border-slate-200/90 bg-white/40 backdrop-blur-md group-hover:bg-white/[0.06] group-hover:border-white/15 hover:!bg-white/[0.12] hover:!border-white/30 transition-all duration-300">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-white border border-slate-200/90 flex items-center justify-center shrink-0 shadow-xs">
                <svg className="w-5 h-5" viewBox="52 42 88 66" aria-label="Official Gmail">
                  <path fill="#4285f4" d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6" />
                  <path fill="#34a853" d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15" />
                  <path fill="#fbbc04" d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2" />
                  <path fill="#ea4335" d="M72 74V48l24 18 24-18v26L96 92" />
                  <path fill="#c5221f" d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2" />
                </svg>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium text-slate-700 bg-white/80 border border-slate-200 group-hover:bg-white/10 group-hover:border-white/20 group-hover:text-white hover:!bg-white/20 active:scale-95 transition-all cursor-pointer shadow-2xs"
                aria-label="Copy email address"
                title="Copy email"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 group-hover:text-emerald-400" />
                    <span className="text-emerald-700 group-hover:text-emerald-400 font-semibold">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-500 group-hover:text-neutral-200" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 group-hover:text-neutral-400 block mb-0.5 transition-colors duration-300">
                DIRECT EMAIL
              </span>
              <a
                href={`mailto:${personal.email}`}
                className="text-sm sm:text-base font-mono font-semibold text-slate-900 group-hover:text-white transition-colors duration-300 truncate block"
                title={personal.email}
              >
                {personal.email}
              </a>
            </div>
          </div>

          {/* Card 2: LinkedIn + Icon + Clickable Link */}
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="relative group/inner flex flex-col justify-between p-5 sm:p-6 rounded-2xl border border-slate-200/90 bg-white/40 backdrop-blur-md group-hover:bg-white/[0.06] group-hover:border-white/15 hover:!bg-white/[0.12] hover:!border-white/30 transition-all duration-300 cursor-pointer"
          >
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-[#0a66c2] text-white flex items-center justify-center shrink-0 shadow-xs">
                <svg className="w-5 h-5 fill-white" viewBox="0 0 72 72" aria-label="LinkedIn">
                  <path
                    d="M62,62 L51.315625,62 L51.315625,43.8021149 C51.315625,38.8127542 49.4197917,36.0245323 45.4707031,36.0245323 C41.1746094,36.0245323 38.9300781,38.9261103 38.9300781,43.8021149 L38.9300781,62 L28.6333333,62 L28.6333333,27.3333333 L38.9300781,27.3333333 L38.9300781,32.0029283 C38.9300781,32.0029283 42.0260417,26.2742151 49.3825521,26.2742151 C56.7356771,26.2742151 62,30.7644705 62,40.051212 L62,62 Z M16.349349,22.7940133 C12.8420573,22.7940133 10,19.9296567 10,16.3970067 C10,12.8643566 12.8420573,10 16.349349,10 C19.8566406,10 22.6970052,12.8643566 22.6970052,16.3970067 C22.6970052,19.9296567 19.8566406,22.7940133 16.349349,22.7940133 Z M11.0325521,62 L21.769401,62 L21.769401,27.3333333 L11.0325521,27.3333333 L11.0325521,62 Z"
                    fill="#FFFFFF"
                  />
                </svg>
              </div>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 group-hover:text-neutral-300 group-hover/inner:text-white transition-colors duration-300">
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover/inner:translate-x-0.5 group-hover/inner:-translate-y-0.5" />
              </div>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 group-hover:text-neutral-400 block mb-0.5 transition-colors duration-300">
                PROFESSIONAL NETWORK
              </span>
              <h4 className="text-sm sm:text-base font-bold text-slate-900 font-sora group-hover:text-white transition-colors duration-300">
                LinkedIn Connection
              </h4>
              <span className="text-xs font-mono text-slate-500 group-hover:text-neutral-300 transition-colors duration-300">
                Muhammad Azfar
              </span>
            </div>
          </a>

          {/* Card 3: GitHub + Icon + Clickable Link */}
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="relative group/inner flex flex-col justify-between p-5 sm:p-6 rounded-2xl border border-slate-200/90 bg-white/40 backdrop-blur-md group-hover:bg-white/[0.06] group-hover:border-white/15 hover:!bg-white/[0.12] hover:!border-white/30 transition-all duration-300 cursor-pointer"
          >
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-black text-white border border-transparent group-hover:border-white/20 flex items-center justify-center shrink-0 shadow-xs transition-colors duration-300">
                <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
              </div>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 group-hover:text-neutral-300 group-hover/inner:text-white transition-colors duration-300">
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover/inner:translate-x-0.5 group-hover/inner:-translate-y-0.5" />
              </div>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 group-hover:text-neutral-400 block mb-0.5 transition-colors duration-300">
                SOURCE CODE
              </span>
              <h4 className="text-sm sm:text-base font-bold text-slate-900 font-sora group-hover:text-white transition-colors duration-300">
                GitHub Profile
              </h4>
              <span className="text-xs font-mono text-slate-500 group-hover:text-neutral-300 transition-colors duration-300">
                @M-Azfar9
              </span>
            </div>
          </a>
        </div>
      </InteractiveDarkCard>
    </section>
  );
}
