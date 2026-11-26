"use client";

import Image from "next/image";
import { useState, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent } from "react";
import { useReducedMotion } from "framer-motion";

export default function AboutPortraitHover() {
  const [isHovered, setIsHovered] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const showSpider = isHovered || isPinned;
  const transition = shouldReduceMotion ? "duration-0" : "duration-500";
  const portraitImageClass =
    "object-contain object-bottom drop-shadow-[0_20px_28px_rgba(75,46,43,0.2)]";
  const revealMask =
    "radial-gradient(circle clamp(38px, 6vw, 64px) at var(--pointer-x, 50%) var(--pointer-y, 50%), #000 0%, #000 58%, rgba(0,0,0,0.72) 80%, transparent 100%)";

  const setRevealPoint = (element: HTMLButtonElement, clientX: number, clientY: number) => {
    const bounds = element.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((clientX - bounds.left) / bounds.width) * 100));
    const y = Math.min(100, Math.max(0, ((clientY - bounds.top) / bounds.height) * 100));
    element.style.setProperty("--pointer-x", `${x}%`);
    element.style.setProperty("--pointer-y", `${y}%`);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    setRevealPoint(event.currentTarget, event.clientX, event.clientY);
  };

  const handleTouchToggle = (event: ReactMouseEvent<HTMLButtonElement>) => {
    if (!window.matchMedia("(hover: none)").matches) return;
    setRevealPoint(event.currentTarget, event.clientX, event.clientY);
    setIsPinned((current) => !current);
  };

  return (
    <div className="mx-auto w-full max-w-[320px] sm:max-w-[420px]">
      <button
        type="button"
        aria-label="Fio's portrait. Hover or tap to reveal the spider suit version."
        aria-pressed={isPinned}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setIsHovered(true);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") setIsHovered(false);
        }}
        onPointerMove={handlePointerMove}
        onClick={handleTouchToggle}
        className="group relative block w-full rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-[#C08552] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFF8F0]"
      >
        <span className="sr-only">Tap to switch between the portrait and spider suit.</span>
        <span className="relative block aspect-[4/5] w-full">
          <Image
            src="/images/fioreal.svg"
            alt=""
            fill
            unoptimized
            sizes="(max-width: 640px) 320px, 420px"
            className={portraitImageClass}
          />
          <Image
            src="/images/fiospider.svg"
            alt=""
            fill
            unoptimized
            sizes="(max-width: 640px) 320px, 420px"
            className={`${portraitImageClass} transition-opacity ${transition} ${showSpider ? "opacity-100" : "opacity-0"} group-focus-visible:opacity-100`}
            style={{ maskImage: revealMask, WebkitMaskImage: revealMask }}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute z-20 rounded-full border border-transparent bg-white/[0.03] shadow-[0_0_22px_rgba(255,248,240,0.22)] transition-opacity ${transition} ${showSpider ? "opacity-100" : "opacity-0"} group-focus-visible:opacity-100`}
            style={{
              left: "var(--pointer-x, 50%)",
              top: "var(--pointer-y, 50%)",
              width: "clamp(76px, 12vw, 128px)",
              height: "clamp(76px, 12vw, 128px)",
              transform: "translate(-50%, -50%)",
            }}
          />
        </span>
      </button>
      <p className="mt-2 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-[#8C5A3C]/80">
        Hover or tap to reveal
      </p>
    </div>
  );
}
