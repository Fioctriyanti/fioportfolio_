"use client";

import Image from "next/image";
import { motion, useAnimationFrame, useMotionValue, useMotionValueEvent, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, Trophy } from "lucide-react";
import { useEffect, useRef, useState, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  photo?: { url: string; position?: string };
}

interface CircularGalleryProps extends HTMLAttributes<HTMLDivElement> {
  items: GalleryItem[];
  onOpen: (id: string) => void;
  radius?: number;
  autoRotateSpeed?: number;
  paused?: boolean;
}

export function CircularGallery({
  items,
  onOpen,
  radius = 340,
  autoRotateSpeed = 0.06,
  paused = false,
  className,
  ...props
}: CircularGalleryProps) {
  const stage = useRef<HTMLDivElement>(null);
  const visible = useRef(false);
  const lastScroll = useRef(0);
  const rotation = useMotionValue(0);
  const reducedMotion = useReducedMotion();
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [active, setActive] = useState(0);
  const step = 360 / Math.max(1, items.length);
  const canRotate = items.length > 1 && playing && !paused && !reducedMotion;

  useMotionValueEvent(rotation, "change", (angle) => {
    const index = Math.round(-angle / step);
    const count = Math.max(1, items.length);
    setActive((index % count + count) % count);
  });

  useEffect(() => {
    const element = stage.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!canRotate) return;

    let scrollY = window.scrollY;
    function rotateOnScroll() {
      const distance = window.scrollY - scrollY;
      scrollY = window.scrollY;
      if (!visible.current || hovered) return;
      lastScroll.current = performance.now();
      rotation.set(rotation.get() - Math.max(-step, Math.min(step, distance * 0.14)));
    }
    window.addEventListener("scroll", rotateOnScroll, { passive: true });
    return () => window.removeEventListener("scroll", rotateOnScroll);
  }, [canRotate, hovered, rotation, step]);

  useAnimationFrame((_, delta) => {
    if (canRotate && !hovered && visible.current && performance.now() - lastScroll.current > 250) {
      rotation.set(rotation.get() - autoRotateSpeed * Math.min(delta, 32) / (1000 / 60));
    }
  });

  function move(direction: number) {
    setPlaying(false);
    rotation.set((Math.round(rotation.get() / step) - direction) * step);
  }

  if (!items.length) return null;

  return (
    <div {...props} role="region" className={cn("relative", className)}>
      <div
        ref={stage}
        className="relative h-[23rem] overflow-hidden [perspective:1200px] sm:h-[30rem]"
        onPointerEnter={(event) => setHovered(event.pointerType === "mouse")}
        onPointerLeave={() => setHovered(false)}
      >
        <motion.div className="absolute inset-0 [transform-style:preserve-3d]" style={{ rotateY: rotation }}>
          {items.map((item, index) => (
            <div
              key={item.id}
              className="absolute top-1/2 left-1/2 h-64 w-44 -translate-x-1/2 -translate-y-1/2 [backface-visibility:hidden] sm:h-80 sm:w-60"
              style={{ transform: `rotateY(${index * step}deg) translateZ(min(${radius}px, 57vw))` }}
            >
              <button
                type="button"
                tabIndex={index === active ? 0 : -1}
                aria-label={`View details for ${item.title}`}
                onFocus={() => setPlaying(false)}
                onClick={() => onOpen(item.id)}
                className="relative isolate size-full overflow-hidden rounded-2xl border border-white/90 bg-[#4b2e2b] text-left text-white shadow-xl focus-visible:rounded-2xl!"
              >
                {item.photo ? (
                  <Image
                    src={item.photo.url}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 240px, 176px"
                    className="object-cover"
                    style={{ objectPosition: item.photo.position }}
                  />
                ) : (
                  <span className="absolute inset-0 grid place-items-center bg-linear-to-br from-[#b47a55] to-[#4b2e2b] pb-16" aria-hidden="true">
                    <Trophy className="size-14" strokeWidth={1.25} />
                  </span>
                )}
                <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black via-black/85 to-transparent px-4 pt-12 pb-4">
                  <span className="block text-base leading-snug font-semibold sm:text-lg">{item.title}</span>
                  <span className="mt-1 block text-xs text-white/85">{item.subtitle}</span>
                </span>
              </button>
            </div>
          ))}
        </motion.div>
      </div>
      {items.length > 1 && (
        <div className="relative z-10 mx-auto flex w-fit items-center gap-3 text-[#4b2e2b]">
          <button type="button" className={controlClass} onClick={() => move(-1)} aria-label="Previous card">
            <ChevronLeft className="size-5" />
          </button>
          <span className="min-w-12 text-center text-sm tabular-nums">{active + 1} / {items.length}</span>
          <button type="button" className={controlClass} onClick={() => move(1)} aria-label="Next card">
            <ChevronRight className="size-5" />
          </button>
          {!reducedMotion && (
            <button type="button" className={controlClass} onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause rotation" : "Resume rotation"}>
              {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

const controlClass = "grid size-10 cursor-pointer place-items-center rounded-full border border-white bg-white/60 hover:bg-white focus-visible:rounded-full!";
