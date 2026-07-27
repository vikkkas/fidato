"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../lib/gsap";

type CountUpProps = {
  to: number;
  suffix?: string;
  duration?: number;
  className?: string;
};

/**
 * Animated count-up, triggered once on scroll like Reveal. Falls back to the
 * static final number under prefers-reduced-motion or before JS runs.
 */
export default function CountUp({ to, suffix = "", duration = 1.8, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const counter = { value: 0 };
        gsap.to(counter, {
          value: to,
          duration,
          ease: "luxe",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = Math.round(counter.value).toLocaleString("en-IN") + suffix;
          },
        });
      });
    },
    { scope: ref }
  );

  return (
    <span ref={ref} className={className}>
      {to.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}
