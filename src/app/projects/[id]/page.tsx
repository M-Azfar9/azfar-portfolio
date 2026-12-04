import React, { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cacheLife } from "next/cache";
import { Metadata } from "next";
import { portfolioData } from "@/data/portfolioData";
import { SkillIcon } from "@/components/ui/SkillIcon";
import AgentArchitectureDrawer from "@/components/AgentArchitectureDrawer";
import Footer from "@/components/Footer";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";

interface PageProps {
  params: Promise<{ id: string }>;
}

const CANVAS_TINTS = [
  "bg-[#f6f3eb]",
  "bg-[#e8edf2]",
  "bg-[#ebf2ed]",
  "bg-[#f3edf5]",
  "bg-[#f5f2eb]",
  "bg-[#e7eef4]",
  "bg-[#edf3ee]",
] as const;

export async function generateStaticParams() {
  return portfolioData.projects.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const project = portfolioData.projects.find((p) => p.id === id);

  if (!project) {
    return {
      title: "Project Not Found | Muhammad Azfar",
    };
  }

  return {
    title: `${project.title} | Muhammad Azfar`,
    description: project.subtitle,
  };
}

async function getCachedProjectContext(id: string) {
  "use cache";
  cacheLife("max");

  const projectIndex = portfolioData.projects.findIndex((p) => p.id === id);
  if (projectIndex === -1) return null;

  const allProjects = portfolioData.projects;
  const project = allProjects[projectIndex];
  const prevProject =
    projectIndex > 0 ? allProjects[projectIndex - 1] : allProjects[allProjects.length - 1];
  const nextProject =
    projectIndex < allProjects.length - 1 ? allProjects[projectIndex + 1] : allProjects[0];

  return {
    project,
    prevProject,
    nextProject,
    canvasBg: CANVAS_TINTS[projectIndex % CANVAS_TINTS.length],
  };
}

function ProjectDetailSkeleton() {
  return (
    <section className="w-full bg-[#FFFFFF] pt-28 sm:pt-32 pb-16 px-4 sm:px-8 lg:px-16 flex-1">
      <div className="max-w-[1360px] mx-auto">
        <div className="flex flex-col gap-4 max-w-4xl">
          <div className="h-6 w-32 rounded-full bg-[#F3F3F1] border border-slate-200/80 animate-pulse" />
          <div className="h-12 sm:h-14 w-3/4 rounded-2xl bg-[#F3F3F1] animate-pulse" />
          <div className="h-6 w-2/3 rounded-xl bg-slate-100 animate-pulse" />
        </div>
        <div className="mt-8 sm:mt-10 w-full h-[250px] xs:h-[310px] sm:h-[430px] md:h-[520px] bg-[#F3F3F1] rounded-[24px] sm:rounded-[36px] border border-slate-200/80 animate-pulse" />
      </div>
    </section>
  );
}

async function ProjectDetailContent({ params }: PageProps) {
  const { id } = await params;
  const context = await getCachedProjectContext(id);

  if (!context) {
    notFound();
  }

  const { project, prevProject, nextProject, canvasBg } = context;

  return (
    <>
      {/* Band 1 (#FFFFFF): Project Hero Header & Visual Showcase */}
      <section className="w-full bg-[#FFFFFF] pt-28 sm:pt-32 pb-12 sm:pb-16 px-4 sm:px-8 lg:px-16">
        <div className="max-w-[1360px] mx-auto">
          <div className="flex flex-col gap-4 max-w-4xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full text-[11px] font-mono font-semibold uppercase tracking-[0.08em] bg-[#F3F3F1] border border-slate-200/90 text-slate-700">
                {project.tagLabel || project.category}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold font-sora text-[#090d16] tracking-tight leading-[1.1]">
              {project.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 font-sans max-w-3xl leading-relaxed">
              {project.subtitle}
            </p>

            {(project.githubUrl || project.huggingfaceUrl) && (
              <div className="pt-2 flex flex-wrap items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#090d16] text-white [@media(hover:hover)_and_(pointer:fine)]:hover:bg-neutral-800 font-inter font-semibold text-xs sm:text-sm transition-colors duration-150 shadow-xs cursor-pointer group"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                      />
                    </svg>
                    <span>Explore on GitHub</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5" />
                  </a>
                )}

                {project.huggingfaceUrl && (
                  <a
                    href={project.huggingfaceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#090d16]/25 bg-white text-[#090d16] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#090d16] [@media(hover:hover)_and_(pointer:fine)]:hover:text-white [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#090d16] font-inter font-semibold text-xs sm:text-sm transition-colors duration-150 cursor-pointer group"
                  >
                    <span>Weights &amp; GGUF on Hugging Face</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Visual Showcase Stage */}
          <div
            className={`mt-8 sm:mt-10 w-full h-[250px] xs:h-[310px] sm:h-[430px] md:h-[520px] ${canvasBg} rounded-[24px] sm:rounded-[36px] border border-slate-200/80 flex items-center justify-center p-5 sm:p-10 overflow-hidden shadow-[0_8px_30px_-8px_rgba(15,23,42,0.06)] relative`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={encodeURI(project.image || "/Projects-SS/qwen-fine-tuning.webp")}
              alt={project.title}
              fetchPriority="high"
              decoding="sync"
              className="w-full h-full object-contain rounded-2xl transition-transform duration-300 ease-out [@media(hover:hover)_and_(pointer:fine)]:hover:scale-[1.01]"
            />
          </div>

          {/* Plain-English Overview & Benchmark Strip (when provided) */}
          {(project.overview || project.benchmarks) && (
            <div className="mt-10 sm:mt-14 pt-10 border-t border-slate-200/80 flex flex-col gap-8">
              {project.overview && (
                <div className="max-w-4xl">
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-slate-500 block mb-2">
                    AT A GLANCE
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold font-sora text-[#090d16] tracking-tight mb-4">
                    What It Does &amp; Why It Matters
                  </h2>
                  <div className="space-y-3 text-sm sm:text-base text-slate-700 font-sans leading-relaxed">
                    {project.overview.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              )}

              {project.benchmarks && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80 border-t border-b border-slate-200/80">
                  {project.benchmarks.map((item) => (
                    <div key={item.label} className="py-5 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                      <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.14em] text-slate-500 block">
                        {item.label}
                      </span>
                      <span className="text-2xl sm:text-3xl font-bold font-sora text-[#090d16] mt-1 block">
                        {item.value}
                      </span>
                      <span className="text-xs font-sans text-slate-600 mt-1 block leading-snug">
                        {item.detail}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {project.id === "doxer-ai" && <AgentArchitectureDrawer />}
        </div>
      </section>

      {/* Band 2 (#F3F3F1): 2-Column Editorial Split for Architecture & Tech Stack */}
      <section className="w-full bg-[#F3F3F1] py-14 sm:py-20 px-4 sm:px-8 lg:px-16">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Engineering Breakdown or Deliverables */}
          <div className="lg:col-span-7 lg:pr-12 lg:border-r lg:border-slate-200/80 flex flex-col">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-slate-500 mb-2">
              01 · ENGINEERING DEEP DIVE
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-sora text-[#090d16] tracking-tight mb-6">
              How It Works &amp; Measured Outcomes
            </h2>

            {project.caseStudySections ? (
              <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
                {project.caseStudySections.map((section, idx) => (
                  <div key={section.title} className="py-6 first:pt-5 last:pb-5 flex flex-col gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] font-mono font-semibold text-slate-400">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold font-sora text-[#090d16] tracking-tight">
                        {section.title}
                      </h3>
                    </div>

                    <p className="text-sm sm:text-[15px] text-slate-700 font-sans leading-relaxed">
                      {section.narrative}
                    </p>

                    <ul className="space-y-2.5 pt-1">
                      {section.highlights.map((point, pIdx) => (
                        <li
                          key={pIdx}
                          className="flex items-start gap-3 text-xs sm:text-sm text-slate-700 leading-relaxed font-sans"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#090d16] mt-0.5 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <ul className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
                {project.description.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3.5 py-4 sm:py-5 text-sm sm:text-base text-slate-700 leading-relaxed font-sans"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#090d16] mt-0.5 shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Right Column: Technologies Used (Chip Badges) & Repository */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div>
              <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-slate-500 block mb-2">
                02 · ENGINEERING STACK
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-sora text-[#090d16] tracking-tight mb-6">
                Technologies Used
              </h2>

              <div className="flex flex-wrap gap-2.5 sm:gap-3">
                {project.technologies.map((tech) => (
                  <div
                    key={tech}
                    className="group inline-flex items-center gap-2.5 pl-2 pr-4 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-[0_2px_8px_-2px_rgba(15,23,42,0.04)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#090d16]/35 [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 transition-[border-color,transform] duration-150"
                  >
                    <SkillIcon name={tech} size="sm" />
                    <span className="text-xs sm:text-sm font-sans font-medium text-slate-800">
                      {tech}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {project.githubUrl && (
              <div className="pt-6 border-t border-slate-200/80 flex flex-col items-start gap-3">
                <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-slate-500">
                  SOURCE REPOSITORY
                </span>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#090d16]/25 bg-white text-[#090d16] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#090d16] [@media(hover:hover)_and_(pointer:fine)]:hover:text-white [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#090d16] font-mono text-xs font-semibold transition-colors duration-150 cursor-pointer group"
                >
                  <span>View Repository on GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5" />
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Band 3 (#FFFFFF): Previous / Next Project Editorial Navigation */}
      <section className="w-full bg-[#FFFFFF] py-12 sm:py-16 px-4 sm:px-8 lg:px-16">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80 border-t border-b border-slate-200/80">
          <Link
            href={`/projects/${prevProject.id}`}
            prefetch={true}
            className="group py-6 sm:pr-8 flex items-center gap-4 transition-colors active:scale-[0.99]"
          >
            <div className="w-10 h-10 rounded-full bg-[#F3F3F1] border border-slate-200/90 flex items-center justify-center text-slate-700 [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-[#090d16] [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-white [@media(hover:hover)_and_(pointer:fine)]:group-hover:border-[#090d16] [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-x-1 transition-[background-color,color,border-color,transform] duration-150 shrink-0">
              <ChevronLeft className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-400 block mb-0.5">
                PREVIOUS PROJECT
              </span>
              <span className="text-sm sm:text-base font-bold font-sora text-[#090d16] [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-slate-600 transition-colors line-clamp-1">
                {prevProject.title}
              </span>
            </div>
          </Link>

          <Link
            href={`/projects/${nextProject.id}`}
            prefetch={true}
            className="group py-6 sm:pl-8 flex items-center justify-between sm:justify-end gap-4 sm:text-right transition-colors active:scale-[0.99]"
          >
            <div className="min-w-0">
              <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-400 block mb-0.5">
                NEXT PROJECT
              </span>
              <span className="text-sm sm:text-base font-bold font-sora text-[#090d16] [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-slate-600 transition-colors line-clamp-1">
                {nextProject.title}
              </span>
            </div>
            <div className="w-10 h-10 rounded-full bg-[#F3F3F1] border border-slate-200/90 flex items-center justify-center text-slate-700 [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-[#090d16] [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-white [@media(hover:hover)_and_(pointer:fine)]:group-hover:border-[#090d16] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-1 transition-[background-color,color,border-color,transform] duration-150 shrink-0">
              <ChevronRight className="w-5 h-5" />
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}

export default function ProjectDetailPage({ params }: PageProps) {
  return (
    <main className="relative min-h-screen w-full bg-[#FFFFFF] text-[#090d16] flex flex-col justify-between">
      {/* Static App Shell Top Navbar */}
      <header className="fixed top-0 inset-x-0 z-50 bg-[#F3F3F1]/90 backdrop-blur-md pt-[env(safe-area-inset-top,0px)] border-b border-slate-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 h-16 sm:h-[72px] flex items-center justify-between text-[#090d16]">
          <Link href="/" prefetch={true} className="flex items-center cursor-pointer group shrink-0">
            <span className="font-hero text-lg sm:text-xl tracking-[0.06em] text-[#090d16] font-bold [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-70 transition-opacity duration-150">
              AZFAR
            </span>
          </Link>

          <Link
            href="/#projects"
            prefetch={true}
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#090d16] text-white [@media(hover:hover)_and_(pointer:fine)]:hover:bg-neutral-800 active:scale-[0.97] font-inter text-xs font-semibold transition-[background-color,transform] duration-150 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Projects</span>
          </Link>
        </div>
      </header>

      <Suspense fallback={<ProjectDetailSkeleton />}>
        <ProjectDetailContent params={params} />
      </Suspense>

      <Footer />
    </main>
  );
}
