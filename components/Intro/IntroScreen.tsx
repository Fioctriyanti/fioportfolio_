"use client";

import Image from "next/image";
import { useReducedMotion, motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import DashboardNav from "./DashboardNav";

export default function IntroScreen() {
  const shouldReduceMotion = useReducedMotion();

  const handleExplore = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.querySelector("#hero");
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section className="relative isolate flex min-h-[100svh] w-full flex-col overflow-hidden bg-[#4B2E2B] text-[#FFF8F0]">
      {/* The image stays in its own layer so global section background rules cannot hide it. */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <Image
          src="/images/hero-golden-hour.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-[1.03]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(75,46,43,0.82)_0%,rgba(75,46,43,0.52)_52%,rgba(75,46,43,0.24)_100%)] sm:bg-[linear-gradient(90deg,rgba(75,46,43,0.88)_0%,rgba(75,46,43,0.62)_45%,rgba(75,46,43,0.20)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_15%,rgba(35,20,18,0.22)_100%)]" />
      </div>

      <div className="relative z-20">
        <DashboardNav />
      </div>

      <div className="relative z-10 flex w-full flex-1 items-center justify-center px-5 py-14 sm:px-8 sm:py-16 lg:justify-start lg:px-[10vw]">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-5xl text-center lg:mx-0 lg:text-left"
        >
          <p className="mb-5 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#FFF8F0]/80 sm:text-xs">
            <span className="h-px w-8 bg-[#C08552] sm:w-10" aria-hidden="true" />
            A Little Space in the Digital World
          </p>

          <h1 style={{ color: "#E8C9AD" }} className="font-[family-name:var(--font-safira-style)] text-[clamp(3rem,9.2vw,7.5rem)] font-medium italic leading-[0.98] tracking-[-0.045em] [text-shadow:0_3px_28px_rgba(35,20,18,0.28)]">
            Welcome to My
            <br className="hidden sm:block" /> Portfolio.
          </h1>

          <p className="mt-6 font-[family-name:var(--font-poppins)] text-xl font-medium tracking-[-0.025em] text-[#FFF8F0] sm:mt-7 sm:text-2xl lg:text-[1.75rem]">
            I&apos;m Fio Octriyanti.
          </p>

          <p className="mx-auto mt-3 flex max-w-2xl flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm leading-relaxed text-[#FFF8F0]/85 sm:text-base lg:mx-0 lg:justify-start">
            <span>Data Science Undergraduate</span>
            <span className="text-[#C08552]" aria-hidden="true">·</span>
            <span>Aspiring Data Analyst</span>
          </p>

          <a
            href="#hero"
            onClick={handleExplore}
            className="mt-9 inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#FFF8F0]/30 bg-[#E8C9AD] px-6 py-3 text-sm font-semibold text-[#4B2E2B] shadow-[0_12px_36px_rgba(35,20,18,0.22)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#E8C9AD] hover:text-[#4B2E2B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFF8F0] sm:px-7 sm:text-base motion-reduce:transform-none motion-reduce:transition-none"
          >
            Explore My Work
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>

      <footer className="relative z-10 flex justify-center pb-6 sm:pb-8">
        <a
          href="#hero"
          onClick={handleExplore}
          className="group inline-flex flex-col items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#FFF8F0]/75 transition-colors hover:text-[#FFF8F0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFF8F0] motion-reduce:transition-none"
          aria-label="Scroll to explore my work"
        >
          <span>Scroll to explore</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#FFF8F0]/35 text-[#C08552] transition-transform duration-300 group-hover:translate-y-1 motion-reduce:transform-none motion-reduce:transition-none">
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </span>
        </a>
      </footer>
    </section>
  );
}
