"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";

const IMAGE_URLS = Array.from({ length: 10 }, (_, index) => `/images/photo-${index + 1}.jpeg`);
const TOTAL = IMAGE_URLS.length;
const Z_FAR = -2400;
const Z_NEAR = 780;
const RANGE = Z_NEAR - Z_FAR;
const DURATION = 19;
const FADE_IN = 0.07;
const FADE_OUT = 0.05;

const css = `
.endless-root,
.endless-root *,
.endless-root *::before,
.endless-root *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.endless-root {
  position: relative;
  width: 100%;
  height: 100vh;
  height: 100svh;
  min-height: 640px;
  overflow: hidden;
  isolation: isolate;
  background-color: #FFF8F0;
  background-image: radial-gradient(ellipse at 50% 45%, rgba(192, 133, 82, 0.12), transparent 68%);
  color: #4B2E2B;
  font-family: inherit;
  user-select: none;
  pointer-events: none;
}

.endless-root .endless-scene {
  position: absolute;
  inset: 0;
  perspective: 1100px;
  perspective-origin: 50% 50%;
  transform-style: preserve-3d;
}

.endless-root .endless-world {
  position: absolute;
  inset: 0;
  transform: translate3d(0, 0, 0);
  transform-style: preserve-3d;
}

.endless-root .endless-plane {
  position: absolute;
  top: 50%;
  left: 50%;
  overflow: hidden;
  border: 8px solid #FFF8F0;
  border-radius: 18px;
  background-color: #8C5A3C;
  box-shadow: 0 24px 65px rgba(75, 46, 43, 0.18);
  transform-style: preserve-3d;
  transform-origin: 50% 50%;
  backface-visibility: hidden;
  will-change: transform;
}

.endless-root .endless-plane img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
  transform: translateZ(0);
}

.endless-root .endless-title {
  position: absolute;
  top: clamp(2rem, 7vh, 5rem);
  left: 50%;
  z-index: 50;
  transform: translateX(-50%);
  color: #4B2E2B;
  font-family: inherit;
  font-size: clamp(2rem, 4vw, 3.5rem);
  font-weight: 700;
  letter-spacing: 0.08em;
  line-height: 1;
  text-shadow: 0 2px 20px rgba(255, 248, 240, 0.9);
  white-space: nowrap;
}

.endless-root .endless-description {
  position: absolute;
  top: calc(clamp(2rem, 7vh, 5rem) + clamp(2rem, 4vw, 3.5rem) + 1rem);
  left: 50%;
  z-index: 50;
  width: min(90%, 680px);
  transform: translateX(-50%);
  color: #6D554A;
  font-size: clamp(0.8rem, 1.25vw, 1rem);
  font-weight: 500;
  line-height: 1.55;
  text-align: center;
  text-shadow: 0 1px 14px rgba(255, 248, 240, 0.96);
}

.endless-root .endless-footer {
  position: absolute;
  bottom: 2.5rem;
  left: 50%;
  z-index: 50;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.55rem;
  transform: translateX(-50%);
  color: #8C5A3C;
}

.endless-root .endless-globe { display: block; flex-shrink: 0; }
.endless-root .endless-caption {
  color: #8C5A3C;
  font-family: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  line-height: 1.3;
  text-align: center;
  white-space: nowrap;
}

@media (max-width: 767px) {
  .endless-root { min-height: 580px; }
  .endless-root .endless-plane { border-width: 5px; border-radius: 12px; }
  .endless-root .endless-title { top: 1.5rem; font-size: clamp(1.65rem, 8vw, 2.35rem); letter-spacing: 0.04em; }
  .endless-root .endless-description { top: 4.3rem; width: calc(100% - 2rem); font-size: 0.78rem; }
  .endless-root .endless-footer { bottom: 1.5rem; }
  .endless-root .endless-caption { font-size: 0.68rem; }
}

@supports (-webkit-touch-callout: none) {
  .endless-root { overflow: visible; clip-path: inset(0); }
}
`;

function opacityForProgress(progress: number) {
  if (progress < FADE_IN) return Math.max(0, progress / FADE_IN);
  if (progress > 1 - FADE_OUT) return Math.max(0, (1 - progress) / FADE_OUT);
  return 1;
}

function getLayout() {
  const width = window.innerWidth;
  const planeW = width < 768 ? Math.min(width * 0.32, 210) : Math.min(width * 0.26, 440);
  return {
    planeW,
    planeH: planeW * (4 / 3),
    offsetX: width * 0.33,
    angle: 24,
  };
}

export default function Lorong3D() {
  const worldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const world = worldRef.current;
    if (!world) return;

    const planes = Array.from(world.querySelectorAll<HTMLElement>(".endless-plane"));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const tweens: gsap.core.Tween[] = [];

    gsap.set(world, { force3D: true });

    const applyLayout = () => {
      const { planeW, planeH, offsetX, angle } = getLayout();
      planes.forEach((plane, index) => {
        const isLeft = index % 2 === 0;
        plane.style.width = `${planeW}px`;
        plane.style.height = `${planeH}px`;
        gsap.set(plane, {
          xPercent: -50,
          yPercent: -50,
          x: isLeft ? -offsetX : offsetX,
          y: 0,
          rotationY: isLeft ? angle : -angle,
          force3D: true,
        });
      });
    };

    applyLayout();

    planes.forEach((plane, index) => {
      const image = plane.querySelector("img");
      const startProgress = index / TOTAL;
      gsap.set(plane, { z: Z_FAR + startProgress * RANGE });
      if (image) image.style.opacity = String(opacityForProgress(startProgress));
      plane.style.zIndex = String(Math.round(startProgress * 1000));

      if (reduceMotion.matches) return;

      const tween = gsap.fromTo(
        plane,
        { z: Z_FAR },
        {
          z: Z_NEAR,
          duration: DURATION,
          ease: "none",
          repeat: -1,
          immediateRender: false,
          onUpdate() {
            const progress = this.progress();
            if (image) image.style.opacity = String(opacityForProgress(progress));
            plane.style.zIndex = String(Math.round(progress * 1000));
          },
        },
      );
      tween.progress(startProgress);
      tweens.push(tween);
    });

    const resizeObserver = new ResizeObserver(applyLayout);
    resizeObserver.observe(world);
    return () => {
      resizeObserver.disconnect();
      tweens.forEach((tween) => tween.kill());
      gsap.killTweensOf(planes);
    };
  }, []);

  return (
    <section id="three-tunnel-section" className="endless-root" aria-label="My Moments photo corridor">
      <style>{css}</style>
      <div className="endless-scene" aria-hidden="true">
        <div className="endless-world" ref={worldRef}>
          {IMAGE_URLS.map((url, index) => (
            <div className="endless-plane" key={url}>
              <Image
                src={url}
                alt=""
                fill
                sizes="(max-width: 767px) 32vw, 26vw"
                loading="eager"
                decoding="async"
              />
            </div>
          ))}
        </div>
      </div>
      <h2 className="endless-title">My Journey</h2>
      <p className="endless-description">
        A collection of moments, experiences, and lessons that have shaped my journey in data science.
      </p>
      <div className="endless-footer">
        <svg
          className="endless-globe"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          height="24"
          width="24"
          aria-hidden="true"
        >
          <path
            stroke="currentColor"
            strokeWidth="1.4"
            d="M23 12c0-6.075-4.925-11-11-11S1 5.925 1 12s4.925 11 11 11 11-4.925 11-11ZM1 12h22M12 1c2.761 0 5 4.925 5 11s-2.239 11-5 11-5-4.925-5-11 2.239-11 5-11Z"
          />
        </svg>
        <p className="endless-caption">Moments along my data journey</p>
      </div>
    </section>
  );
}
