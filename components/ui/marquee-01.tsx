"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface Testimonial {
  name: string;
  text: string;
}

function ReviewRow({
  reviews,
  reverse = false,
  paused,
}: {
  reviews: readonly Testimonial[];
  reverse?: boolean;
  paused: boolean;
}) {
  return (
    <div className="group overflow-hidden motion-reduce:overflow-x-auto">
      <div
        className="marquee-track flex w-max group-hover:[animation-play-state:paused]!"
        style={{
          animationDuration: `${reviews.length * 5}s`,
          animationDirection: reverse ? "reverse" : "normal",
          animationPlayState: paused ? "paused" : undefined,
        }}
      >
        {[false, true].map((duplicate) => (
          <ul
            key={String(duplicate)}
            aria-hidden={duplicate || undefined}
            className={`flex shrink-0 gap-3 pr-3 ${duplicate ? "motion-reduce:hidden" : ""}`}
          >
            {reviews.map(({ name, text }) => (
              <li key={name} className="w-64 shrink-0 rounded-xl border border-white bg-white/70 p-4 sm:w-72">
                <div className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-amber-100/70 text-xs font-semibold">
                    {name.split(" ").slice(0, 2).map((part) => part[0]).join("")}
                  </span>
                  <h3 className="text-sm font-semibold leading-snug">{name}</h3>
                </div>
                <blockquote className="mt-2 text-sm leading-relaxed text-[#6d554a]">
                  <p>{text}</p>
                </blockquote>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function Testimonials({ testimonials }: { testimonials: readonly Testimonial[] }) {
  const [paused, setPaused] = useState(false);
  const midpoint = Math.ceil(testimonials.length / 2);

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="px-4 pt-4 pb-7 text-[#4b2e2b] md:px-6 md:pt-6 md:pb-9">
      <div className="mx-auto max-w-6xl">
        <h2 id="testimonials-heading" className="text-center text-[clamp(2rem,4vw,3.5rem)] font-semibold tracking-tight max-[767px]:text-[clamp(1.65rem,8vw,2.35rem)]">
          Read what are people saying
        </h2>

        <div id="testimonial-cards" className="mt-7 flex flex-col gap-3 [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)] motion-reduce:[mask-image:none]">
          <ReviewRow reviews={testimonials.slice(0, midpoint)} paused={paused} />
          <ReviewRow reviews={testimonials.slice(midpoint)} reverse paused={paused} />
        </div>

        <div className="mt-5 flex justify-center motion-reduce:hidden">
          <Button type="button" variant="outline" aria-controls="testimonial-cards" onClick={() => setPaused(!paused)} className="cursor-pointer rounded-full border-white bg-white/65 px-4 text-[#4b2e2b] hover:bg-white focus-visible:rounded-full!">
            {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
            {paused ? "Resume" : "Pause"}
          </Button>
        </div>
      </div>
    </section>
  );
}
