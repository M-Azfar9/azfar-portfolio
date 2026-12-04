"use client";

import React, { useRef, useState, type MouseEvent, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  useReducedMotion,
} from "motion/react";

export interface InteractiveDarkCardProps {
  id?: string;
  className?: string;
  children: ReactNode;
  /** Maximum 3D tilt angle in degrees along each axis (default 4.5). */
  tiltMax?: number;
}

/**
 * Interactive dark-inverting Bento card with hover-only 3D spring tilt
 * and cursor-tracking glass spotlight (zero idle GPU overlays).
 */
export function InteractiveDarkCard({
  id,
  className = "",
  children,
  tiltMax = 4.5,
}: InteractiveDarkCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 22, mass: 0.6 };
  const spotlightX = useSpring(mouseX, { stiffness: 360, damping: 30 });
  const spotlightY = useSpring(mouseY, { stiffness: 360, damping: 30 });
  const rotateX = useSpring(rotateXRaw, springConfig);
  const rotateY = useSpring(rotateYRaw, springConfig);

  const spotlightBg = useMotionTemplate`radial-gradient(380px circle at ${spotlightX}px ${spotlightY}px, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.04) 45%, transparent 75%)`;
  const borderGlowBg = useMotionTemplate`radial-gradient(280px circle at ${spotlightX}px ${spotlightY}px, rgba(255, 255, 255, 0.32), transparent 70%)`;

  const updatePointer = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    mouseX.set(x);
    mouseY.set(y);

    if (!shouldReduceMotion) {
      const normalizedX = x / rect.width - 0.5;
      const normalizedY = y / rect.height - 0.5;
      rotateXRaw.set(normalizedY * -(tiltMax * 2));
      rotateYRaw.set(normalizedX * (tiltMax * 2));
    }
  };

  const handleMouseEnter = (e: MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    updatePointer(e);
    setIsHovered(true);
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isHovered) return;
    updatePointer(e);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      id={id}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        shouldReduceMotion || !isHovered
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 1100,
            }
      }
      animate={shouldReduceMotion ? undefined : { y: isHovered ? -4 : 0 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className={`group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 flex flex-col justify-between shadow-[0_4px_20px_-2px_rgba(15,23,42,0.06)] transition-[border-color,box-shadow,background-color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#090d16] [@media(hover:hover)_and_(pointer:fine)]:hover:border-neutral-800 [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_24px_48px_-14px_rgba(0,0,0,0.32)] active:scale-[0.985] ${className}`}
    >
      {/* Live cursor spotlight mounted only on fine-pointer hover */}
      {isHovered && (
        <>
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none z-0 rounded-[inherit]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            style={{ background: spotlightBg }}
          />
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none z-0 rounded-[inherit] p-[1px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            style={{
              background: borderGlowBg,
              WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
            }}
          />
        </>
      )}

      {/* Card content */}
      <div className="relative z-10 w-full h-full flex flex-col justify-between">
        {children}
      </div>
    </motion.div>
  );
}
