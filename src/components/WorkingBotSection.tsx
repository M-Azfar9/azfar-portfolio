"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView, useReducedMotion } from "motion/react";

interface WorkflowStage {
  id: string;
  terminalLines: string[];
  thoughtText: string;
}

const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    id: "01",
    terminalLines: [
      "💻 $ npx tsx agents/orchestrator.ts",
      "[AGENT] tool_call: patch_ast()",
      "[MEMORY] cosine_sim=0.94",
      "[SUCCESS] PR #412 STAGED",
    ],
    thoughtText:
      "Building autonomous AI agents to parse codebase and fix open issues. Running self-correcting validation loop. 🤖",
  },
  {
    id: "02",
    terminalLines: [
      "💻 $ node --inspect scripts/profile-heap.js",
      "[TRACE] unclosed event emitter in worker.ts",
      "[PATCH] emitter.once('retry', handle)",
      "[MEM] rss_delta: -64.2 MB | leak resolved",
    ],
    thoughtText:
      "Fixing queue event memory leak. Patch verified with unit tests. Pushing to CI/CD pipeline for canary rollout. 🚀",
  },
  {
    id: "03",
    terminalLines: [
      "💻 $ git push origin fix/leak && gh run watch",
      "[TEST] 142/142 tests passed (100%)",
      "[BUILD] docker buildx ... [SUCCESS]",
      "[DEPLOY] Rollout: k8s canary -> 100%",
    ],
    thoughtText:
      "Triggering CI/CD build matrix. Running 142 integration tests across staging environments before main release. ⚙️",
  },
  {
    id: "04",
    terminalLines: [
      "💻 $ ./scripts/embed-repo.sh --vector-db=pinecone",
      "[PARSER] 418 source files -> 1,920 AST nodes",
      "[EMBED] generated 1,536-dim vectors",
      "[STATUS] semantic code search index synced",
    ],
    thoughtText:
      "Indexing repository embeddings for autonomous agent RAG retrieval. Semantic code search is now live. 🧠",
  },
  {
    id: "05",
    terminalLines: [
      "💻 $ kubectl rollout status deployment/core-api",
      "[K8S] replica 1/3 updated ... ok",
      "[K8S] replica 2/3 updated ... ok",
      "[K8S] traffic split: canary 25% -> 100% SUCCESS",
    ],
    thoughtText:
      "Gradual canary deployment to production Kubernetes cluster. Monitoring health metrics and error rates. ☁️",
  },
  {
    id: "06",
    terminalLines: [
      "💻 $ gh pr merge 412 --auto --squash",
      "[REVIEW] agent-critic approved: logic verified",
      "[MERGE] squashed 3 commits into main",
      "[CLEANUP] branch fix/leak deleted",
    ],
    thoughtText:
      "AI agent code review complete and verified. Merging autonomous pull request into production branch. 🎉",
  },
];

type TypingPhase = "thought" | "pause-before-terminal" | "terminal" | "pause-before-next";

const CHAR_INTERVAL_MS = 18;
const PAUSE_BEFORE_TERMINAL_MS = 450;
const PAUSE_BEFORE_NEXT_STAGE_MS = 2600;
const REDUCED_MOTION_STAGE_MS = 7000;

const DITHER_SPARKS = [
  { left: "63%", top: "30%", size: 4, delay: "0s", duration: "2.3s" },
  { left: "65%", top: "26%", size: 3, delay: "0.7s", duration: "2.7s" },
  { left: "61.5%", top: "28%", size: 3, delay: "1.4s", duration: "2.2s" },
];

/** Renders Unicode emoji glyphs strictly in stark monochrome black & white. */
function MonochromeText({ text }: { text: string }) {
  const parts = text.split(/([\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]+)/gu);
  return (
    <>
      {parts.map((part, i) =>
        /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(part) ? (
          <span
            key={i}
            style={{ filter: "grayscale(100%) contrast(220%)" }}
            className="inline-block"
          >
            {part}
          </span>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

export default function WorkingBotSection() {
  const [stageIndex, setStageIndex] = useState(0);
  const [phase, setPhase] = useState<TypingPhase>("thought");
  const [thoughtCount, setThoughtCount] = useState(0);
  const [terminalCount, setTerminalCount] = useState(0);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const isInView = useInView(rootRef, { amount: 0.1 });

  useEffect(() => {
    const onVisibility = () => setIsTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const isOffscreenPaused = !isInView || !isTabVisible;
  const currentStage = WORKFLOW_STAGES[stageIndex];
  const fullTerminalStr = currentStage.terminalLines.join("\n");
  const fullThoughtStr = currentStage.thoughtText;

  // Reduced-motion fallback: cycle stages (full text derived during render)
  useEffect(() => {
    if (!shouldReduceMotion || isOffscreenPaused) return;

    const timer = window.setInterval(() => {
      setStageIndex((prev) => (prev + 1) % WORKFLOW_STAGES.length);
    }, REDUCED_MOTION_STAGE_MS);

    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, isOffscreenPaused]);

  // Sequential 1-at-a-time state machine: Mind card -> Terminal card -> Next stage
  useEffect(() => {
    if (shouldReduceMotion || isOffscreenPaused) return;

    if (phase === "thought") {
      const timer = window.setInterval(() => {
        setThoughtCount((prev) => {
          const next = Math.min(prev + 2, fullThoughtStr.length);
          if (next >= fullThoughtStr.length) {
            window.clearInterval(timer);
            setPhase("pause-before-terminal");
          }
          return next;
        });
      }, CHAR_INTERVAL_MS);
      return () => window.clearInterval(timer);
    }

    if (phase === "pause-before-terminal") {
      const timer = window.setTimeout(() => {
        setPhase("terminal");
      }, PAUSE_BEFORE_TERMINAL_MS);
      return () => window.clearTimeout(timer);
    }

    if (phase === "terminal") {
      const timer = window.setInterval(() => {
        setTerminalCount((prev) => {
          const next = Math.min(prev + 2, fullTerminalStr.length);
          if (next >= fullTerminalStr.length) {
            window.clearInterval(timer);
            setPhase("pause-before-next");
          }
          return next;
        });
      }, CHAR_INTERVAL_MS);
      return () => window.clearInterval(timer);
    }

    if (phase === "pause-before-next") {
      const timer = window.setTimeout(() => {
        setStageIndex((prev) => (prev + 1) % WORKFLOW_STAGES.length);
        setThoughtCount(0);
        setTerminalCount(0);
        setPhase("thought");
      }, PAUSE_BEFORE_NEXT_STAGE_MS);
      return () => window.clearTimeout(timer);
    }
  }, [phase, shouldReduceMotion, isOffscreenPaused, fullThoughtStr.length, fullTerminalStr.length]);

  const streamedThought = shouldReduceMotion
    ? fullThoughtStr
    : fullThoughtStr.slice(0, thoughtCount);
  const streamedTerminal = shouldReduceMotion
    ? fullTerminalStr
    : fullTerminalStr.slice(0, terminalCount);
  const isTypingThought = !shouldReduceMotion && !isOffscreenPaused && phase === "thought";
  const isTypingTerminal = !shouldReduceMotion && !isOffscreenPaused && phase === "terminal";
  const showThought = shouldReduceMotion || thoughtCount > 0;
  const showTerminal = shouldReduceMotion || terminalCount > 0;

  return (
    <div
      ref={rootRef}
      className={`w-full bg-transparent relative ${isOffscreenPaused ? "wb-offscreen" : ""}`}
    >
      <style>{`
        @keyframes screenScanPulse {
          0%, 100% { opacity: 0.08; transform: translateY(-100%); }
          50% { opacity: 0.25; }
          100% { opacity: 0.08; transform: translateY(120%); }
        }
        @keyframes screenFlickerGlow {
          0%, 100% { opacity: 0.05; }
          50% { opacity: 0.22; }
        }
        @keyframes sparkFloatUp {
          0% { transform: translateY(0px); opacity: 0; }
          25% { opacity: 1; }
          75% { opacity: 1; }
          100% { transform: translateY(-28px); opacity: 0; }
        }
        @keyframes cursorBlink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        .wb-screen-flicker {
          animation: screenFlickerGlow 2.4s ease-in-out infinite;
        }
        .wb-screen-scan {
          animation: screenScanPulse 2.6s linear infinite;
        }
        .wb-spark-dot {
          animation: sparkFloatUp var(--dur, 2.4s) steps(6, end) infinite;
          animation-delay: var(--delay, 0s);
        }
        .wb-cursor {
          animation: cursorBlink 0.9s steps(1, end) infinite;
        }
        .wb-offscreen .wb-screen-flicker,
        .wb-offscreen .wb-screen-scan,
        .wb-offscreen .wb-spark-dot,
        .wb-offscreen .wb-cursor {
          animation-play-state: paused !important;
        }
        @media (prefers-reduced-motion: reduce) {
          .wb-screen-flicker, .wb-screen-scan, .wb-spark-dot, .wb-cursor {
            animation: none !important;
          }
        }
      `}</style>

      {/* Transparent Stage so bot blends onto parent section background */}
      <div className="relative w-full mx-auto bg-transparent">
        {/* Mobile Bubbles Stack (< 768px) — Mind card aligned right, Terminal card aligned left, directly above bot */}
        <div className="flex flex-col gap-2.5 mb-2 md:hidden min-h-[72px] justify-end">
          <AnimatePresence>
            {showThought && (
              <motion.div
                key={`m-thought-${stageIndex}`}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="relative self-end max-w-[88%] rounded-[12px] border-[1.5px] border-[#000000] bg-[#FFFFFF] px-3 py-2 text-[#000000]"
              >
                <p className="font-sans text-[12px] leading-[1.4] font-normal text-[#000000]">
                  <MonochromeText text={streamedThought} />
                  {isTypingThought && (
                    <span className="wb-cursor inline-block w-[2px] h-[12px] bg-[#000000] align-middle ml-0.5" />
                  )}
                </p>
              </motion.div>
            )}

            {showTerminal && (
              <motion.div
                key={`m-term-${stageIndex}`}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="relative self-start max-w-[92%] rounded-[12px] border-[1.5px] border-[#000000] bg-[#FFFFFF] px-3 py-2 text-[#000000]"
              >
                <pre className="font-mono text-[10.5px] leading-[1.42] whitespace-pre-wrap break-words font-medium text-[#000000]">
                  <MonochromeText text={streamedTerminal} />
                  {isTypingTerminal && (
                    <span className="wb-cursor inline-block w-[5px] h-[11px] bg-[#000000] align-middle ml-0.5" />
                  )}
                </pre>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Aspect-Ratio Matched Scene Stage matching 2272 x 1878 on md+; compact on mobile */}
        <div className="relative w-full md:aspect-[2272/1878] bg-transparent overflow-visible flex md:items-end justify-center">
          {/* Static Bot Asset Layer (compact on mobile, 84% on md+ so desktop bubbles sit in clean whitespace) */}
          <div className="relative w-[68%] max-w-[235px] md:max-w-none md:w-[84%] md:h-[84%]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/minecraft-bot.webp"
              alt="Minecraft software engineer bot coding on a laptop"
              width={1200}
              height={992}
              fetchPriority="high"
              decoding="sync"
              className="w-full h-full object-contain select-none pointer-events-none"
              style={{
                mixBlendMode: "multiply",
                filter: "grayscale(100%) brightness(1.04) contrast(155%)",
              }}
            />

            {/* Subtle Live Terminal Screen Glow & Scrolling Scanline Overlay aligned over Laptop Screen */}
            <div
              aria-hidden="true"
              className="wb-screen-flicker absolute pointer-events-none overflow-hidden"
              style={{
                left: "16.5%",
                top: "47%",
                width: "18%",
                height: "19%",
                transform: "rotate(-11deg) skewX(8deg)",
              }}
            >
              <div className="wb-screen-scan w-full h-3 bg-[#000000]/15" />
            </div>
          </div>

          {/* Tiny Pixel Sparks Rising Toward Thought Bubble */}
          {DITHER_SPARKS.map((spark, idx) => (
            <span
              key={idx}
              aria-hidden="true"
              className="wb-spark-dot hidden md:block absolute bg-[#000000] pointer-events-none"
              style={
                {
                  left: spark.left,
                  top: spark.top,
                  width: `${spark.size}px`,
                  height: `${spark.size}px`,
                  "--delay": spark.delay,
                  "--dur": spark.duration,
                } as React.CSSProperties
              }
            />
          ))}

          {/* Desktop Left Bubble: Floating in clean whitespace directly above Laptop Screen */}
          <AnimatePresence>
            {showTerminal && (
              <motion.div
                key={`d-term-${stageIndex}`}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 4, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                className="hidden md:block absolute z-20 origin-bottom-right"
                style={{
                  left: "0%",
                  bottom: "51%",
                  width: "34%",
                  maxWidth: "235px",
                }}
              >
                <div className="relative w-full rounded-[12px] border-[1.5px] border-[#000000] bg-[#FFFFFF] px-2.5 py-2 text-[#000000]">
                  <pre className="font-mono text-[8px] xl:text-[9px] leading-[1.38] whitespace-pre-wrap break-words font-medium text-[#000000]">
                    <MonochromeText text={streamedTerminal} />
                    {isTypingTerminal && (
                      <span className="wb-cursor inline-block w-[4px] h-[9px] bg-[#000000] align-middle ml-0.5" />
                    )}
                  </pre>

                  {/* Subtle Bottom-Right WhatsApp Tail Pointing Toward Laptop */}
                  <svg
                    width="14"
                    height="11"
                    viewBox="0 0 16 13"
                    aria-hidden="true"
                    className="absolute -bottom-[10px] right-5 pointer-events-none"
                  >
                    <path d="M 1 0 L 14 12 L 11 0 Z" fill="#FFFFFF" />
                    <path
                      d="M 1 0 L 14 12 L 11 0"
                      fill="none"
                      stroke="#000000"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                    <line x1="1.5" y1="0" x2="10.8" y2="0" stroke="#FFFFFF" strokeWidth="2.5" />
                  </svg>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Desktop Right Bubble: Floating in clean whitespace at Upper-Right of Head */}
          <AnimatePresence>
            {showThought && (
              <motion.div
                key={`d-thought-${stageIndex}`}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 4, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                className="hidden md:block absolute z-20 origin-bottom-left"
                style={{
                  right: "0%",
                  bottom: "64%",
                  width: "32%",
                  maxWidth: "220px",
                }}
              >
                <div className="relative w-full rounded-[12px] border-[1.5px] border-[#000000] bg-[#FFFFFF] px-2.5 py-2 text-[#000000]">
                  <p className="font-sans text-[8.5px] xl:text-[9.5px] leading-[1.38] font-normal text-[#000000]">
                    <MonochromeText text={streamedThought} />
                    {isTypingThought && (
                      <span className="wb-cursor inline-block w-[2px] h-[11px] bg-[#000000] align-middle ml-0.5" />
                    )}
                  </p>

                  {/* Subtle Bottom-Left WhatsApp Tail Pointing Toward Bot Head */}
                  <svg
                    width="14"
                    height="11"
                    viewBox="0 0 16 13"
                    aria-hidden="true"
                    className="absolute -bottom-[10px] left-5 pointer-events-none"
                  >
                    <path d="M 5 0 L 2 12 L 15 0 Z" fill="#FFFFFF" />
                    <path
                      d="M 5 0 L 2 12 L 15 0"
                      fill="none"
                      stroke="#000000"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                    <line x1="5.2" y1="0" x2="14.5" y2="0" stroke="#FFFFFF" strokeWidth="2.5" />
                  </svg>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
