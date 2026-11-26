"use client";

import React, { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  Box,
  Briefcase,
  Cpu,
  LucideIcon,
  Menu,
  Send,
  Sparkles,
  User,
  X,
} from "lucide-react";

interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
}

const navItems: NavItem[] = [
  { id: "hero", label: "Home", href: "#hero", icon: Sparkles },
  { id: "about", label: "About", href: "#about", icon: User },
  { id: "3d-tour", label: "3D Tour", href: "#three-tunnel-section", icon: Box, badge: "3D" },
  { id: "skills", label: "Skills", href: "#tools-skills", icon: Cpu },
  { id: "projects", label: "Projects", href: "#projects", icon: BarChart3 },
  { id: "experience", label: "Experience", href: "#experience", icon: Briefcase },
  { id: "contact", label: "Contact", href: "#contact", icon: Send },
];

export default function DashboardNav() {
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const handleScroll = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const target = document.querySelector(href);
    if (!target) return;

    event.preventDefault();
    setMenuOpen(false);
    target.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <motion.header
      initial={shouldReduceMotion ? false : { opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-50 w-full px-3 pt-4 sm:px-6 sm:pt-5"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="relative flex w-full flex-wrap items-center justify-between gap-2 overflow-hidden rounded-2xl border border-[#E8C9AD]/30 bg-[#4B2E2B]/90 p-2 shadow-[0_15px_40px_-10px_rgba(35,20,18,0.45)] backdrop-blur-xl lg:flex-nowrap lg:gap-3 lg:rounded-full">
        <div
          className="pointer-events-none absolute -top-10 left-1/4 h-20 w-1/2 rounded-full bg-[#C08552]/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute left-6 right-6 top-0 h-px bg-gradient-to-r from-transparent via-[#FFF8F0]/45 to-transparent"
          aria-hidden="true"
        />

        <button
          ref={menuButton}
          type="button"
          aria-controls="dashboard-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="relative z-10 flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-medium text-[#e8c9ad] lg:hidden"
        >
          {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          {menuOpen ? "Close menu" : "Menu"}
        </button>
        <nav
          id="dashboard-navigation"
          aria-label="Main navigation"
          className={`relative z-10 order-last w-full grid-cols-2 gap-1 border-t border-white/20 px-1 pt-2 sm:grid-cols-3 lg:order-none lg:flex lg:w-auto lg:min-w-0 lg:gap-1.5 lg:border-0 lg:py-0.5 ${menuOpen ? "grid" : "hidden"}`}
          onMouseLeave={() => setHoveredTab(null)}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isHovered = hoveredTab === item.id;

            return (
              <a
                key={item.id}
                href={item.href}
                onMouseEnter={() => setHoveredTab(item.id)}
                onClick={(event) => handleScroll(event, item.href)}
                className="group relative flex min-h-11 shrink-0 select-none items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-medium text-[#E8C9AD]/90 transition-colors duration-200 hover:text-[#E8C9AD] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E8C9AD] sm:gap-2 sm:px-3 sm:text-sm motion-reduce:transition-none"
              >
                {isHovered && !shouldReduceMotion && (
                  <motion.span
                    layoutId="nav-hover-pill"
                    className="absolute inset-0 rounded-xl border border-[#E8C9AD]/25 bg-[#E8C9AD]/10"
                    initial={false}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    aria-hidden="true"
                  />
                )}

                <Icon
                  className={`relative z-10 h-3.5 w-3.5 transition-colors duration-200 sm:h-4 sm:w-4 ${isHovered ? "text-[#C08552]" : "text-[#E8C9AD]/75"}`}
                  aria-hidden="true"
                />
                <span className="relative z-10 whitespace-nowrap tracking-wide">{item.label}</span>
                {item.badge && (
                  <span className="relative z-10 ml-0.5 rounded-md border border-[#C08552]/45 bg-[#C08552]/20 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-[#E8C9AD]">
                    {item.badge}
                  </span>
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2 pr-1 sm:gap-3 sm:pr-2">
          <div className="hidden items-center gap-2 rounded-full border border-[#C08552]/45 bg-[#4B2E2B]/35 px-3 py-1 xl:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C08552]" aria-hidden="true" />
            <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-[#E8C9AD]/90">
              Available
            </span>
          </div>

          <a
            href="#hero"
            onClick={(event) => handleScroll(event, "#hero")}
            className="group flex items-center gap-1.5 rounded-xl border border-[#E8C9AD]/30 bg-[#E8C9AD]/10 px-3 py-2 text-[#E8C9AD] transition-colors duration-200 hover:border-[#C08552] hover:bg-[#C08552]/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C9AD] sm:px-4 motion-reduce:transition-none"
          >
            <span className="flex items-center gap-0.5 text-sm font-extrabold tracking-widest sm:text-base">
              FIO<span className="text-[#C08552]">.</span>
            </span>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-[#E8C9AD]/75 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#C08552] motion-reduce:transform-none motion-reduce:transition-none"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </motion.header>
  );
}
