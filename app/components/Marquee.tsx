"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../lib/gsap";
import { marqueeNames } from "../lib/data";

/**
 * Infinite series marquee — GSAP-driven so hover eases the belt to a stop
 * instead of hard-pausing, then eases it back up to speed.
 */
export default function Marquee() {
  const wrap = useRef<HTMLDivElement>(null);
  const belt = useRef<HTMLDivElement>(null);
  const tween = useRef<gsap.core.Tween | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        tween.current = gsap.to(belt.current, {
          xPercent: -50,
          duration: 40,
          ease: "none",
          repeat: -1,
        });
      });
    },
    { scope: wrap }
  );

  const setSpeed = (v: number) => {
    if (tween.current) gsap.to(tween.current, { timeScale: v, duration: 0.8, ease: "power2.out" });
  };

  return (
    <section
      ref={wrap}
      aria-label="Product series"
      className="overflow-hidden border-y border-hairline py-11 whitespace-nowrap"
      onMouseEnter={() => setSpeed(0)}
      onMouseLeave={() => setSpeed(1)}
    >
      <div ref={belt} className="inline-flex items-baseline will-change-transform">
        {[...marqueeNames, ...marqueeNames].map((name, i) => (
          <span key={i} className="inline-flex items-baseline gap-[72px] pl-[72px]">
            <span className="font-serif text-[56px] font-light text-[#d9d9d6]">{name}</span>
            <span className="inline-block size-[5px] self-center rounded-full bg-accent" />
          </span>
        ))}
      </div>
    </section>
  );
}
