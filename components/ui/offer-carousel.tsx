"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Tag } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Offer {
  id: string | number;
  imageSrc?: string;
  imageAlt: string;
  tag: string;
  title: string;
  description: string;
  brandLogoSrc?: string;
  brandName: string;
  promoCode?: string;
  href: string;
}

export function OfferCard({ offer }: { offer: Offer }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.a
      href={offer.href}
      className="group/card isolate flex w-[min(300px,85%)] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-white bg-card shadow-sm focus-visible:rounded-2xl! focus-visible:outline-[3px] focus-visible:-outline-offset-[3px]! focus-visible:outline-white!"
      whileHover={reducedMotion ? undefined : { y: -8 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="relative grid aspect-video place-items-center">
        {offer.imageSrc ? (
          <Image
            src={offer.imageSrc}
            alt={offer.imageAlt}
            fill
            sizes="300px"
            draggable={false}
            className="object-cover"
          />
        ) : (
          <span aria-hidden="true" className="grid size-full place-items-center bg-[#4b2e2b] bg-[radial-gradient(ellipse_at_top_right,#a86f50,transparent_75%)] px-6 text-center text-xl font-semibold tracking-tight text-[#fff8f0]">
            {offer.title}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Tag className="size-4 text-primary" aria-hidden="true" />
            {offer.tag}
          </div>
          <h3 className="text-xl leading-tight font-bold text-card-foreground">{offer.title}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">{offer.description}</p>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-white pt-3">
          <div className="flex items-center gap-3">
            {offer.brandLogoSrc && (
              <Image src={offer.brandLogoSrc} alt="" width={32} height={32} className="size-8 rounded-full bg-muted object-cover" />
            )}
            <div>
              <p className="text-xs font-semibold text-card-foreground">{offer.brandName}</p>
              {offer.promoCode && <p className="text-xs text-muted-foreground">{offer.promoCode}</p>}
            </div>
          </div>
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground group-hover/card:bg-primary group-hover/card:text-primary-foreground motion-safe:transition-transform motion-safe:group-hover/card:-rotate-45">
            <ArrowRight className="size-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </motion.a>
  );
}

export interface OfferCarouselProps extends React.ComponentPropsWithRef<"div"> {
  offers: Offer[];
}

export function OfferCarousel({ offers, className, ...props }: OfferCarouselProps) {
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);
  const trackId = React.useId();
  const reducedMotion = useReducedMotion();
  const [edges, setEdges] = React.useState({ start: true, end: false });

  const updateEdges = React.useCallback(() => {
    const track = scrollContainerRef.current;
    if (!track) return;
    const start = track.scrollLeft <= 1;
    const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
    setEdges((previous) => previous.start === start && previous.end === end ? previous : { start, end });
  }, []);

  React.useEffect(() => {
    const track = scrollContainerRef.current;
    if (!track) return;
    const resize = new ResizeObserver(updateEdges);
    resize.observe(track);
    return () => resize.disconnect();
  }, [offers.length, updateEdges]);

  function scroll(direction: number) {
    const track = scrollContainerRef.current;
    if (!track) return;
    track.scrollBy({
      left: direction * track.clientWidth * 0.8,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  }

  const controlClass = "absolute top-1/2 z-10 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white bg-background/95 text-foreground shadow-sm hover:bg-secondary focus-visible:outline-2 disabled:cursor-default disabled:opacity-35";

  return (
    <div className={cn("relative w-full px-5 sm:px-6", className)} {...props}>
      <button type="button" aria-label="Previous projects" aria-controls={trackId} disabled={edges.start} onClick={() => scroll(-1)} className={cn(controlClass, "left-0")}>
        <ChevronLeft className="size-5" aria-hidden="true" />
      </button>

      <div id={trackId} ref={scrollContainerRef} onScroll={updateEdges} className="flex snap-x snap-mandatory gap-4 overflow-x-auto pt-3 pb-4 [scrollbar-width:none] sm:gap-6 [&::-webkit-scrollbar]:hidden">
        {offers.map((offer) => <OfferCard key={offer.id} offer={offer} />)}
      </div>

      <button type="button" aria-label="Next projects" aria-controls={trackId} disabled={edges.end} onClick={() => scroll(1)} className={cn(controlClass, "right-0")}>
        <ChevronRight className="size-5" aria-hidden="true" />
      </button>
    </div>
  );
}
