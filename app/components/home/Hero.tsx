"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import { gsap } from "../../lib/gsap";
import { heroSlides } from "../../lib/data";
import Magnetic from "../Magnetic";

const EASE_LUXE = [0.22, 1, 0.36, 1] as const;
const SLIDE_DURATION_MS = 6500;

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const parallax = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [slide, setSlide] = useState(0);

  // Mouse-move parallax layer (subtle drift toward the cursor)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20, mass: 0.8 });
  const sy = useSpring(my, { stiffness: 60, damping: 20, mass: 0.8 });

  const onPointerMove = (e: React.PointerEvent) => {
    if (reduced || e.pointerType !== "mouse" || !root.current) return;
    const r = root.current.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 20);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 12);
  };

  // Auto-advance the slideshow. Paused entirely under reduced motion so the
  // first slide just sits still rather than cross-fading forever.
  useEffect(() => {
    if (reduced || heroSlides.length < 2) return;
    const id = setInterval(() => {
      setSlide((s) => (s + 1) % heroSlides.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(id);
  }, [reduced]);

  // Scroll parallax: the image drifts slower than the page scroll.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(parallax.current, {
          yPercent: 16,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    },
    { scope: root }
  );

  const words = "Architecture in light.".split(" ");

  return (
    <section
      ref={root}
      onPointerMove={onPointerMove}
      className="relative h-screen min-h-[620px] overflow-hidden bg-coal"
    >
      <div ref={parallax} className="absolute inset-0 will-change-transform">
        <motion.div style={{ x: sx, y: sy }} className="absolute -inset-[2%]">
          <AnimatePresence initial={false}>
            <motion.div
              key={slide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.4, ease: EASE_LUXE }}
              className="absolute inset-0"
            >
              <div className="hero-zoom absolute inset-0">
                <Image
                  src={heroSlides[slide].src}
                  alt={heroSlides[slide].alt}
                  fill
                  priority={slide === 0}
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

      {heroSlides.length > 1 && (
        <div className="absolute top-28 right-6 z-10 flex gap-2 sm:top-32 sm:right-10 lg:right-14">
          {heroSlides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              aria-label={`Show slide ${i + 1}`}
              aria-current={i === slide}
              onClick={() => setSlide(i)}
              className="group relative h-1 w-8 cursor-pointer overflow-hidden rounded-full bg-white/30 transition-colors duration-300 hover:bg-white/50"
            >
              {i === slide && (
                <motion.span
                  layoutId="hero-slide-active"
                  className="absolute inset-0 rounded-full bg-white"
                  transition={{ duration: 0.5, ease: EASE_LUXE }}
                />
              )}
            </button>
          ))}
        </div>
      )}

      <div className="pointer-events-none absolute inset-x-6 bottom-32 text-white sm:inset-x-10 sm:bottom-[72px] lg:inset-x-14">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: EASE_LUXE }}
          className="mb-5 flex items-center gap-3 text-[11px] font-medium tracking-[0.32em] uppercase"
        >
          <span className="pulse-dot inline-block size-1.5 rounded-full bg-accent" />
          <span>High-end lighting solutions</span>
        </motion.div>

        <h1 className="m-0 max-w-[12ch] font-serif text-[clamp(56px,7vw,104px)] leading-[1.02] font-light tracking-[0.01em]">
          {words.map((word, i) => (
            <span key={i}>
              <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span
                  initial={reduced ? false : { y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.25 + i * 0.09, ease: EASE_LUXE }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              </span>
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </h1>
      </div>

      <motion.div
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.9 }}
        className="absolute bottom-12 left-6 sm:left-auto sm:right-10 sm:bottom-[72px] lg:right-14"
      >
        <Magnetic>
          <Link
            href="/products"
            className="border-b border-white/60 pb-2 text-xs tracking-[0.22em] text-white uppercase transition-[border-color] duration-250 hover:border-accent"
          >
            Explore the collection
          </Link>
        </Magnetic>
      </motion.div>
    </section>
  );
}
