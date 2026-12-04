"use client";

import React, { useEffect, useRef, useState } from "react";
import Matter from "matter-js";
import { useReducedMotion } from "motion/react";

type PieceKind =
  | "monolith"
  | "micro"
  | "bug"
  | "pill"
  | "symbol"
  | "hex"
  | "bead"
  | "pendulum";

interface RenderItem {
  id: string;
  kind: PieceKind;
  width: number;
  height: number;
  shape: "rect" | "pill" | "circle" | "hex";
  fill: string;
  border?: string;
  glyphColor: string;
  label?: string;
  icon?: "bug" | "bolt" | "infinity" | "git" | "plus" | "check";
  isSpecial?: boolean;
  isBonus?: boolean;
  fading?: boolean;
  fixed?: boolean;
}

interface SimEntry {
  id: string;
  body: Matter.Body;
  width: number;
  height: number;
  isFree: boolean;
  isSpecial: boolean;
  kind: PieceKind;
}

const WALL_THICKNESS = 240;
const MAX_FREE_BODIES = 56;
const GRAVITY_1G = 1.15;
const MAX_SPEED = 20;

function BugSvg({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m8 2 1.88 1.88" />
      <path d="M14.12 3.88 16 2" />
      <path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1" />
      <path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6" />
      <path d="M12 20v-9" />
      <path d="M6.53 9C4.6 8.8 3 7.1 3 5" />
      <path d="M6 13H2" />
      <path d="M3 21c0-2.1 1.7-3.9 3.8-4" />
      <path d="M20.97 5c0 2.1-1.6 3.8-3.5 4" />
      <path d="M22 13h-4" />
      <path d="M17.2 17c2.1.1 3.8 1.9 3.8 4" />
    </svg>
  );
}

function PieceContent({ item }: { item: RenderItem }) {
  if (item.kind === "monolith") {
    return (
      <span className="font-mono font-semibold text-[10px] sm:text-xs tracking-[0.14em] sm:tracking-[0.16em] uppercase">
        MONOLITH
      </span>
    );
  }
  if (item.kind === "micro") {
    return <span className="font-mono font-semibold text-xs sm:text-sm">μ</span>;
  }
  if (item.kind === "bug") {
    if (item.fixed) {
      return (
        <span className="font-mono font-semibold text-[10px] sm:text-xs tracking-wider">
          FIXED ✓
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 sm:gap-1.5 font-mono font-semibold text-[10px] sm:text-xs tracking-wider">
        <BugSvg className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
        <span>BUG</span>
      </span>
    );
  }
  if (item.kind === "pendulum") {
    return (
      <span className="inline-flex items-center gap-1 sm:gap-1.5 font-mono font-semibold text-[10px] sm:text-[11px] tracking-[0.1em] sm:tracking-[0.12em]">
        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#0F172A] animate-pulse" />
        <span>LIVE</span>
      </span>
    );
  }
  if (item.kind === "pill") {
    return (
      <span className="font-mono font-semibold text-[10px] sm:text-xs tracking-[0.06em] sm:tracking-[0.08em]">
        {item.label}
      </span>
    );
  }
  if (item.kind === "symbol") {
    return <span className="font-mono font-medium text-base sm:text-xl leading-none">{item.label}</span>;
  }
  if (item.kind === "hex") {
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        <svg
          viewBox="0 0 44 44"
          className="absolute inset-0 w-full h-full"
          aria-hidden="true"
        >
          <polygon
            points="22,2 40,12 40,32 22,42 4,32 4,12"
            fill={item.fill}
            stroke={item.border ? "#0F172A" : "none"}
            strokeWidth={item.border ? "1.5" : "0"}
          />
        </svg>
        <span className="relative z-10 flex items-center justify-center">
          {item.icon === "bolt" && (
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
          )}
          {item.icon === "infinity" && (
            <span className="font-mono font-semibold text-base leading-none">∞</span>
          )}
          {item.icon === "git" && (
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="6" y1="3" x2="6" y2="15" />
              <circle cx="18" cy="6" r="3" />
              <circle cx="6" cy="18" r="3" />
              <path d="M18 9a9 9 0 0 1-9 9" />
            </svg>
          )}
        </span>
      </div>
    );
  }
  if (item.kind === "bead") {
    if (item.icon === "plus") {
      return <span className="font-mono font-semibold text-xs leading-none">+</span>;
    }
    if (item.icon === "check") {
      return <span className="font-mono font-semibold text-xs leading-none">✓</span>;
    }
    return null;
  }
  return null;
}

const INITIAL_BLUEPRINT: Omit<RenderItem, "id">[] = [
  // Tier 1: Hero Block
  {
    kind: "monolith",
    width: 174,
    height: 76,
    shape: "rect",
    fill: "#0F172A",
    glyphColor: "#FFFFFF",
    isSpecial: true,
  },
  // Tier 2: Runaway BUG Chip
  {
    kind: "bug",
    width: 96,
    height: 48,
    shape: "pill",
    fill: "#FFFFFF",
    border: "1.5px dashed #0F172A",
    glyphColor: "#0F172A",
    isSpecial: true,
  },
  // Tier 3: Relevant Engineering & AI Stack Pills
  {
    kind: "pill",
    label: "FLUTTER",
    width: 132,
    height: 52,
    shape: "pill",
    fill: "#0F172A",
    glyphColor: "#FFFFFF",
  },
  {
    kind: "pill",
    label: "GEMINI",
    width: 124,
    height: 52,
    shape: "pill",
    fill: "#FFFFFF",
    border: "1.5px solid #0F172A",
    glyphColor: "#0F172A",
  },
  {
    kind: "pill",
    label: "LANGCHAIN",
    width: 146,
    height: 52,
    shape: "pill",
    fill: "#0F172A",
    glyphColor: "#FFFFFF",
  },
  {
    kind: "pill",
    label: "FIREBASE",
    width: 136,
    height: 52,
    shape: "pill",
    fill: "#FFFFFF",
    border: "1.5px solid #0F172A",
    glyphColor: "#0F172A",
  },
  {
    kind: "pill",
    label: "RIVERPOD",
    width: 136,
    height: 52,
    shape: "pill",
    fill: "#0F172A",
    glyphColor: "#FFFFFF",
  },
  {
    kind: "pill",
    label: "MAPS SDK",
    width: 132,
    height: 52,
    shape: "pill",
    fill: "#F8FAFC",
    border: "1.5px solid #0F172A",
    glyphColor: "#0F172A",
  },
  {
    kind: "pill",
    label: "RAG",
    width: 102,
    height: 52,
    shape: "pill",
    fill: "#0F172A",
    glyphColor: "#FFFFFF",
  },
  {
    kind: "pill",
    label: "BLoC",
    width: 108,
    height: 52,
    shape: "pill",
    fill: "#E2E8F0",
    border: "1.5px solid #0F172A",
    glyphColor: "#0F172A",
  },
  {
    kind: "pill",
    label: "BUILD",
    width: 118,
    height: 52,
    shape: "pill",
    fill: "#0F172A",
    glyphColor: "#FFFFFF",
  },
  {
    kind: "pill",
    label: "SHIP",
    width: 112,
    height: 52,
    shape: "pill",
    fill: "#FFFFFF",
    border: "1.5px solid #0F172A",
    glyphColor: "#0F172A",
  },
  {
    kind: "pill",
    label: "SCALE",
    width: 122,
    height: 52,
    shape: "pill",
    fill: "#0F172A",
    glyphColor: "#FFFFFF",
  },
  {
    kind: "pill",
    label: "200 OK",
    width: 134,
    height: 52,
    shape: "pill",
    fill: "#FFFFFF",
    border: "1.5px solid #0F172A",
    glyphColor: "#0F172A",
  },
  {
    kind: "pill",
    label: "LGTM",
    width: 114,
    height: 52,
    shape: "pill",
    fill: "#0F172A",
    glyphColor: "#FFFFFF",
  },
  // Tier 3: 6 Symbol Tiles
  {
    kind: "symbol",
    label: "{}",
    width: 88,
    height: 64,
    shape: "rect",
    fill: "#0F172A",
    glyphColor: "#FFFFFF",
  },
  {
    kind: "symbol",
    label: ">_",
    width: 92,
    height: 64,
    shape: "rect",
    fill: "#FFFFFF",
    border: "1.5px solid #0F172A",
    glyphColor: "#0F172A",
  },
  {
    kind: "symbol",
    label: "λ",
    width: 74,
    height: 64,
    shape: "rect",
    fill: "#FFFFFF",
    border: "1.5px solid #0F172A",
    glyphColor: "#0F172A",
  },
  {
    kind: "symbol",
    label: "⌘",
    width: 80,
    height: 64,
    shape: "rect",
    fill: "#0F172A",
    glyphColor: "#FFFFFF",
  },
  {
    kind: "symbol",
    label: "</>",
    width: 108,
    height: 64,
    shape: "rect",
    fill: "#F8FAFC",
    border: "1.5px solid #0F172A",
    glyphColor: "#0F172A",
  },
  {
    kind: "symbol",
    label: "01",
    width: 82,
    height: 64,
    shape: "rect",
    fill: "#E2E8F0",
    border: "1.5px solid #0F172A",
    glyphColor: "#0F172A",
  },
  // Tier 3: 3 Geometric Hexagons
  {
    kind: "hex",
    icon: "bolt",
    width: 68,
    height: 68,
    shape: "hex",
    fill: "#0F172A",
    glyphColor: "#FFFFFF",
  },
  {
    kind: "hex",
    icon: "infinity",
    width: 68,
    height: 68,
    shape: "hex",
    fill: "#FFFFFF",
    border: "1.5px solid #0F172A",
    glyphColor: "#0F172A",
  },
  {
    kind: "hex",
    icon: "git",
    width: 68,
    height: 68,
    shape: "hex",
    fill: "#F8FAFC",
    border: "1.5px solid #0F172A",
    glyphColor: "#0F172A",
  },
  // Tier 4: 13 Ball-Bearing Micro-Beads
  { kind: "bead", width: 18, height: 18, shape: "circle", fill: "#0F172A", glyphColor: "#FFFFFF" },
  { kind: "bead", width: 18, height: 18, shape: "circle", fill: "#CBD5E1", glyphColor: "#0F172A" },
  {
    kind: "bead",
    width: 18,
    height: 18,
    shape: "circle",
    fill: "#FFFFFF",
    border: "1.5px solid #0F172A",
    glyphColor: "#0F172A",
  },
  { kind: "bead", width: 24, height: 24, shape: "circle", fill: "#0F172A", glyphColor: "#FFFFFF" },
  { kind: "bead", width: 24, height: 24, shape: "circle", fill: "#CBD5E1", glyphColor: "#0F172A" },
  {
    kind: "bead",
    width: 24,
    height: 24,
    shape: "circle",
    fill: "#FFFFFF",
    border: "1.5px solid #0F172A",
    glyphColor: "#0F172A",
  },
  { kind: "bead", width: 24, height: 24, shape: "circle", fill: "#0F172A", glyphColor: "#FFFFFF" },
  { kind: "bead", width: 30, height: 30, shape: "circle", fill: "#CBD5E1", glyphColor: "#0F172A" },
  {
    kind: "bead",
    width: 30,
    height: 30,
    shape: "circle",
    fill: "#FFFFFF",
    border: "1.5px solid #0F172A",
    glyphColor: "#0F172A",
  },
  { kind: "bead", width: 30, height: 30, shape: "circle", fill: "#0F172A", glyphColor: "#FFFFFF" },
  { kind: "bead", width: 30, height: 30, shape: "circle", fill: "#CBD5E1", glyphColor: "#0F172A" },
  {
    kind: "bead",
    icon: "plus",
    width: 36,
    height: 36,
    shape: "circle",
    fill: "#FFFFFF",
    border: "1.5px solid #0F172A",
    glyphColor: "#0F172A",
  },
  {
    kind: "bead",
    icon: "check",
    width: 36,
    height: 36,
    shape: "circle",
    fill: "#0F172A",
    glyphColor: "#FFFFFF",
  },
];

export default function ExperiencePhysicsBox() {
  const containerRef = useRef<HTMLDivElement>(null);
  const domRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const tetherLineRef = useRef<SVGLineElement>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const [items, setItems] = useState<RenderItem[]>([]);
  const [vortexPos, setVortexPos] = useState<{ x: number; y: number } | null>(null);
  const [shatterPos, setShatterPos] = useState<{ x: number; y: number; key: number } | null>(null);

  const simRef = useRef<{
    engine: Matter.Engine | null;
    entries: Map<string, SimEntry>;
    ceilingAdded: boolean;
    topWall: Matter.Body | null;
    timeouts: number[];
    idCounter: number;
    monolithId: string | null;
    bugId: string | null;
    bugFixed: boolean;
    lastBugHop: number;
    pointer: { x: number; y: number; inside: boolean };
    vortex: { active: boolean; x: number; y: number };
    bonusIndex: number;
    pendulumAnchorX: number;
    lastSpawnWidth: number;
    hasTriggered: boolean;
    resetFn: (() => void) | null;
  }>({
    engine: null,
    entries: new Map(),
    ceilingAdded: false,
    topWall: null,
    timeouts: [],
    idCounter: 0,
    monolithId: null,
    bugId: null,
    bugFixed: false,
    lastBugHop: 0,
    pointer: { x: -999, y: -999, inside: false },
    vortex: { active: false, x: 0, y: 0 },
    bonusIndex: 0,
    pendulumAnchorX: 72,
    lastSpawnWidth: 0,
    hasTriggered: false,
    resetFn: null,
  });

  useEffect(() => {
    if (shouldReduceMotion) return;
    const container = containerRef.current;
    if (!container) return;
    const sim = simRef.current;

    const {
      Engine,
      World,
      Bodies,
      Body,
      Constraint,
      Mouse,
      MouseConstraint,
      Events,
      Composite,
    } = Matter;

    const engine = Engine.create({
      positionIterations: 10,
      velocityIterations: 8,
    });
    engine.gravity.y = GRAVITY_1G;
    simRef.current.engine = engine;

    const getSize = () => ({
      width: container.clientWidth || 480,
      height: container.clientHeight || 500,
    });

    const getScale = () => {
      const { width } = getSize();
      const isCompact =
        width < 500 || (typeof window !== "undefined" && window.innerWidth < 640);
      if (isCompact) {
        return Math.min(0.76, Math.max(0.66, width / 500));
      }
      return Math.min(1, Math.max(0.76, width / 520));
    };

    const { width: initW, height: initH } = getSize();

    let bottomWall = Bodies.rectangle(
      initW / 2,
      initH + WALL_THICKNESS / 2,
      initW + WALL_THICKNESS * 2,
      WALL_THICKNESS,
      { isStatic: true, friction: 0.5, restitution: 0.35 }
    );
    let leftWall = Bodies.rectangle(
      -WALL_THICKNESS / 2,
      initH / 2,
      WALL_THICKNESS,
      initH * 3,
      { isStatic: true, friction: 0.4, restitution: 0.35 }
    );
    let rightWall = Bodies.rectangle(
      initW + WALL_THICKNESS / 2,
      initH / 2,
      WALL_THICKNESS,
      initH * 3,
      { isStatic: true, friction: 0.4, restitution: 0.35 }
    );
    World.add(engine.world, [bottomWall, leftWall, rightWall]);

    // MouseConstraint + strip wheel listeners so page scroll is preserved
    const mouse = Mouse.create(container);
    const mouseWithWheel = mouse as unknown as { mousewheel?: EventListener };
    if (mouseWithWheel.mousewheel) {
      mouse.element.removeEventListener("mousewheel", mouseWithWheel.mousewheel);
      mouse.element.removeEventListener("DOMMouseScroll", mouseWithWheel.mousewheel);
      mouse.element.removeEventListener("wheel", mouseWithWheel.mousewheel);
    }

    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false },
      },
    });
    World.add(engine.world, mouseConstraint);

    const createMatterBody = (
      spec: Omit<RenderItem, "id">,
      x: number,
      y: number,
      angle: number
    ) => {
      const common = {
        restitution: spec.kind === "bead" ? 0.65 : 0.35,
        friction: spec.kind === "bead" ? 0.05 : 0.4,
        frictionAir: 0.012,
        density: spec.kind === "monolith" ? 0.005 : 0.002,
        angle,
      };
      if (spec.shape === "circle") {
        return Bodies.circle(x, y, spec.width / 2, common);
      }
      if (spec.shape === "hex") {
        return Bodies.polygon(x, y, 6, spec.width / 2, common);
      }
      const radius = spec.shape === "pill" ? spec.height / 2 : 12;
      return Bodies.rectangle(x, y, spec.width, spec.height, {
        ...common,
        chamfer: { radius },
      });
    };

    const enforceFreeBodyCap = () => {
      const freeList = Array.from(simRef.current.entries.values()).filter(
        (e) => e.isFree
      );
      if (freeList.length <= MAX_FREE_BODIES) return;
      const candidate = freeList.find((e) => !e.isSpecial);
      if (!candidate) return;

      simRef.current.entries.delete(candidate.id);
      setItems((prev) =>
        prev.map((it) => (it.id === candidate.id ? { ...it, fading: true } : it))
      );
      const t = window.setTimeout(() => {
        World.remove(engine.world, candidate.body);
        setItems((prev) => prev.filter((it) => it.id !== candidate.id));
      }, 200);
      simRef.current.timeouts.push(t);
    };

    const spawnItem = (
      rawSpec: Omit<RenderItem, "id">,
      x: number,
      y: number,
      angle: number,
      velocity?: { x: number; y: number }
    ): string => {
      const scale = getScale();
      const spec: Omit<RenderItem, "id"> = {
        ...rawSpec,
        width: Math.round(rawSpec.width * scale),
        height: Math.round(rawSpec.height * scale),
      };
      const id = `piece-${++simRef.current.idCounter}`;
      const body = createMatterBody(spec, x, y, angle);
      if (velocity) {
        Body.setVelocity(body, velocity);
      }
      World.add(engine.world, body);

      if (spec.kind === "monolith") simRef.current.monolithId = id;
      if (spec.kind === "bug") {
        simRef.current.bugId = id;
        simRef.current.bugFixed = false;
      }

      simRef.current.entries.set(id, {
        id,
        body,
        width: spec.width,
        height: spec.height,
        isFree: spec.kind !== "pendulum",
        isSpecial: Boolean(spec.isSpecial),
        kind: spec.kind,
      });

      setItems((prev) => [...prev, { ...spec, id }]);
      enforceFreeBodyCap();
      return id;
    };

    const shatterMonolith = () => {
      const mId = simRef.current.monolithId;
      if (!mId) return;
      const entry = simRef.current.entries.get(mId);
      if (!entry) return;

      const { x, y } = entry.body.position;
      simRef.current.monolithId = null;
      simRef.current.entries.delete(mId);
      World.remove(engine.world, entry.body);
      setItems((prev) => prev.filter((it) => it.id !== mId));
      setShatterPos({ x, y, key: Date.now() });
      const shatterTimer = window.setTimeout(() => setShatterPos(null), 280);
      simRef.current.timeouts.push(shatterTimer);

      // Burst 4 tiny dark μ cubes radially outward
      const dirs = [
        { x: -5, y: -6 },
        { x: 5, y: -6 },
        { x: -6, y: 3 },
        { x: 6, y: 3 },
      ];
      dirs.forEach((vel, idx) => {
        spawnItem(
          {
            kind: "micro",
            width: 34,
            height: 34,
            shape: "rect",
            fill: "#0F172A",
            glyphColor: "#FFFFFF",
            isBonus: true,
          },
          x + (idx % 2 === 0 ? -14 : 14),
          y + (idx < 2 ? -10 : 10),
          (Math.random() - 0.5) * 0.6,
          vel
        );
      });
    };

    const fixBug = () => {
      if (simRef.current.bugFixed || !simRef.current.bugId) return;
      simRef.current.bugFixed = true;
      const bId = simRef.current.bugId;
      setItems((prev) =>
        prev.map((it) =>
          it.id === bId
            ? {
                ...it,
                fixed: true,
                fill: "#0F172A",
                border: "none",
                glyphColor: "#FFFFFF",
              }
            : it
        )
      );
    };

    // Collision handling for MONOLITH shatter & BUG squash
    Events.on(engine, "collisionStart", (event) => {
      for (const pair of event.pairs) {
        const { bodyA, bodyB } = pair;
        const relVx = bodyA.velocity.x - bodyB.velocity.x;
        const relVy = bodyA.velocity.y - bodyB.velocity.y;
        const relSpeed = Math.hypot(relVx, relVy);

        const monolithEntry = simRef.current.monolithId
          ? simRef.current.entries.get(simRef.current.monolithId)
          : null;
        if (
          monolithEntry &&
          relSpeed > 14 &&
          (bodyA === monolithEntry.body || bodyB === monolithEntry.body)
        ) {
          shatterMonolith();
        }

        const bugEntry = simRef.current.bugId
          ? simRef.current.entries.get(simRef.current.bugId)
          : null;
        if (
          bugEntry &&
          !simRef.current.bugFixed &&
          relSpeed > 9 &&
          !bodyA.isStatic &&
          !bodyB.isStatic &&
          (bodyA === bugEntry.body || bodyB === bugEntry.body)
        ) {
          fixBug();
        }
      }
    });

    // Grabbing BUG with MouseConstraint fixes it
    Events.on(mouseConstraint, "startdrag", (event) => {
      const dragged = (event as unknown as { body?: Matter.Body }).body;
      const bugEntry = simRef.current.bugId
        ? simRef.current.entries.get(simRef.current.bugId)
        : null;
      if (bugEntry && dragged === bugEntry.body) {
        fixBug();
      }
    });

    const spawnPendulum = () => {
      const scale = getScale();
      const anchorX = Math.round(72 * scale);
      const length = Math.round(84 * scale);
      const pWidth = Math.round(78 * scale);
      const pHeight = Math.round(36 * scale);
      simRef.current.pendulumAnchorX = anchorX;

      const id = `piece-${++simRef.current.idCounter}`;
      const body = Bodies.rectangle(anchorX, 12 + length, pWidth, pHeight, {
        chamfer: { radius: Math.round(pHeight / 2) },
        restitution: 0.3,
        friction: 0.25,
        frictionAir: 0.03,
        density: 0.0025,
      });
      const constraint = Constraint.create({
        pointA: { x: anchorX, y: 12 },
        bodyB: body,
        length,
        stiffness: 0.07,
        damping: 0.08,
      });
      World.add(engine.world, [body, constraint]);
      simRef.current.entries.set(id, {
        id,
        body,
        width: pWidth,
        height: pHeight,
        isFree: false,
        isSpecial: true,
        kind: "pendulum",
      });
      setItems((prev) => [
        ...prev,
        {
          id,
          kind: "pendulum",
          width: pWidth,
          height: pHeight,
          shape: "pill",
          fill: "#FFFFFF",
          border: "1.5px solid #0F172A",
          glyphColor: "#0F172A",
          isSpecial: true,
        },
      ]);
    };

    const clearAllBodies = () => {
      simRef.current.timeouts.forEach((t) => window.clearTimeout(t));
      simRef.current.timeouts = [];

      simRef.current.entries.forEach((entry) => {
        World.remove(engine.world, entry.body);
      });
      // Also remove pendulum constraint if any
      const constraints = Composite.allConstraints(engine.world).filter(
        (c) => c !== mouseConstraint.constraint
      );
      constraints.forEach((c) => World.remove(engine.world, c));

      if (simRef.current.topWall) {
        World.remove(engine.world, simRef.current.topWall);
        simRef.current.topWall = null;
      }
      simRef.current.ceilingAdded = false;
      simRef.current.entries.clear();
      simRef.current.monolithId = null;
      simRef.current.bugId = null;
      simRef.current.bugFixed = false;
      setItems([]);
    };

    const runSpawnSequence = () => {
      clearAllBodies();
      const { width } = getSize();
      simRef.current.lastSpawnWidth = width;
      simRef.current.hasTriggered = true;
      spawnPendulum();

      const isCompact =
        width < 500 || (typeof window !== "undefined" && window.innerWidth < 640);
      const blueprint = isCompact
        ? INITIAL_BLUEPRINT.filter((item, idx) => {
            if (item.kind === "monolith" || item.kind === "bug") return true;
            if (
              item.kind === "pill" &&
              ["SCALE", "200 OK", "LGTM"].includes(item.label ?? "")
            ) {
              return false;
            }
            if (item.kind === "symbol" && item.label === "01") {
              return false;
            }
            if (item.kind === "bead" && idx % 3 === 1 && !item.icon) return false;
            return true;
          })
        : INITIAL_BLUEPRINT;

      const middleSpan = width * 0.6;
      const startX = width * 0.2;

      blueprint.forEach((spec, idx) => {
        const t = window.setTimeout(() => {
          const frac = (idx % 7) / 6;
          const x = Math.max(
            spec.width * getScale() * 0.5 + 14,
            Math.min(
              width - spec.width * getScale() * 0.5 - 14,
              startX + frac * middleSpan + (Math.random() - 0.5) * 28
            )
          );
          const angle = (Math.random() - 0.5) * 0.45;
          spawnItem(spec, x, -60 - (idx % 3) * 20, angle);
        }, idx * 50);
        simRef.current.timeouts.push(t);
      });

      const ceilingDelay = blueprint.length * 50 + 1400;
      const cTimeout = window.setTimeout(() => {
        const { width: w } = getSize();
        const top = Bodies.rectangle(
          w / 2,
          -WALL_THICKNESS / 2,
          w + WALL_THICKNESS * 2,
          WALL_THICKNESS,
          { isStatic: true, friction: 0.4, restitution: 0.35 }
        );
        simRef.current.topWall = top;
        simRef.current.ceilingAdded = true;
        World.add(engine.world, top);
      }, ceilingDelay);
      simRef.current.timeouts.push(cTimeout);
    };

    simRef.current.resetFn = runSpawnSequence;

    // Pointer tracking for BUG dodge, click-to-drop, MONOLITH click, and Magnetic Vortex
    let pointerDownTime = 0;
    let pointerStart = { x: 0, y: 0 };
    let holdTimer: number | null = null;
    let isPointerDownOnEmpty = false;

    const getLocalCoords = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const onPointerMove = (e: PointerEvent) => {
      const coords = getLocalCoords(e);
      simRef.current.pointer = { ...coords, inside: true };
      if (simRef.current.vortex.active) {
        simRef.current.vortex.x = coords.x;
        simRef.current.vortex.y = coords.y;
        setVortexPos(coords);
      }
    };

    const onPointerLeave = () => {
      simRef.current.pointer.inside = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      const coords = getLocalCoords(e);
      pointerDownTime = performance.now();
      pointerStart = coords;

      // Check if user clicked on empty space (not grabbed by mouseConstraint)
      const hitBodies = Matter.Query.point(
        Array.from(simRef.current.entries.values()).map((en) => en.body),
        coords
      );
      isPointerDownOnEmpty = hitBodies.length === 0;

      if (isPointerDownOnEmpty) {
        holdTimer = window.setTimeout(() => {
          simRef.current.vortex = { active: true, x: coords.x, y: coords.y };
          setVortexPos(coords);
        }, 200);
      }
    };

    const spawnBonusAt = (x: number, y: number) => {
      const idx = simRef.current.bonusIndex++ % 3;
      if (idx === 0) {
        const isDark = Math.random() > 0.5;
        const label = Math.random() > 0.5 ? "DEPLOY" : "DEBUG";
        spawnItem(
          {
            kind: "pill",
            label,
            width: 108,
            height: 44,
            shape: "pill",
            fill: isDark ? "#0F172A" : "#FFFFFF",
            border: isDark ? undefined : "1.5px solid #0F172A",
            glyphColor: isDark ? "#FFFFFF" : "#0F172A",
            isBonus: true,
          },
          x,
          y,
          (Math.random() - 0.5) * 0.4
        );
      } else if (idx === 1) {
        spawnItem(
          {
            kind: "hex",
            icon: "bolt",
            width: 60,
            height: 60,
            shape: "hex",
            fill: "#FFFFFF",
            border: "1.5px solid #0F172A",
            glyphColor: "#0F172A",
            isBonus: true,
          },
          x,
          y,
          (Math.random() - 0.5) * 0.5
        );
      } else {
        for (let b = 0; b < 3; b++) {
          spawnItem(
            {
              kind: "bead",
              width: 20,
              height: 20,
              shape: "circle",
              fill: b % 2 === 0 ? "#0F172A" : "#CBD5E1",
              glyphColor: "#0F172A",
              isBonus: true,
            },
            x + (b - 1) * 12,
            y + (b % 2) * 8,
            0,
            { x: (b - 1) * 2, y: -2 }
          );
        }
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (holdTimer) {
        window.clearTimeout(holdTimer);
        holdTimer = null;
      }

      const coords = getLocalCoords(e);
      const dist = Math.hypot(coords.x - pointerStart.x, coords.y - pointerStart.y);
      const elapsed = performance.now() - pointerDownTime;

      // Release Magnetic Vortex with radial scatter impulse
      if (simRef.current.vortex.active) {
        const vx = simRef.current.vortex.x;
        const vy = simRef.current.vortex.y;
        simRef.current.vortex.active = false;
        setVortexPos(null);

        simRef.current.entries.forEach((entry) => {
          if (!entry.isFree) return;
          const dx = entry.body.position.x - vx;
          const dy = entry.body.position.y - vy;
          const len = Math.max(20, Math.hypot(dx, dy));
          Body.setVelocity(entry.body, {
            x: (dx / len) * 14,
            y: (dy / len) * 14 - 3,
          });
        });
        return;
      }

      // Short click on MONOLITH shatters it
      if (dist < 5 && simRef.current.monolithId) {
        const mEntry = simRef.current.entries.get(simRef.current.monolithId);
        if (mEntry && Matter.Query.point([mEntry.body], coords).length > 0) {
          shatterMonolith();
          return;
        }
      }

      // Short click on empty space spawns a bonus piece
      if (isPointerDownOnEmpty && elapsed < 200 && dist < 5) {
        spawnBonusAt(coords.x, coords.y);
      }
    };

    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);
    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);

    // Physics & DOM Sync Loop (pauses cleanly when offscreen or tab-hidden)
    let rafId: number | null = null;
    let isBoxVisible = true;
    let isTabVisible = !document.hidden;

    const tick = () => {
      if (!isBoxVisible || !isTabVisible) {
        rafId = null;
        return;
      }

      const now = performance.now();

      // Runaway BUG dodge behavior
      if (
        simRef.current.pointer.inside &&
        simRef.current.bugId &&
        !simRef.current.bugFixed
      ) {
        const bugEntry = simRef.current.entries.get(simRef.current.bugId);
        if (
          bugEntry &&
          mouseConstraint.body !== bugEntry.body &&
          now - simRef.current.lastBugHop > 260
        ) {
          const dx = bugEntry.body.position.x - simRef.current.pointer.x;
          const dy = bugEntry.body.position.y - simRef.current.pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 75 && dist > 1) {
            simRef.current.lastBugHop = now;
            Body.setVelocity(bugEntry.body, {
              x: (dx / dist) * 7.5,
              y: -7 - Math.random() * 2,
            });
          }
        }
      }

      // Magnetic Vortex forces
      if (simRef.current.vortex.active) {
        const vx = simRef.current.vortex.x;
        const vy = simRef.current.vortex.y;
        simRef.current.entries.forEach((entry) => {
          if (!entry.isFree) return;
          const dx = vx - entry.body.position.x;
          const dy = vy - entry.body.position.y;
          const dist = Math.max(24, Math.hypot(dx, dy));
          const nx = dx / dist;
          const ny = dy / dist;
          // Inward pull + perpendicular swirl
          const pull = 0.0022 * entry.body.mass;
          const swirl = 0.0016 * entry.body.mass;
          Body.applyForce(entry.body, entry.body.position, {
            x: nx * pull - ny * swirl,
            y: ny * pull + nx * swirl,
          });
        });
      }

      Engine.update(engine, 1000 / 60);

      // Enforce velocity cap and inner jar containment so no body (incl. LIVE) can escape
      const { width: boxW, height: boxH } = getSize();
      simRef.current.entries.forEach((entry) => {
        const b = entry.body;
        const speed = Math.hypot(b.velocity.x, b.velocity.y);
        if (speed > MAX_SPEED) {
          const scale = MAX_SPEED / speed;
          Body.setVelocity(b, { x: b.velocity.x * scale, y: b.velocity.y * scale });
        }

        const halfW = Math.min(entry.width / 2, boxW / 2 - 4);
        const halfH = Math.min(entry.height / 2, boxH / 2 - 4);
        const minX = halfW + 2;
        const maxX = Math.max(minX, boxW - halfW - 2);
        const minY = halfH + 2;
        const maxY = Math.max(minY, boxH - halfH - 2);

        let nx = b.position.x;
        let ny = b.position.y;
        let nvx = b.velocity.x;
        let nvy = b.velocity.y;
        let clamped = false;

        if (nx < minX) {
          nx = minX;
          nvx = Math.abs(nvx) * 0.4;
          clamped = true;
        } else if (nx > maxX) {
          nx = maxX;
          nvx = -Math.abs(nvx) * 0.4;
          clamped = true;
        }

        if (ny > maxY) {
          ny = maxY;
          nvy = -Math.abs(nvy) * 0.35;
          clamped = true;
        } else if ((entry.kind === "pendulum" || simRef.current.ceilingAdded) && ny < minY) {
          ny = minY;
          nvy = Math.abs(nvy) * 0.35;
          clamped = true;
        }

        if (clamped) {
          Body.setPosition(b, { x: nx, y: ny });
          Body.setVelocity(b, { x: nvx, y: nvy });
        }

        const el = domRefs.current.get(entry.id);
        if (!el) return;
        el.style.transform = `translate3d(${nx - entry.width / 2}px, ${
          ny - entry.height / 2
        }px, 0) rotate(${b.angle}rad)`;
      });

      // Sync pendulum tether SVG line
      if (tetherLineRef.current) {
        const pend = Array.from(simRef.current.entries.values()).find(
          (e) => e.kind === "pendulum"
        );
        if (pend) {
          tetherLineRef.current.setAttribute("x1", String(simRef.current.pendulumAnchorX));
          tetherLineRef.current.setAttribute("y1", "12");
          tetherLineRef.current.setAttribute("x2", String(pend.body.position.x));
          tetherLineRef.current.setAttribute("y2", String(pend.body.position.y));
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      const shouldRun = isBoxVisible && isTabVisible;
      if (shouldRun && rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      } else if (!shouldRun && rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isBoxVisible = entry.isIntersecting;
        syncLoop();
      },
      { threshold: 0.02 }
    );
    visibilityObserver.observe(container);

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      syncLoop();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    syncLoop();

    // Scroll trigger: fire once when 35% visible
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          runSpawnSequence();
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(container);

    // ResizeObserver for walls + responsive respawn across mobile/desktop breakpoints
    let resizeDebounce: number | null = null;
    const resizeObserver = new ResizeObserver(() => {
      const { width, height } = getSize();
      if (width <= 0 || height <= 0) return;

      World.remove(engine.world, [bottomWall, leftWall, rightWall]);
      bottomWall = Bodies.rectangle(
        width / 2,
        height + WALL_THICKNESS / 2,
        width + WALL_THICKNESS * 2,
        WALL_THICKNESS,
        { isStatic: true, friction: 0.5, restitution: 0.35 }
      );
      leftWall = Bodies.rectangle(
        -WALL_THICKNESS / 2,
        height / 2,
        WALL_THICKNESS,
        height * 3,
        { isStatic: true, friction: 0.4, restitution: 0.35 }
      );
      rightWall = Bodies.rectangle(
        width + WALL_THICKNESS / 2,
        height / 2,
        WALL_THICKNESS,
        height * 3,
        { isStatic: true, friction: 0.4, restitution: 0.35 }
      );
      World.add(engine.world, [bottomWall, leftWall, rightWall]);

      if (simRef.current.ceilingAdded && simRef.current.topWall) {
        World.remove(engine.world, simRef.current.topWall);
        const top = Bodies.rectangle(
          width / 2,
          -WALL_THICKNESS / 2,
          width + WALL_THICKNESS * 2,
          WALL_THICKNESS,
          { isStatic: true, friction: 0.4, restitution: 0.35 }
        );
        simRef.current.topWall = top;
        World.add(engine.world, top);
      }

      if (
        simRef.current.hasTriggered &&
        Math.abs(width - simRef.current.lastSpawnWidth) > 70
      ) {
        if (resizeDebounce) window.clearTimeout(resizeDebounce);
        resizeDebounce = window.setTimeout(() => {
          runSpawnSequence();
        }, 150);
      }
    });
    resizeObserver.observe(container);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (holdTimer) window.clearTimeout(holdTimer);
      if (resizeDebounce) window.clearTimeout(resizeDebounce);
      sim.timeouts.forEach((id) => window.clearTimeout(id));
      sim.timeouts = [];
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      observer.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      Composite.remove(engine.world, mouseConstraint);
      World.clear(engine.world, false);
      Engine.clear(engine);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) {
    return (
      <div className="relative w-full h-[380px] sm:h-[460px] lg:h-[520px] overflow-hidden select-none bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-col justify-end gap-3">
        <div className="flex flex-wrap gap-2 items-center">
          <span className="px-4 py-2 rounded-xl bg-[#0F172A] text-white font-mono text-xs font-semibold tracking-widest">
            MONOLITH
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-[#0F172A] text-white font-mono text-xs font-semibold">
            BUILD
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-white border-[1.5px] border-[#0F172A] text-[#0F172A] font-mono text-xs font-semibold">
            SHIP
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-[#0F172A] text-white font-mono text-xs font-semibold">
            SCALE
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-white border-[1.5px] border-[#0F172A] text-[#0F172A] font-mono text-xs font-semibold">
            200 OK
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Interactive monochrome physics sandbox"
      style={{ touchAction: "pan-y" }}
      className="relative w-full h-[380px] sm:h-[460px] lg:h-[520px] overflow-hidden select-none bg-white border border-[#E2E8F0] rounded-2xl cursor-grab active:cursor-grabbing"
    >
      <style>{`
        .physics-piece-enter {
          transition: transform 180ms cubic-bezier(0.23, 1, 0.32, 1), opacity 160ms cubic-bezier(0.23, 1, 0.32, 1), background-color 180ms cubic-bezier(0.23, 1, 0.32, 1), color 180ms cubic-bezier(0.23, 1, 0.32, 1);
        }
        @starting-style {
          .physics-piece-enter {
            opacity: 0;
            transform: scale(0.88);
          }
        }
        .bug-fixed-pop {
          animation: bugFixedPop 220ms cubic-bezier(0.23, 1, 0.32, 1);
        }
        @keyframes bugFixedPop {
          0% { transform: scale(1); }
          50% { transform: scale(1.08); }
          100% { transform: scale(1); }
        }
        .vortex-ring-enter {
          animation: vortexSpin 6s linear infinite;
          transition: transform 180ms cubic-bezier(0.23, 1, 0.32, 1), opacity 180ms cubic-bezier(0.23, 1, 0.32, 1);
        }
        @starting-style {
          .vortex-ring-enter {
            opacity: 0;
            transform: scale(1.35);
          }
        }
        @keyframes vortexSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .shatter-wave {
          animation: shatterWave 260ms cubic-bezier(0.23, 1, 0.32, 1) forwards;
        }
        @keyframes shatterWave {
          0% { transform: scale(0.5); opacity: 0.75; }
          100% { transform: scale(1.7); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .physics-piece-enter, .bug-fixed-pop, .vortex-ring-enter, .shatter-wave {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {/* Subtle Engineering Dot-Grid Backdrop */}
      <div
        aria-hidden="true"
        style={{
          backgroundImage: "radial-gradient(#CBD5E1 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
        className="absolute inset-0 opacity-45 pointer-events-none z-0"
      />

      {/* Tether SVG Overlay */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        aria-hidden="true"
      >
        <line
          ref={tetherLineRef}
          x1="72"
          y1="12"
          x2="72"
          y2="96"
          stroke="#CBD5E1"
          strokeWidth="1.25"
        />
      </svg>

      {/* MONOLITH Shatter Shockwave */}
      {shatterPos && (
        <div
          key={shatterPos.key}
          style={{
            transform: `translate3d(${shatterPos.x - 36}px, ${shatterPos.y - 36}px, 0)`,
          }}
          className="absolute top-0 left-0 w-[72px] h-[72px] pointer-events-none z-10"
        >
          <div className="w-full h-full rounded-full border border-[#0F172A] shatter-wave" />
        </div>
      )}

      {/* Magnetic Vortex Indicator */}
      {vortexPos && (
        <div
          style={{
            transform: `translate3d(${vortexPos.x - 28}px, ${vortexPos.y - 28}px, 0)`,
          }}
          className="absolute top-0 left-0 w-14 h-14 pointer-events-none z-10 flex items-center justify-center"
        >
          <div className="w-full h-full rounded-full border border-dashed border-[#0F172A] opacity-75 vortex-ring-enter" />
          <span className="absolute w-2.5 h-2.5 rounded-full bg-[#0F172A]" />
        </div>
      )}

      {/* Physics Bodies */}
      {items.map((item) => {
        const radiusClass =
          item.shape === "pill" || item.shape === "circle"
            ? "rounded-full"
            : item.kind === "micro"
              ? "rounded-md"
              : "rounded-xl";

        return (
          <div
            key={item.id}
            ref={(el) => {
              if (el) domRefs.current.set(item.id, el);
              else domRefs.current.delete(item.id);
            }}
            style={{
              width: `${item.width}px`,
              height: `${item.height}px`,
              transform: "translate3d(-9999px, -9999px, 0)",
            }}
            className="absolute top-0 left-0 pointer-events-none will-change-transform z-10"
          >
            <div
              style={{
                backgroundColor: item.shape === "hex" ? "transparent" : item.fill,
                border: item.shape === "hex" ? "none" : item.border ?? "none",
                color: item.glyphColor,
              }}
              className={`w-full h-full flex items-center justify-center ${radiusClass} ${
                item.isBonus ? "physics-piece-enter" : "transition-[opacity,transform,background-color,color] duration-200"
              } ${item.kind === "bug" && item.fixed ? "bug-fixed-pop" : ""} ${
                item.fading ? "opacity-0 scale-75" : "opacity-100"
              }`}
            >
              <PieceContent item={item} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
