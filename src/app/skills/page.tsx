import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowLeft, Layers } from "lucide-react";
import { FULL_SKILLS, type SkillDomain } from "@/data/skillsData";
import { SkillIcon } from "@/components/ui/SkillIcon";
import Footer from "@/components/Footer";

function slugifyDomain(category: string): string {
  return category
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function SkillDomainBand({
  skillGroup,
  index,
}: {
  skillGroup: SkillDomain;
  index: number;
}) {
  const isGrayBand = index % 2 === 0;
  const bandBg = isGrayBand ? "bg-[#F3F3F1]" : "bg-[#FFFFFF]";
  const chipBg = isGrayBand ? "bg-[#FFFFFF]" : "bg-[#F3F3F1]";
  const domainId = slugifyDomain(skillGroup.category);
  const indexLabel = String(index + 1).padStart(2, "0");

  return (
    <section
      id={domainId}
      className={`w-full ${bandBg} py-12 sm:py-16 px-4 sm:px-8 lg:px-16 scroll-mt-24`}
    >
      <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
        {/* Left Column: Index, Icon & Domain Title */}
        <div className="lg:col-span-4 lg:pr-10 lg:border-r lg:border-slate-200/80 flex flex-col">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-[11px] font-mono font-semibold tracking-[0.14em] text-slate-400">
              {indexLabel}
            </span>
            <span className="h-[1px] w-6 bg-slate-200" aria-hidden="true" />
            <span className="text-[11px] font-mono font-medium text-slate-500">
              {skillGroup.items.length} items
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-[#090d16] font-sora tracking-tight leading-snug">
            {skillGroup.category}
          </h2>
        </div>

        {/* Right Column: Chip Badges with Official Logos or Gradient Deltha Monograms */}
        <div className="lg:col-span-8 flex flex-wrap gap-2.5 sm:gap-3">
          {skillGroup.items.map((item) => (
            <div
              key={item}
              className={`group inline-flex items-center gap-2.5 pl-2 pr-4 py-1.5 rounded-full ${chipBg} border border-slate-200/90 shadow-[0_2px_8px_-2px_rgba(15,23,42,0.04)] hover:border-[#090d16]/35 hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200`}
            >
              <SkillIcon name={item} size="sm" />
              <span className="text-xs sm:text-sm font-sans font-medium text-slate-800">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export const metadata: Metadata = {
  title: "Technical Architecture Matrix | Muhammad Azfar",
  description:
    "Complete technical stack across Generative AI, agentic workflows, fine-tuning, Flutter mobile development, retrieval, cloud, evaluation, and ML/DL algorithms.",
};

export default function SkillsPage() {
  return (
    <main className="relative min-h-screen w-full bg-[#FFFFFF] text-[#090d16] flex flex-col justify-between">
      {/* Sticky Top Navbar matching Main Portfolio Theme */}
      <header className="fixed top-0 inset-x-0 z-50 bg-[#F3F3F1]/90 backdrop-blur-md pt-[env(safe-area-inset-top,0px)] border-b border-slate-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 h-16 sm:h-[72px] flex items-center justify-between text-[#090d16]">
          <Link href="/" prefetch={true} className="flex items-center cursor-pointer group shrink-0">
            <span className="font-hero text-lg sm:text-xl tracking-[0.06em] text-[#090d16] font-bold [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-70 transition-opacity duration-150">
              AZFAR
            </span>
          </Link>

          <Link
            href="/#skills"
            prefetch={true}
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#090d16] text-white [@media(hover:hover)_and_(pointer:fine)]:hover:bg-neutral-800 active:scale-[0.97] font-inter text-xs font-semibold transition-[background-color,transform] duration-150 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      {/* Editorial Header Band */}
      <section className="w-full bg-[#FFFFFF] pt-28 sm:pt-32 pb-12 sm:pb-16 px-4 sm:px-8 lg:px-16">
        <div className="max-w-[1360px] mx-auto">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F3F3F1] border border-slate-200/90 text-[11px] font-mono font-semibold tracking-[0.12em] text-slate-600 uppercase mb-5">
              <Layers className="w-3.5 h-3.5 text-slate-800" />
              <span>Technical Architecture Matrix</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#090d16] font-sora leading-[1.12]">
              All Tech Stacks &amp; Engineering Domains
            </h1>

            <p className="text-sm sm:text-base text-slate-600 font-sans leading-relaxed mt-4 max-w-2xl">
              Core technologies, frameworks, and machine learning &amp; deep learning architectures I use to build evaluated agentic workflows, fine-tuned models, and scalable cross-platform apps.
            </p>
          </div>
        </div>
      </section>

      {/* Alternating Full-Bleed Domain Bands */}
      <div className="w-full flex-1">
        {FULL_SKILLS.map((skillGroup, idx) => (
          <SkillDomainBand
            key={skillGroup.category}
            skillGroup={skillGroup}
            index={idx}
          />
        ))}
      </div>

      <Footer />
    </main>
  );
}
