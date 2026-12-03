"use client";

import React, { useState } from "react";
import { portfolioData } from "@/data/portfolioData";
import { BentoSectionHeader } from "@/components/ui/BentoCard";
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
    <section id="contact" className="w-full bg-[#FFFFFF] pt-20 sm:pt-28 lg:pt-36 pb-8 sm:pb-12 px-4 sm:px-8 lg:px-16 relative z-10">
      <div className="max-w-[1360px] mx-auto">
      <BentoSectionHeader
        title="Contact Me"
        description="I'm always open to discussing new opportunities, technical collaborations, or impactful engineering challenges. Feel free to reach out directly."
      />

      {/* Clean Card-Free Contact Channels */}
      <div className="w-full border-t border-b border-slate-200/80 py-8 sm:py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-slate-200/80">
          {/* Channel 1: Email + Copy Icon */}
          <div className="flex flex-col justify-between md:pr-8">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/90 flex items-center justify-center shrink-0">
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
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 active:scale-95 transition-all cursor-pointer"
                aria-label="Copy email address"
                title="Copy email"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700 font-semibold">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-500" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-0.5">
                DIRECT EMAIL
              </span>
              <a
                href={`mailto:${personal.email}`}
                className="text-sm sm:text-base font-mono font-semibold text-slate-900 hover:text-slate-600 transition-colors duration-200 truncate block"
                title={personal.email}
              >
                {personal.email}
              </a>
            </div>
          </div>

          {/* Channel 2: LinkedIn */}
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between md:px-8 cursor-pointer"
          >
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#0a66c2] text-white flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 fill-white" viewBox="0 0 72 72" aria-label="LinkedIn">
                  <path
                    d="M62,62 L51.315625,62 L51.315625,43.8021149 C51.315625,38.8127542 49.4197917,36.0245323 45.4707031,36.0245323 C41.1746094,36.0245323 38.9300781,38.9261103 38.9300781,43.8021149 L38.9300781,62 L28.6333333,62 L28.6333333,27.3333333 L38.9300781,27.3333333 L38.9300781,32.0029283 C38.9300781,32.0029283 42.0260417,26.2742151 49.3825521,26.2742151 C56.7356771,26.2742151 62,30.7644705 62,40.051212 L62,62 Z M16.349349,22.7940133 C12.8420573,22.7940133 10,19.9296567 10,16.3970067 C10,12.8643566 12.8420573,10 16.349349,10 C19.8566406,10 22.6970052,12.8643566 22.6970052,16.3970067 C22.6970052,19.9296567 19.8566406,22.7940133 16.349349,22.7940133 Z M11.0325521,62 L21.769401,62 L21.769401,27.3333333 L11.0325521,27.3333333 L11.0325521,62 Z"
                    fill="#FFFFFF"
                  />
                </svg>
              </div>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 group-hover:text-slate-900 transition-colors duration-200">
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-0.5">
                PROFESSIONAL NETWORK
              </span>
              <h4 className="text-sm sm:text-base font-bold text-slate-900 font-sora group-hover:text-slate-700 transition-colors duration-200">
                LinkedIn Connection
              </h4>
              <span className="text-xs font-mono text-slate-500">
                Muhammad Azfar
              </span>
            </div>
          </a>

          {/* Channel 3: GitHub */}
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between md:pl-8 cursor-pointer"
          >
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
              </div>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 group-hover:text-slate-900 transition-colors duration-200">
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-0.5">
                SOURCE CODE
              </span>
              <h4 className="text-sm sm:text-base font-bold text-slate-900 font-sora group-hover:text-slate-700 transition-colors duration-200">
                GitHub Profile
              </h4>
              <span className="text-xs font-mono text-slate-500">
                @M-Azfar9
              </span>
            </div>
          </a>
        </div>
      </div>
      </div>
    </section>
  );
}
