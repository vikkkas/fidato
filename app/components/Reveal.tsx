"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../lib/gsap";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Animate direct children with a stagger instead of the wrapper itself. */
  stagger?: boolean;
  /** Seconds between staggered children. */
  staggerEach?: number;
  delay?: number;
  y?: number;
};

/**
 * GSAP scroll reveal — replaces the prototype's IntersectionObserver fade-up.
 * Initial states are set from JS only, so content stays visible without JS
 * and under prefers-reduced-motion.
 */
export default function Reveal({
  children,
  className,
  stagger = false,
  staggerEach = 0.12,
  delay = 0,
  y = 32,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targets = stagger ? Array.from(el.children) : el;
        // Already in view (e.g. above the fold on load): don't hide it.
        if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
        gsap.fromTo(
          targets,
          { autoAlpha: 0, y },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.1,
            delay,
            ease: "luxe",
            stagger: stagger ? staggerEach : 0,
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
