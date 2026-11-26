 "use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import Link from "next/link";
import AboutPortraitHover from "@/components/about/AboutPortraitHover";
import FloatingBadge from "@/components/hero/FloatingBadge";

const roleTags = [
  "Data Science Undergraduate",
  "AI & ML Enthusiast",
  "Google Student Ambassador",
  "2nd Place of BRINATHON Competition by BRIN",
];

const actionClassName =
  "inline-flex h-12 items-center justify-center rounded-full bg-[#4B2E2B] px-6 font-semibold text-[#FFF8F0] shadow-[0_10px_24px_rgba(75,46,43,0.16)] transition-colors hover:bg-[#8C5A3C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C08552] motion-reduce:transition-none";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative isolate z-20 min-h-[100svh] w-full overflow-hidden bg-[#FFF8F0] text-[#4B2E2B]"
    >
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[#FFF8F0]"
        style={{ backgroundColor: "#FFF8F0" }}
        aria-hidden="true"
      />

      <FloatingBadge
        className="right-2 top-0 hidden h-[500px] w-36 sm:h-[540px] sm:w-40 md:block xl:right-8 xl:h-[620px] xl:w-[260px] 2xl:right-8 2xl:h-[700px] 2xl:w-[330px]"
        anchorX={0}
        fov={22}
        interactive
        largeBadgeScale={2.8}
      />

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto grid min-h-[100svh] w-full max-w-[1280px] grid-cols-1 items-center gap-8 px-6 py-14 sm:px-10 sm:py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)] lg:gap-12 lg:px-12 lg:py-12"
      >
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <p className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#C08552]/35 bg-[#4B2E2B] px-4 py-2 text-xs font-semibold text-[#FFF8F0] shadow-[0_8px_24px_rgba(75,46,43,0.12)] sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-[#C08552]" aria-hidden="true" />
            Available for Internships &amp; Projects
          </p>

          <p className="mb-3 flex items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8C5A3C] sm:text-xs">
            <span className="hidden h-px w-9 bg-[#C08552] lg:block" aria-hidden="true" />
            Data, curiosity, and clear decisions
          </p>

          <h1
            style={{ color: "#4B2E2B" }}
            className="max-w-3xl text-[clamp(3rem,7.4vw,6.25rem)] font-semibold leading-[1.02] tracking-[-0.045em]"
          >
            Hi, I&apos;m Fio
            <br />
            Octriyanti.
          </h1>

          <div className="mt-7 flex flex-wrap justify-center gap-2 lg:justify-start">
            {roleTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#8C5A3C]/25 bg-[#8C5A3C] px-3.5 py-1.5 text-xs font-medium text-[#FFF8F0] sm:text-sm"
              >
                {tag}
              </span>
            ))}
          </div>

          <p className="mt-6 max-w-2xl text-base font-medium leading-relaxed text-[#4B2E2B]/85 sm:text-lg">
            Data Science undergraduate at Universitas Negeri Surabaya. Aspiring Data Analyst passionate about uncovering insights through data visualization and machine learning.
          </p>

          <div className="relative z-20 mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4 lg:justify-start">
            <Link
              href="#projects"
              className={actionClassName}
            >
              View Work <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href="/Fio%20Octriyanti_CVATS.pdf"
              download="Fio_Octriyanti_CV.pdf"
              className={actionClassName}
            >
              Download CV <Download className="ml-2 h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="relative flex items-center justify-center lg:justify-end">
          <div
            className="pointer-events-none absolute h-[75%] w-[75%] rounded-full blur-3xl"
            style={{ backgroundColor: "rgba(192, 133, 82, 0.18)" }}
            aria-hidden="true"
          />
          <AboutPortraitHover />
        </div>
      </motion.div>
    </section>
  );
}
