import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "../components/Reveal";
import Eyebrow from "../components/Eyebrow";
import { values, aboutStudioImage, industries } from "../lib/data";

export const metadata: Metadata = {
  title: "About — FIDATO",
  description:
    "Architecture in light, emotion in form. High-end lighting solutions for discerning clients who demand nothing but the best.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main>
      <section className="mx-auto max-w-[1440px] px-6 pt-36 pb-16 sm:px-10 lg:px-14 lg:pt-[204px] lg:pb-[100px]">
        <Eyebrow className="mb-8">At Fidato</Eyebrow>
        <h1 className="m-0 max-w-[20ch] font-serif text-[clamp(44px,5vw,76px)] leading-[1.1] font-light text-pretty">
          We believe lighting is more than illumination.
        </h1>
      </section>

      <section className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-12 px-6 pb-28 sm:px-10 lg:grid-cols-2 lg:gap-24 lg:px-14 lg:pb-[140px]">
        <Reveal className="group overflow-hidden bg-[#101010]">
          <Image
            src={aboutStudioImage.src}
            alt={aboutStudioImage.alt}
            width={1074}
            height={1200}
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="block h-[440px] w-full object-cover transition-transform duration-[1100ms] ease-luxe group-hover:scale-[1.05] lg:h-[680px]"
          />
        </Reveal>

        <div className="lg:pt-6">
          <Reveal>
            <p className="m-0 mb-8 text-base leading-[1.9] font-light text-pretty text-[#333333]">
              It is architecture in light, emotion in form. We exist to provide high-end lighting
              solutions for discerning clients who demand nothing but the best.
            </p>
            <p className="m-0 mb-8 text-base leading-[1.9] font-light text-pretty text-[#555555]">
              From sleek LED fittings to bespoke fixture systems, our extensive range offers
              variety in size, shape, colour and style — while always aligning with one
              uncompromising goal: to define space, elevate mood and reflect craftsmanship.
            </p>
            <p className="m-0 mb-14 text-base leading-[1.9] font-light text-pretty text-[#555555]">
              Our promise is simple yet profound: to be the preferred solution for unique, custom
              lighting designs that truly illuminate the essence of your environment.
            </p>
          </Reveal>

          <Reveal stagger className="border-t border-ink">
            {values.map((v) => (
              <div key={v.num} className="border-b border-hairline py-7">
                <div className="mb-3 flex items-baseline gap-[18px]">
                  <span className="text-[11px] tracking-[0.2em] text-faint">{v.num}</span>
                  <span className="font-serif text-2xl">{v.title}</span>
                </div>
                <p className="m-0 text-[13.5px] leading-[1.7] font-light text-pretty text-[#666666]">
                  {v.body}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Industries we serve — from the FIDATO catalogue */}
      <section className="border-t border-hairline">
        <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-14 lg:py-[140px]">
          <Reveal className="mb-14 flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="m-0 font-serif text-[34px] font-normal">Industry we serve</h2>
            <span className="text-xs tracking-[0.22em] text-muted uppercase">
              Lighting the Extraordinary
            </span>
          </Reveal>
          <Reveal stagger className="grid grid-cols-1 gap-x-16 sm:grid-cols-2">
            {industries.map((name, i) => (
              <div
                key={name}
                className="flex items-baseline gap-[18px] border-b border-hairline py-6"
              >
                <span className="text-[11px] tracking-[0.2em] text-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-serif text-2xl font-light">{name}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </main>
  );
}
