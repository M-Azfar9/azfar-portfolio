"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";

type CardSurface = "white" | "dark" | "ice" | "stone";

interface StoryCard {
  id: string;
  tag: string;
  caption: string;
  surface: CardSurface;
}

const STORY_CARDS: StoryCard[] = [
  {
    id: "builder",
    tag: "01 · BUILDER",
    caption: "Turning ambiguous requirements into structured blueprints.",
    surface: "white",
  },
  {
    id: "ai-agents",
    tag: "02 · AI & AGENTS",
    caption: "Stateful workflows, MCP tooling & grounded reasoning.",
    surface: "dark",
  },
  {
    id: "mobile-craft",
    tag: "03 · MOBILE CRAFT",
    caption: "Offline-first Flutter architecture built for scale.",
    surface: "ice",
  },
  {
    id: "systems-impact",
    tag: "04 · SYSTEMS & IMPACT",
    caption: "Verified against real traffic & adversarial edge cases.",
    surface: "stone",
  },
];

const SWIPE_DISTANCE_PX = 70;
const SWIPE_VELOCITY_PX = 360;
const AUTO_CYCLE_MS = 4600;
const ARC_HANDOFF_MS = 145;

const SURFACE_STYLES: Record<
  CardSurface,
  {
    card: string;
    tag: string;
    caption: string;
    activeDot: string;
    inactiveDot: string;
    focusRing: string;
    strokePrimary: string;
    strokeSecondary: string;
    accentFill: string;
  }
> = {
  white: {
    card: "bg-[#FFFFFF] text-slate-900 border-slate-200/90 shadow-[0_22px_48px_-14px_rgba(15,23,42,0.16),0_4px_14px_-2px_rgba(15,23,42,0.06)]",
    tag: "text-slate-600",
    caption: "text-slate-600",
    activeDot: "bg-slate-900",
    inactiveDot: "bg-slate-300",
    focusRing: "focus-visible:outline-slate-900",
    strokePrimary: "#1E293B",
    strokeSecondary: "#64748B",
    accentFill: "#0F172A",
  },
  dark: {
    card: "bg-[#1E293B] text-slate-50 border-slate-700/80 shadow-[0_22px_48px_-14px_rgba(15,23,42,0.34),0_6px_16px_-4px_rgba(15,23,42,0.18)]",
    tag: "text-slate-300",
    caption: "text-slate-300",
    activeDot: "bg-white",
    inactiveDot: "bg-slate-600",
    focusRing: "focus-visible:outline-white",
    strokePrimary: "#F8FAFC",
    strokeSecondary: "#94A3B8",
    accentFill: "#E2E8F0",
  },
  ice: {
    card: "bg-[#E2E8F0] text-slate-900 border-slate-300/90 shadow-[0_20px_44px_-14px_rgba(15,23,42,0.14)]",
    tag: "text-slate-700",
    caption: "text-slate-700",
    activeDot: "bg-slate-900",
    inactiveDot: "bg-slate-400/70",
    focusRing: "focus-visible:outline-slate-900",
    strokePrimary: "#1E293B",
    strokeSecondary: "#475569",
    accentFill: "#0F172A",
  },
  stone: {
    card: "bg-[#F3F3F1] text-slate-900 border-slate-300/80 shadow-[0_20px_44px_-14px_rgba(15,23,42,0.13)]",
    tag: "text-slate-600",
    caption: "text-slate-700",
    activeDot: "bg-slate-900",
    inactiveDot: "bg-slate-300",
    focusRing: "focus-visible:outline-slate-900",
    strokePrimary: "#0F172A",
    strokeSecondary: "#64748B",
    accentFill: "#0F172A",
  },
};

interface SlotPose {
  x: number;
  y: number;
  rotate: number;
  scale: number;
  opacity: number;
  zIndex: number;
}

function getSlotPose(
  slot: number,
  isCompact: boolean,
  isFannedHover: boolean
): SlotPose {
  const hoverOffset = isFannedHover ? 1 : 0;

  if (isCompact) {
    switch (slot) {
      case 0:
        return { x: 14, y: -2, rotate: 4, scale: 1, opacity: 1, zIndex: 40 };
      case 1:
        return { x: -4, y: 4, rotate: -6, scale: 0.98, opacity: 1, zIndex: 30 };
      case 2:
        return { x: -18, y: 12, rotate: -13, scale: 0.96, opacity: 1, zIndex: 20 };
      default:
        return { x: -24, y: 18, rotate: -17, scale: 0.93, opacity: 0, zIndex: 10 };
    }
  }

  switch (slot) {
    case 0:
      return {
        x: 26 + hoverOffset * 8,
        y: -4 - hoverOffset * 4,
        rotate: 4.5 + hoverOffset * 1.5,
        scale: 1,
        opacity: 1,
        zIndex: 40,
      };
    case 1:
      return {
        x: -12 - hoverOffset * 8,
        y: 4,
        rotate: -7.5 - hoverOffset * 2,
        scale: 0.982,
        opacity: 1,
        zIndex: 30,
      };
    case 2:
      return {
        x: -48 - hoverOffset * 12,
        y: 15 + hoverOffset * 3,
        rotate: -18 - hoverOffset * 2.5,
        scale: 0.96,
        opacity: 1,
        zIndex: 20,
      };
    default:
      return {
        x: -64,
        y: 24,
        rotate: -23,
        scale: 0.935,
        opacity: 0,
        zIndex: 10,
      };
  }
}

interface CardArtworkProps {
  cardId: string;
  isActive: boolean;
  shouldAnimate: boolean;
  primary: string;
  secondary: string;
  accent: string;
}

function CardArtwork({
  cardId,
  isActive,
  shouldAnimate,
  primary,
  secondary,
  accent,
}: CardArtworkProps) {
  if (cardId === "builder") {
    return (
      <svg
        viewBox="0 0 180 132"
        className="w-[150px] sm:w-[172px] h-auto select-none"
        fill="none"
        aria-hidden="true"
      >
        {/* Subtle registration corner ticks */}
        <path
          d="M28 18H36M32 14V22M148 110H156M152 106V114"
          stroke={secondary}
          strokeWidth="1.25"
          strokeLinecap="round"
          opacity="0.45"
        />

        {/* Rolled left cylinder of blueprint */}
        <path
          d="M52 24H43C37.477 24 33 28.477 33 34V100C33 105.523 37.477 110 43 110H52"
          stroke={primary}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M43 24C48.523 24 53 28.477 53 34V100C53 105.523 48.523 110 43 110"
          stroke={primary}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="43" cy="34" r="2.2" fill={secondary} opacity="0.55" />

        {/* Unfolded blueprint drafting sheet */}
        <path
          d="M48 24H136C139.314 24 142 26.686 142 30V104C142 107.314 139.314 110 136 110H48"
          stroke={primary}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Inner floorplan architectural geometry */}
        <rect
          x="61"
          y="36"
          width="70"
          height="62"
          stroke={primary}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Partition walls & doorway openings */}
        <path
          d="M61 63H84M96 63H108M104 36V56M104 69V98M84 63V81"
          stroke={primary}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Structural dimension tick lines */}
        <path
          d="M71 45H93M114 48H123M114 55H123M71 89H96"
          stroke={secondary}
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeDasharray="3 3"
        />

        {/* Drafting beam sweep */}
        {isActive && shouldAnimate && (
          <motion.line
            x1="63"
            x2="129"
            y1="40"
            y2="40"
            stroke={accent}
            strokeWidth="1.25"
            strokeOpacity="0.45"
            animate={{ y: [0, 54, 0] }}
            transition={{
              duration: 5.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )}
      </svg>
    );
  }

  if (cardId === "ai-agents") {
    return (
      <svg
        viewBox="0 0 180 132"
        className="w-[150px] sm:w-[172px] h-auto select-none"
        fill="none"
        aria-hidden="true"
      >
        {/* Subtle orthogonal routing edges */}
        <path
          d="M90 52V28M90 80V104M72 66H41M108 66H139"
          stroke={secondary}
          strokeWidth="1.5"
          strokeDasharray="4 4"
          strokeLinecap="round"
        />
        <path
          d="M103 55L131 32M77 77L49 100"
          stroke={secondary}
          strokeWidth="1.25"
          strokeOpacity="0.65"
          strokeLinecap="round"
        />

        {/* Central reasoning orchestrator node */}
        <motion.rect
          x="72"
          y="50"
          width="36"
          height="32"
          rx="8"
          stroke={primary}
          strokeWidth="1.9"
          animate={
            isActive && shouldAnimate
              ? { scale: [1, 1.045, 1] }
              : undefined
          }
          transition={{
            duration: 3.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ transformOrigin: "90px 66px" }}
        />
        <circle cx="90" cy="66" r="5" fill={accent} />

        {/* Satellite tool / memory / eval nodes */}
        <circle cx="90" cy="21" r="7" stroke={primary} strokeWidth="1.6" />
        <circle cx="90" cy="111" r="7" stroke={primary} strokeWidth="1.6" />
        <rect x="27" y="59" width="14" height="14" rx="3.5" stroke={primary} strokeWidth="1.6" />
        <rect x="139" y="59" width="14" height="14" rx="3.5" stroke={primary} strokeWidth="1.6" />
        <circle cx="135" cy="29" r="5" stroke={secondary} strokeWidth="1.5" />
        <circle cx="45" cy="103" r="5" stroke={secondary} strokeWidth="1.5" />

        {/* Traveling signal pulse */}
        {isActive && shouldAnimate && (
          <motion.circle
            r="3"
            fill={primary}
            cx="41"
            cy="66"
            animate={{
              cx: [41, 90, 90, 139, 90, 41],
              cy: [66, 66, 28, 66, 104, 66],
            }}
            transition={{
              duration: 4.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )}
      </svg>
    );
  }

  if (cardId === "mobile-craft") {
    return (
      <svg
        viewBox="0 0 180 132"
        className="w-[150px] sm:w-[172px] h-auto select-none"
        fill="none"
        aria-hidden="true"
      >
        {/* Back depth UI frame */}
        <rect
          x="52"
          y="22"
          width="58"
          height="92"
          rx="11"
          stroke={secondary}
          strokeWidth="1.35"
          strokeDasharray="3 3"
          opacity="0.7"
        />

        {/* Primary mobile device frame */}
        <rect
          x="65"
          y="16"
          width="60"
          height="98"
          rx="12"
          stroke={primary}
          strokeWidth="1.85"
        />
        {/* Dynamic status pill */}
        <line
          x1="87"
          y1="23"
          x2="103"
          y2="23"
          stroke={primary}
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Modular nested widget blocks */}
        <motion.g
          animate={
            isActive && shouldAnimate ? { y: [0, -2.5, 0] } : undefined
          }
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect
            x="73"
            y="34"
            width="44"
            height="24"
            rx="5"
            stroke={primary}
            strokeWidth="1.5"
          />
          <line
            x1="80"
            y1="43"
            x2="102"
            y2="43"
            stroke={secondary}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <line
            x1="80"
            y1="50"
            x2="94"
            y2="50"
            stroke={secondary}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Bottom split state cards */}
        <rect
          x="73"
          y="65"
          width="20"
          height="26"
          rx="4"
          stroke={primary}
          strokeWidth="1.4"
        />
        <rect
          x="97"
          y="65"
          width="20"
          height="26"
          rx="4"
          stroke={primary}
          strokeWidth="1.4"
        />
        <circle cx="83" cy="78" r="3" fill={accent} />

        {/* Home indicator */}
        <line
          x1="84"
          y1="104"
          x2="106"
          y2="104"
          stroke={primary}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 180 132"
      className="w-[150px] sm:w-[172px] h-auto select-none"
      fill="none"
      aria-hidden="true"
    >
      {/* Guardrail / Verification perimeter frame */}
      <rect
        x="36"
        y="22"
        width="108"
        height="86"
        rx="10"
        stroke={primary}
        strokeWidth="1.8"
      />
      <line
        x1="36"
        y1="40"
        x2="144"
        y2="40"
        stroke={secondary}
        strokeWidth="1.35"
        opacity="0.65"
      />
      {/* Window header indicator dots */}
      <circle cx="48" cy="31" r="2" fill={primary} />
      <circle cx="56" cy="31" r="2" fill={secondary} opacity="0.65" />
      <circle cx="64" cy="31" r="2" fill={secondary} opacity="0.4" />

      {/* Evaluation benchmark waveform */}
      <motion.path
        d="M46 83L64 79L77 62L93 74L112 52L134 57"
        stroke={primary}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={false}
        animate={
          isActive && shouldAnimate
            ? { pathLength: [0.85, 1, 0.85] }
            : undefined
        }
        transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Threshold baseline */}
      <line
        x1="46"
        y1="91"
        x2="134"
        y2="91"
        stroke={secondary}
        strokeWidth="1.25"
        strokeDasharray="3 3"
      />
      {/* Verified benchmark nodes */}
      <circle cx="77" cy="62" r="3" fill={accent} />
      <circle cx="112" cy="52" r="3" fill={accent} />
      <circle cx="134" cy="57" r="3" fill={primary} />
    </svg>
  );
}

interface StoryDeckCardProps {
  card: StoryCard;
  cardIndex: number;
  slot: number;
  isCompact: boolean;
  isFannedHover: boolean;
  isArcingOut: boolean;
  arcDir: 1 | -1;
  isActiveView: boolean;
  shouldReduceMotion: boolean;
  onSwipeCommit: (cardIndex: number, dir: 1 | -1) => void;
  onCardClick: (cardIndex: number, slot: number) => void;
  onSelectDot: (targetIndex: number) => void;
  onDragStateChange: (dragging: boolean) => void;
}

function StoryDeckCard({
  card,
  cardIndex,
  slot,
  isCompact,
  isFannedHover,
  isArcingOut,
  arcDir,
  isActiveView,
  shouldReduceMotion,
  onSwipeCommit,
  onCardClick,
  onSelectDot,
  onDragStateChange,
}: StoryDeckCardProps) {
  const isFront = slot === 0;
  const styles = SURFACE_STYLES[card.surface];
  const slotPose = getSlotPose(slot, isCompact, isFannedHover);

  const dragX = useMotionValue(0);
  const dragRotate = useTransform(dragX, [-200, 0, 200], [-11, 0, 11]);
  const dragScale = useTransform(dragX, [-200, 0, 200], [0.97, 1, 0.97]);
  const didDragRef = useRef(false);

  // Reset card-local drag offset once no longer arcing or holding front slot cleanly
  useEffect(() => {
    if (!isFront && !isArcingOut) {
      animate(dragX, 0, { duration: 0.16, ease: [0.23, 1, 0.32, 1] });
    }
  }, [dragX, isArcingOut, isFront]);

  const frontPose = getSlotPose(0, isCompact, isFannedHover);
  const outerTarget = isArcingOut
    ? {
        x: frontPose.x + arcDir * (isCompact ? 132 : 190),
        y: frontPose.y + 8,
        rotate: frontPose.rotate + arcDir * 11,
        scale: 0.96,
        opacity: 0.94,
        zIndex: 45,
      }
    : slotPose;

  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center pointer-events-none"
      initial={false}
      animate={{
        x: shouldReduceMotion ? 0 : outerTarget.x,
        y: shouldReduceMotion ? 0 : outerTarget.y,
        rotate: shouldReduceMotion ? 0 : outerTarget.rotate,
        scale: shouldReduceMotion ? (isFront ? 1 : 0.96) : outerTarget.scale,
        opacity: outerTarget.opacity,
        zIndex: outerTarget.zIndex,
      }}
      transition={
        shouldReduceMotion
          ? { duration: 0.2, ease: [0.23, 1, 0.32, 1] }
          : isArcingOut
            ? { type: "spring", stiffness: 300, damping: 26, mass: 0.82 }
            : { type: "spring", stiffness: 270, damping: 25, mass: 0.9 }
      }
      style={{ zIndex: outerTarget.zIndex }}
      aria-hidden={!isFront}
    >
      <motion.div
        drag={isFront && !shouldReduceMotion ? "x" : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.48}
        dragMomentum={false}
        style={{
          x: dragX,
          rotate: shouldReduceMotion ? 0 : dragRotate,
          scale: shouldReduceMotion ? 1 : dragScale,
          touchAction: "pan-y",
        }}
        onDragStart={() => {
          didDragRef.current = true;
          onDragStateChange(true);
        }}
        onDragEnd={(_, info) => {
          onDragStateChange(false);
          const movedFarEnough = Math.abs(info.offset.x) > SWIPE_DISTANCE_PX;
          const flickedFastEnough = Math.abs(info.velocity.x) > SWIPE_VELOCITY_PX;

          if (movedFarEnough || flickedFastEnough) {
            const dir: 1 | -1 =
              info.offset.x !== 0
                ? info.offset.x >= 0
                  ? 1
                  : -1
                : info.velocity.x >= 0
                  ? 1
                  : -1;
            animate(dragX, 0, {
              duration: 0.16,
              ease: [0.23, 1, 0.32, 1],
            });
            onSwipeCommit(cardIndex, dir);
          } else {
            animate(dragX, 0, {
              type: "spring",
              duration: 0.4,
              bounce: 0.22,
              velocity: info.velocity.x,
            });
          }

          window.setTimeout(() => {
            didDragRef.current = false;
          }, 80);
        }}
        onClick={() => {
          if (didDragRef.current) return;
          onCardClick(cardIndex, slot);
        }}
        className={`pointer-events-auto relative w-[224px] h-[298px] sm:w-[270px] sm:h-[360px] lg:w-[286px] lg:h-[380px] rounded-[24px] border p-5 sm:p-6 flex flex-col justify-between select-none transition-[border-color] duration-150 ${
          styles.card
        } ${isFront ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"}`}
      >
        {/* Top Monospace Index Label */}
        <div className="flex items-center justify-between gap-2">
          <span
            className={`text-[11px] sm:text-xs font-mono font-medium tracking-[0.12em] uppercase ${styles.tag}`}
          >
            {card.tag}
          </span>
        </div>

        {/* Center Bespoke Animated Artwork + Single-Line Caption */}
        <div className="flex-1 flex flex-col items-center justify-center gap-3.5 my-1">
          <CardArtwork
            cardId={card.id}
            isActive={isFront}
            shouldAnimate={isActiveView && !shouldReduceMotion}
            primary={styles.strokePrimary}
            secondary={styles.strokeSecondary}
            accent={styles.accentFill}
          />
          <p
            className={`text-center text-xs sm:text-[13px] font-sans leading-snug max-w-[200px] sm:max-w-[224px] ${styles.caption}`}
          >
            {card.caption}
          </p>
        </div>

        {/* Bottom 4 Pagination Dots */}
        <div
          className="flex items-center justify-center gap-1"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}
        >
          {STORY_CARDS.map((dotCard, idx) => {
            const isSelected = idx === cardIndex && isFront;
            return (
              <button
                key={dotCard.id}
                type="button"
                tabIndex={isFront ? 0 : -1}
                aria-label={`Show story card ${dotCard.tag}`}
                aria-current={isSelected ? "step" : undefined}
                onClick={() => onSelectDot(idx)}
                className={`relative p-2 -mx-0.5 rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${styles.focusRing}`}
              >
                <span
                  className={`block w-2 h-2 rounded-full transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                    isSelected
                      ? `${styles.activeDot} scale-110`
                      : `${styles.inactiveDot}`
                  }`}
                />
              </button>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}

interface DeckState {
  order: number[];
  arc: { index: number; dir: 1 | -1 } | null;
}

export default function StoryDeckSection() {
  const [deck, setDeck] = useState<DeckState>({
    order: [0, 1, 2, 3],
    arc: null,
  });
  const [isCompact, setIsCompact] = useState(false);
  const [canHoverPointer, setCanHoverPointer] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);
  const [isDraggingCard, setIsDraggingCard] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);

  const stageRef = useRef<HTMLDivElement>(null);
  const arcTimerRef = useRef<number | null>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const isInView = useInView(stageRef, { amount: 0.25 });

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 639px)");
    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

    const syncQueries = () => {
      setIsCompact(mobileQuery.matches);
      setCanHoverPointer(hoverQuery.matches);
    };

    syncQueries();
    mobileQuery.addEventListener("change", syncQueries);
    hoverQuery.addEventListener("change", syncQueries);

    return () => {
      mobileQuery.removeEventListener("change", syncQueries);
      hoverQuery.removeEventListener("change", syncQueries);
    };
  }, []);

  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(document.visibilityState === "visible");
    };
    handleVisibility();
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  useEffect(() => {
    return () => {
      if (arcTimerRef.current !== null) {
        window.clearTimeout(arcTimerRef.current);
      }
    };
  }, []);

  const clearArcTimer = useCallback(() => {
    if (arcTimerRef.current !== null) {
      window.clearTimeout(arcTimerRef.current);
      arcTimerRef.current = null;
    }
  }, []);

  const scheduleArcClear = useCallback(() => {
    clearArcTimer();
    if (shouldReduceMotion) return;
    arcTimerRef.current = window.setTimeout(() => {
      setDeck((prev) => (prev.arc ? { ...prev, arc: null } : prev));
      arcTimerRef.current = null;
    }, ARC_HANDOFF_MS);
  }, [clearArcTimer, shouldReduceMotion]);

  const cycleNext = useCallback(
    (dir: 1 | -1 = 1) => {
      setDeck((prev) => ({
        order: [...prev.order.slice(1), prev.order[0]],
        arc: shouldReduceMotion ? null : { index: prev.order[0], dir },
      }));
      scheduleArcClear();
    },
    [scheduleArcClear, shouldReduceMotion]
  );

  const cyclePrev = useCallback(() => {
    clearArcTimer();
    setDeck((prev) => ({
      order: [prev.order[prev.order.length - 1], ...prev.order.slice(0, prev.order.length - 1)],
      arc: null,
    }));
  }, [clearArcTimer]);

  const bringCardToFront = useCallback(
    (targetCardIndex: number) => {
      clearArcTimer();
      setDeck((prev) => {
        const pos = prev.order.indexOf(targetCardIndex);
        if (pos <= 0) return prev.arc ? { ...prev, arc: null } : prev;
        return {
          order: [...prev.order.slice(pos), ...prev.order.slice(0, pos)],
          arc: null,
        };
      });
    },
    [clearArcTimer]
  );

  const handleSwipeCommit = useCallback(
    (cardIndex: number, dir: 1 | -1) => {
      setDeck((prev) => {
        if (prev.order[0] !== cardIndex) return prev;
        return {
          order: [...prev.order.slice(1), prev.order[0]],
          arc: shouldReduceMotion ? null : { index: cardIndex, dir },
        };
      });
      scheduleArcClear();
    },
    [scheduleArcClear, shouldReduceMotion]
  );

  const handleCardClick = useCallback(
    (cardIndex: number, slot: number) => {
      if (slot === 0) {
        cycleNext(1);
      } else {
        bringCardToFront(cardIndex);
      }
    },
    [bringCardToFront, cycleNext]
  );

  // Gentle auto-cycle paused when offscreen, hidden, hovered, dragged, or focused
  useEffect(() => {
    if (
      !isInView ||
      !isTabVisible ||
      isHovered ||
      isFocusWithin ||
      isDraggingCard ||
      shouldReduceMotion ||
      deck.arc !== null
    ) {
      return;
    }

    const interval = window.setInterval(() => {
      cycleNext(1);
    }, AUTO_CYCLE_MS);

    return () => window.clearInterval(interval);
  }, [
    cycleNext,
    deck.arc,
    isDraggingCard,
    isFocusWithin,
    isHovered,
    isInView,
    isTabVisible,
    shouldReduceMotion,
  ]);

  const isFannedHover = canHoverPointer && isHovered && !isDraggingCard;

  return (
    <div
      className="flex flex-col justify-center h-full"
      onFocus={() => setIsFocusWithin(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocusWithin(false);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          cycleNext(1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          cyclePrev();
        }
      }}
    >
      {/* Fanned Card Deck Stage */}
      <div
        ref={stageRef}
        role="region"
        aria-roledescription="interactive story deck"
        aria-label="Engineering story cards"
        className="relative w-full h-[332px] sm:h-[400px] lg:h-[420px] flex items-center justify-center"
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") {
            setIsHovered(true);
          }
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") {
            setIsHovered(false);
          }
        }}
      >
        {STORY_CARDS.map((card, cardIndex) => {
          const slot = deck.order.indexOf(cardIndex);
          const isArcingOut = deck.arc?.index === cardIndex;
          return (
            <StoryDeckCard
              key={card.id}
              card={card}
              cardIndex={cardIndex}
              slot={slot}
              isCompact={isCompact}
              isFannedHover={isFannedHover}
              isArcingOut={isArcingOut}
              arcDir={deck.arc?.dir ?? 1}
              isActiveView={isInView && isTabVisible}
              shouldReduceMotion={shouldReduceMotion}
              onSwipeCommit={handleSwipeCommit}
              onCardClick={handleCardClick}
              onSelectDot={bringCardToFront}
              onDragStateChange={setIsDraggingCard}
            />
          );
        })}
      </div>

      {/* Centered Card Swap Controls */}
      <div className="flex items-center justify-center gap-2.5 pt-2 sm:pt-3">
        <button
          type="button"
          onClick={cyclePrev}
          aria-label="Previous story card"
          className="w-9 h-9 rounded-full border border-slate-200 bg-white text-slate-600 [@media(hover:hover)_and_(pointer:fine)]:hover:text-slate-900 [@media(hover:hover)_and_(pointer:fine)]:hover:border-slate-300 active:scale-[0.95] flex items-center justify-center transition-[color,border-color,transform] duration-[140ms] ease-[cubic-bezier(0.23,1,0.32,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => cycleNext(1)}
          aria-label="Next story card"
          className="w-9 h-9 rounded-full border border-slate-200 bg-white text-slate-600 [@media(hover:hover)_and_(pointer:fine)]:hover:text-slate-900 [@media(hover:hover)_and_(pointer:fine)]:hover:border-slate-300 active:scale-[0.95] flex items-center justify-center transition-[color,border-color,transform] duration-[140ms] ease-[cubic-bezier(0.23,1,0.32,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
        >
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
