"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap } from "../../lib/gsap";
import { featureMagneticImage } from "../../lib/data";
import Magnetic from "../Magnetic";

/**
 * "Magnetic series" band — pinned and scrubbed on desktop: a track line
 * draws across, spots snap onto it, copy rises and the photo wipes in.
 * On small screens / reduced motion it degrades to a simple reveal.
 */
export default function MagneticBand() {
  const root = useRef<HTMLElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const imgWrap = useRef<HTMLDivElement>(null);
  const imgInner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const dots = gsap.utils.toArray<HTMLElement>("[data-track-dot]", root.current!);
      const copyEls = Array.from(copy.current?.children ?? []);

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "+=110%",
              pin: true,
              scrub: 0.6,
            },
          });
          tl.fromTo(line.current, { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "luxe" }, 0)
            .fromTo(
              dots,
              { autoAlpha: 0, scale: 0.2 },
              { autoAlpha: 1, scale: 1, duration: 0.12, stagger: 0.1, ease: "power2.out" },
              0.12
            )
            .fromTo(
              copyEls,
              { autoAlpha: 0, y: 44 },
              { autoAlpha: 1, y: 0, duration: 0.34, stagger: 0.07, ease: "luxe" },
              0.1
            )
            .fromTo(
              imgWrap.current,
              { clipPath: "inset(0% 100% 0% 0%)" },
              { clipPath: "inset(0% 0% 0% 0%)", duration: 0.5, ease: "luxe" },
              0.2
            )
            .fromTo(
              imgInner.current,
              { scale: 1.18 },
              { scale: 1, duration: 0.62, ease: "luxe" },
              0.2
            )
            // breathing room at the end of the pin
            .to({}, { duration: 0.15 });
        }
      );

      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          [copy.current, imgWrap.current],
          { autoAlpha: 0, y: 32 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.1,
            stagger: 0.12,
            ease: "luxe",
            scrollTrigger: { trigger: root.current, start: "top 80%", once: true },
          }
        );
        gsap.fromTo(
          line.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.4,
            ease: "luxe",
            scrollTrigger: { trigger: root.current, start: "top 80%", once: true },
          }
        );
        gsap.set(dots, { autoAlpha: 1 });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="overflow-hidden bg-coal text-white">
      <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:min-h-screen lg:px-14 lg:py-0">
        <div className="grid items-center gap-12 lg:min-h-screen lg:grid-cols-[1fr_1.3fr] lg:gap-24">
          <div className="pt-4 lg:pt-0">
            {/* Track metaphor: line + snapped spots */}
            <div className="relative mb-12 h-px w-full">
              <div ref={line} className="absolute inset-0 origin-left bg-[#2c2c2c]" />
              {[18, 46, 74].map((left) => (
                <span
                  key={left}
                  data-track-dot
                  className="absolute top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-accent"
                  style={{ left: `${left}%` }}
                />
              ))}
            </div>

            <div ref={copy}>
              <div className="mb-8 flex items-center gap-3 text-[11px] tracking-[0.32em] text-[#7f7f7f] uppercase">
                <span className="pulse-dot inline-block size-1.5 rounded-full bg-accent" />
                <span>Magnetic series</span>
              </div>
              <h2 className="m-0 mb-7 font-serif text-[clamp(36px,3.4vw,52px)] leading-[1.12] font-light text-pretty">
                One track. Infinite configurations.
              </h2>
              <p className="m-0 mb-11 max-w-[42ch] text-[15px] leading-[1.8] font-light text-pretty text-[#a8a8a8]">
                From the 35mm magnetic track to the 5mm ultra slim and flexi belt series — spots,
                linear modules and pendants snap anywhere along the line, and move as your space
                evolves.
              </p>
              <Magnetic>
                <Link
                  href="/products"
                  className="inline-block border border-[#3a3a3a] px-10 py-[17px] text-xs tracking-[0.22em] text-white uppercase transition-colors duration-300 hover:border-accent hover:text-accent"
                >
                  Explore the series
                </Link>
              </Magnetic>
            </div>
          </div>

          <div ref={imgWrap} className="overflow-hidden">
            <div ref={imgInner} className="will-change-transform">
              <Image
                src={featureMagneticImage.src}
                alt={featureMagneticImage.alt}
                width={1600}
                height={1240}
                sizes="(min-width: 1024px) 56vw, 100vw"
                className="block h-[380px] w-full object-cover sm:h-[480px] lg:h-[560px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
