import Image from "next/image";
import Link from "next/link";
import Hero from "./components/home/Hero";
import MagneticBand from "./components/home/MagneticBand";
import Marquee from "./components/Marquee";
import Reveal from "./components/Reveal";
import Magnetic from "./components/Magnetic";
import CountUp from "./components/CountUp";
import { featured, spaces, values, bespokeImage, stats } from "./lib/data";

export default function HomePage() {
  return (
    <main>
      <Hero />

      {/* Statement */}
      <Reveal className="mx-auto max-w-[1440px] px-6 pt-28 pb-24 text-center sm:px-10 lg:px-14 lg:pt-[180px] lg:pb-40">
        <div className="mb-10 text-[11px] tracking-[0.32em] text-muted uppercase">
          Fidato — Italian for &ldquo;trusted&rdquo;
        </div>
        <p className="m-auto max-w-[26ch] font-serif text-[clamp(32px,3.4vw,52px)] leading-[1.28] font-light text-pretty">
          Lighting is more than illumination, it is emotion in form, made for those who demand
          nothing but the best.
        </p>
      </Reveal>

      {/* Stats */}
      <section className="border-t border-b border-hairline">
        <Reveal
          stagger
          className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 py-20 sm:grid-cols-3 sm:px-10 lg:px-14 lg:py-28"
        >
          {stats.map((s) => (
            <div key={s.label} className="text-center sm:border-l sm:border-hairline sm:first:border-l-0">
              <div className="font-serif text-[clamp(48px,6vw,80px)] leading-none font-light text-ink">
                <CountUp to={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-4 text-[13px] tracking-[0.1em] text-muted uppercase">
                {s.label}
              </div>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Featured series */}
      <section className="mx-auto max-w-[1440px] px-6 pb-24 sm:px-10 lg:px-14 lg:pb-40">
        <Reveal className="mb-14 flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="m-0 font-serif text-[34px] font-normal">Selected series</h2>
          <Link
            href="/products"
            className="border-b border-[#d8d8d8] pb-1.5 text-xs tracking-[0.22em] text-ink uppercase transition-[border-color] duration-250 hover:border-accent"
          >
            View all — 10 series
          </Link>
        </Reveal>
        <Reveal stagger className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((item) => (
            <Link key={item.num} href="/products" className="group block">
              <div className="overflow-hidden bg-[#101010]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={1200}
                  height={1300}
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                  className="block h-[380px] w-full object-cover transition-transform duration-[1100ms] ease-luxe group-hover:scale-[1.06] lg:h-[460px]"
                />
              </div>
              <div className="mt-6 flex items-baseline gap-4">
                <span className="text-[11px] tracking-[0.2em] text-faint">{item.num}</span>
                <span className="text-sm font-medium tracking-[0.16em] uppercase">{item.name}</span>
              </div>
            </Link>
          ))}
        </Reveal>
      </section>

      <Marquee />

      {/* Spaces / applications */}
      <section className="mx-auto max-w-[1440px] px-6 pt-24 pb-24 sm:px-10 lg:px-14 lg:pt-[150px] lg:pb-40">
        <Reveal className="mb-14 flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="m-0 font-serif text-[34px] font-normal">Light for every space</h2>
          <span className="text-xs tracking-[0.22em] text-muted uppercase">Applications</span>
        </Reveal>
        <Reveal stagger className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {spaces.map((s) => (
            <div key={s.name} className="group">
              <div className="overflow-hidden bg-[#101010]">
                <Image
                  src={s.src}
                  alt={s.alt}
                  width={1000}
                  height={1250}
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
                  className="block h-[380px] w-full object-cover transition-transform duration-[1100ms] ease-luxe group-hover:scale-[1.06]"
                />
              </div>
              <div className="mt-5">
                <div className="mb-2 text-[13px] font-medium tracking-[0.18em] uppercase">
                  {s.name}
                </div>
                <div className="text-[13px] leading-[1.6] font-light text-muted">{s.desc}</div>
              </div>
            </div>
          ))}
        </Reveal>
      </section>

      <MagneticBand />

      {/* Philosophy */}
      <section className="border-t border-hairline">
        <Reveal
          stagger
          className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 py-24 sm:px-10 md:grid-cols-3 md:gap-16 lg:px-14 lg:py-[140px]"
        >
          {values.map((v) => (
            <div key={v.num} className="border-t border-ink pt-8">
              <div className="mb-5 text-[11px] tracking-[0.28em] text-muted">{v.num}</div>
              <h3 className="m-0 mb-4 font-serif text-[30px] font-normal">{v.title}</h3>
              <p className="m-0 text-[14.5px] leading-[1.75] font-light text-pretty text-[#555555]">
                {v.body}
              </p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Bespoke band */}
      <section className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-6 pb-28 sm:px-10 lg:grid-cols-[1.1fr_1fr] lg:gap-24 lg:px-14 lg:pb-[180px]">
        <Reveal className="group overflow-hidden bg-[#101010]">
          <Image
            src={bespokeImage.src}
            alt={bespokeImage.alt}
            width={1300}
            height={1300}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="block h-[420px] w-full object-cover transition-transform duration-[1100ms] ease-luxe group-hover:scale-[1.05] lg:h-[620px]"
          />
        </Reveal>
        <Reveal>
          <div className="mb-8 text-[11px] tracking-[0.32em] text-muted uppercase">Bespoke</div>
          <h2 className="m-0 mb-7 font-serif text-[clamp(36px,3.2vw,48px)] leading-[1.15] font-light text-pretty">
            Custom fixtures, engineered to your vision.
          </h2>
          <p className="m-0 mb-11 max-w-[44ch] text-[15px] leading-[1.8] font-light text-pretty text-[#555555]">
            From sleek LED fittings to bespoke fixture systems, we design for visionaries
            architects, designers and clients who see beyond the ordinary.
          </p>
          <Magnetic>
            <Link
              href="/contact"
              className="inline-block bg-ink px-10 py-[18px] text-xs tracking-[0.22em] text-white uppercase transition-colors duration-250 hover:bg-accent-dark"
            >
              Start a project
            </Link>
          </Magnetic>
        </Reveal>
      </section>
    </main>
  );
}
