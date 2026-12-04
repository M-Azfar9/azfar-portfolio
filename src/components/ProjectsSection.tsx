"use client";

import React, { useEffect, useRef } from "react";
import Link, { useLinkStatus } from "next/link";
import { useRouter } from "next/navigation";
import { useReducedMotion } from "motion/react";
import { portfolioData } from "@/data/portfolioData";
import { BentoSectionHeader } from "@/components/ui/BentoCard";
import { InteractiveDarkCard } from "@/components/ui/InteractiveDarkCard";
import { ArrowUpRight } from "lucide-react";

function getCanvasTint(idx: number) {
  const tints = [
    "bg-[#f6f3eb]",
    "bg-[#e8edf2]",
    "bg-[#ebf2ed]",
    "bg-[#f3edf5]",
    "bg-[#f5f2eb]",
    "bg-[#e7eef4]",
    "bg-[#edf3ee]",
    "bg-[#f4edf2]",
  ];
  return tints[idx % tints.length];
}

function getCategoryLabel(category: string) {
  switch (category) {
    case "ai":
      return "Generative AI";
    case "mobile":
      return "Flutter Mobile";
    case "ml":
      return "Machine Learning";
    default:
      return "Software";
  }
}

function ProjectCardLinkStatus() {
  const { pending } = useLinkStatus();
  return (
    <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-800 [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-white transition-colors duration-200">
      <span>{pending ? "Opening" : "Details"}</span>
      {pending ? (
        <span
          aria-hidden="true"
          className="w-3 h-3 rounded-full border-[1.5px] border-current border-t-transparent animate-spin"
        />
      ) : (
        <ArrowUpRight className="w-3.5 h-3.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5 transition-transform duration-150" />
      )}
    </div>
  );
}

interface ProjectCardProps {
  project: (typeof portfolioData.projects)[number];
  index: number;
  variant: "marquee" | "grid";
  onWarmRoute: (href: string) => void;
}

function ProjectCard({ project, index, variant, onWarmRoute }: ProjectCardProps) {
  const canvasBg = getCanvasTint(index);
  const isMarquee = variant === "marquee";
  const href = `/projects/${project.id}`;

  return (
    <Link
      href={href}
      prefetch={true}
      onMouseEnter={() => onWarmRoute(href)}
      onFocus={() => onWarmRoute(href)}
      onTouchStart={() => onWarmRoute(href)}
      className={
        isMarquee
          ? "block w-[285px] sm:w-[350px] lg:w-[390px] shrink-0 cursor-pointer"
          : "block h-full cursor-pointer"
      }
    >
      <InteractiveDarkCard
        tiltMax={isMarquee ? 3 : 3.5}
        className={`!p-0 h-full ${isMarquee ? "rounded-3xl sm:rounded-[28px]" : "rounded-3xl sm:rounded-[32px]"}`}
      >
        {/* Showcase Image Stage */}
        <div
          className={`${
            isMarquee
              ? "h-[175px] sm:h-[210px] lg:h-[230px] p-4 sm:p-6"
              : "h-[220px] sm:h-[300px] md:h-[340px] p-4 sm:p-8"
          } ${canvasBg} [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-white/[0.04] transition-colors duration-200 flex items-center justify-center relative overflow-hidden`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={encodeURI(project.image || "/Projects-SS/qwen-fine-tuning.webp")}
            alt={project.title}
            loading={index < 4 && isMarquee ? "eager" : "lazy"}
            decoding="async"
            onError={(e) => {
              const target = e.currentTarget;
              if (!target.src.includes("qwen-fine-tuning.webp")) {
                target.src = "/Projects-SS/qwen-fine-tuning.webp";
              }
            }}
            className="max-h-full max-w-full object-contain rounded-xl sm:rounded-2xl shadow-md [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.025] transition-transform duration-300 ease-out"
          />
        </div>

        {/* Bottom Metadata Bar */}
        <div
          className={`${
            isMarquee ? "p-5 sm:p-6 gap-3" : "p-5 sm:p-8 gap-3 sm:gap-4"
          } flex flex-col justify-between bg-transparent flex-1`}
        >
          <div className="space-y-1 sm:space-y-1.5">
            <h3
              className={`${
                isMarquee ? "text-base sm:text-xl line-clamp-1" : "text-lg sm:text-2xl"
              } font-bold text-slate-900 font-sora tracking-tight [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-white transition-colors duration-200`}
            >
              {project.title}
            </h3>
            <p
              className={`${
                isMarquee ? "text-xs sm:text-[13px]" : "text-xs sm:text-sm truncate"
              } text-slate-500 font-sans leading-relaxed line-clamp-1 [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-neutral-300 transition-colors duration-200`}
            >
              {project.subtitle}
            </p>
          </div>

          <div className="flex items-center justify-between pt-2.5 border-t border-slate-100 [@media(hover:hover)_and_(pointer:fine)]:group-hover:border-white/10 transition-colors duration-200">
            <span className="inline-flex items-center px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-xs font-mono font-medium bg-slate-100 text-slate-700 border border-slate-200/70 [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-white/10 [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-white [@media(hover:hover)_and_(pointer:fine)]:group-hover:border-white/20 transition-colors duration-200">
              {project.tagLabel || getCategoryLabel(project.category)}
            </span>

            <ProjectCardLinkStatus />
          </div>
        </div>
      </InteractiveDarkCard>
    </Link>
  );
}

export default function ProjectsSection() {
  const router = useRouter();
  const shouldReduceMotion = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isPausedRef = useRef(false);
  const isVisibleRef = useRef(false);
  const isTabVisibleRef = useRef(true);
  const prefetchedRef = useRef(new Set<string>());
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragStateRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startScrollLeft: 0,
  });

  const allProjects = portfolioData.projects;
  const marqueeProjects = [...allProjects, ...allProjects];

  const warmRoute = (href: string) => {
    if (prefetchedRef.current.has(href)) return;
    prefetchedRef.current.add(href);
    router.prefetch(href);
  };

  // Pre-warm all unique project routes once #projects approaches viewport
  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const warmObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        for (const project of allProjects) {
          warmRoute(`/projects/${project.id}`);
        }
        warmObserver.disconnect();
      },
      { rootMargin: "350px 0px" }
    );

    warmObserver.observe(sectionEl);
    return () => warmObserver.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-scroll horizontally only when #projects is in view and tab is visible
  useEffect(() => {
    const el = scrollRef.current;
    const sectionEl = sectionRef.current;
    if (!el || !sectionEl || shouldReduceMotion) return;

    if (el.scrollLeft === 0) {
      el.scrollLeft = 2;
    }

    let rafId: number | null = null;
    let lastTime = performance.now();
    const SPEED_PX_PER_SEC = 55;

    const tick = (now: number) => {
      if (!isVisibleRef.current || !isTabVisibleRef.current) {
        rafId = null;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isPausedRef.current && !dragStateRef.current.active) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          el.scrollLeft += SPEED_PX_PER_SEC * dt;
          if (el.scrollLeft >= halfWidth) {
            el.scrollLeft -= halfWidth;
          }
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      const shouldRun = isVisibleRef.current && isTabVisibleRef.current;
      if (shouldRun && rafId === null) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      } else if (!shouldRun && rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const viewObserver = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
        syncLoop();
      },
      { threshold: 0.05 }
    );
    viewObserver.observe(sectionEl);

    const handleVisibility = () => {
      isTabVisibleRef.current = !document.hidden;
      syncLoop();
    };
    isTabVisibleRef.current = !document.hidden;
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      viewObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, [shouldReduceMotion]);

  const handleMarqueeScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const halfWidth = el.scrollWidth / 2;
    if (halfWidth <= 0) return;

    if (el.scrollLeft >= halfWidth) {
      el.scrollLeft -= halfWidth;
    } else if (el.scrollLeft <= 1) {
      el.scrollLeft += halfWidth;
    }
  };

  const pauseTemporarily = (delayMs = 1200) => {
    isPausedRef.current = true;
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      isPausedRef.current = false;
    }, delayMs);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el) return;
    dragStateRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
    };
    isPausedRef.current = true;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    const drag = dragStateRef.current;
    if (!el || !drag.active) return;

    const dx = e.clientX - drag.startX;
    if (Math.abs(dx) > 6) {
      drag.moved = true;
      el.scrollLeft = drag.startScrollLeft - dx;
    }
  };

  const endMouseDrag = (resume = false) => {
    dragStateRef.current.active = false;
    if (resume) {
      isPausedRef.current = false;
    }
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragStateRef.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      dragStateRef.current.moved = false;
    }
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="w-full bg-[#FFFFFF] py-16 sm:py-24 lg:py-32 px-4 sm:px-8 lg:px-16 relative z-20"
    >
      <div className="max-w-[1360px] mx-auto">
        <style>{`
          .projects-scroll-hide {
            scrollbar-width: none;
            -ms-overflow-style: none;
          }
          .projects-scroll-hide::-webkit-scrollbar {
            display: none;
          }
        `}</style>

        <BentoSectionHeader
          title="Featured Systems & Projects"
          description="A showcase of systems I've built, from multi-agent workflows and local RAG search engines to production-ready Flutter mobile applications."
        />

        {/* Interactive Auto-Scrolling Horizontal Marquee */}
        <div
          ref={scrollRef}
          onScroll={handleMarqueeScroll}
          onMouseEnter={() => {
            if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
            isPausedRef.current = true;
          }}
          onMouseLeave={() => endMouseDrag(true)}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={() => endMouseDrag(false)}
          onClickCapture={handleClickCapture}
          onTouchStart={() => {
            if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
            isPausedRef.current = true;
          }}
          onTouchEnd={() => pauseTemporarily(1200)}
          onWheel={() => pauseTemporarily(1200)}
          className="projects-scroll-hide relative w-full overflow-x-auto marquee-mask py-3 cursor-grab active:cursor-grabbing select-none"
        >
          <div className="flex flex-row flex-nowrap items-stretch gap-5 sm:gap-7 w-max">
            {marqueeProjects.map((project, idx) => (
              <ProjectCard
                key={`${project.id}-${idx}`}
                project={project}
                index={idx % allProjects.length}
                variant="marquee"
                onWarmRoute={warmRoute}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
