"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

interface HomePageProps {
  onGoProducts: () => void;
  onGoContact: () => void;
}

const featured = [
  { num: "07", name: "Magnetic Track 35mm", src: "/gen/cat-7.png" },
  { num: "05", name: "Linear Light", src: "/gen/cat-5.png" },
  { num: "03", name: "Downlighter", src: "/gen/cat-3.png" },
];

const values = [
  { num: "01", title: "Trust", body: "Each fixture is engineered for performance, reliability and durability — so the light you invest in endures." },
  { num: "02", title: "Precision", body: "Every design decision, from lens to finish, is made with intention and exactitude." },
  { num: "03", title: "Creativity", body: "We design for visionaries — architects, designers and clients who see beyond the ordinary." },
];

const spaces = [
  { name: "Residential", desc: "Warmth and intimacy for the spaces you live in.", src: "/gen/app-1.png" },
  { name: "Retail", desc: "Precision accents that make product the hero.", src: "/gen/app-2.png" },
  { name: "Hospitality", desc: "Layered, atmospheric light that sets the mood.", src: "/gen/app-3.png" },
  { name: "Workspace", desc: "Clean, glare-free light for focus and clarity.", src: "/gen/app-4.png" },
];

const catalogueNames = [
  "Spot & Track Light", "Movable Light", "Downlighter", "COB Light", "Linear Light",
  "Surface Light", "Magnetic Track 35mm", "Magnetic Ultra Slim 5mm", "Application Light", "LED Strip & Drivers",
];
const marqueeItems = [...catalogueNames, ...catalogueNames];

function useReveal(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(32px)";
    el.style.transition = "opacity 0.9s ease, transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)";
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
        obs.disconnect();
      }
    }, { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref]);
}

function Reveal({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);
  return <div ref={ref} style={style}>{children}</div>;
}

export default function HomePage({ onGoProducts, onGoContact }: HomePageProps) {
  return (
    <main className="fade-up">

      {/* Hero — full-viewport with ken burns zoom */}
      <section style={{ position: "relative", height: "100vh", minHeight: 620, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, animation: "heroZoom 24s ease-in-out infinite alternate" }}>
          <Image src="/gen/hero-home.png" alt="Hero interior" fill style={{ objectFit: "cover" }} priority />
        </div>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 45%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", left: 56, right: 56, bottom: 72, color: "#ffffff", pointerEvents: "none" }}>
          <div style={{ fontSize: 11, letterSpacing: "0.32em", textTransform: "uppercase", fontWeight: 500, marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#A2C037", display: "inline-block", animation: "pulseDot 3s ease-in-out infinite" }} />
            <span>High-end lighting solutions</span>
          </div>
          <h1 style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 300, fontSize: "clamp(56px, 7vw, 104px)", lineHeight: 1.02, margin: 0, letterSpacing: "0.01em", maxWidth: "12ch" }}>
            Architecture in light.
          </h1>
        </div>
        <button
          onClick={onGoProducts}
          style={{ position: "absolute", right: 56, bottom: 72, cursor: "pointer", background: "none", border: "none", color: "#ffffff", fontSize: 12, letterSpacing: "0.22em", textTransform: "uppercase", borderBottom: "1px solid rgba(255,255,255,0.6)", paddingBottom: 8, transition: "border-color 0.25s", fontFamily: "var(--font-jost), sans-serif" }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderBottomColor = "#A2C037"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderBottomColor = "rgba(255,255,255,0.6)"; }}
        >
          Explore the collection
        </button>
      </section>

      {/* Statement */}
      <Reveal style={{ maxWidth: 1440, margin: "0 auto", padding: "180px 56px 160px", textAlign: "center" }}>
        <div style={{ fontSize: 11, letterSpacing: "0.32em", textTransform: "uppercase", color: "#8a8a8a", marginBottom: 40 }}>
          Fidato — Italian for &ldquo;trusted&rdquo;
        </div>
        <p style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 300, fontSize: "clamp(32px, 3.4vw, 52px)", lineHeight: 1.28, margin: "0 auto", maxWidth: "26ch" }}>
          Lighting is more than illumination — it is emotion in form, made for those who demand nothing but the best.
        </p>
      </Reveal>

      {/* Featured series */}
      <Reveal style={{ maxWidth: 1440, margin: "0 auto", padding: "0 56px 160px" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 56 }}>
          <h2 style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 400, fontSize: 34, margin: 0 }}>Selected series</h2>
          <button onClick={onGoProducts} style={{ cursor: "pointer", background: "none", border: "none", padding: 0, fontSize: 12, letterSpacing: "0.22em", textTransform: "uppercase", color: "#111111", borderBottom: "1px solid #d8d8d8", paddingBottom: 6, transition: "border-color 0.25s", fontFamily: "var(--font-jost), sans-serif" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderBottomColor = "#A2C037"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderBottomColor = "#d8d8d8"; }}>
            View all — 10 series
          </button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 40 }}>
          {featured.map((item) => (
            <button key={item.num} onClick={onGoProducts} style={{ cursor: "pointer", display: "block", background: "none", border: "none", padding: 0, textAlign: "left" }}>
              <div style={{ overflow: "hidden", background: "#101010" }}>
                <div style={{ transition: "transform 1.1s cubic-bezier(0.22, 1, 0.36, 1)" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1.06)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}>
                  <Image src={item.src} alt={item.name} width={600} height={460} style={{ width: "100%", height: 460, objectFit: "cover", display: "block" }} />
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginTop: 24 }}>
                <span style={{ fontSize: 11, letterSpacing: "0.2em", color: "#b0b0b0" }}>{item.num}</span>
                <span style={{ fontSize: 14, letterSpacing: "0.16em", textTransform: "uppercase", fontWeight: 500 }}>{item.name}</span>
              </div>
            </button>
          ))}
        </div>
      </Reveal>

      {/* Marquee */}
      <section style={{ overflow: "hidden", borderTop: "1px solid #ececec", borderBottom: "1px solid #ececec", padding: "44px 0", whiteSpace: "nowrap" }}>
        <div style={{ display: "inline-flex", alignItems: "baseline", gap: 72, animation: "marquee 40s linear infinite", paddingRight: 72 }}>
          {marqueeItems.map((name, i) => (
            <span key={i} style={{ display: "inline-flex", alignItems: "baseline", gap: 72 }}>
              <span style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 300, fontSize: 56, color: "#d9d9d6" }}>{name}</span>
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#A2C037", display: "inline-block", alignSelf: "center" }} />
            </span>
          ))}
        </div>
      </section>

      {/* Spaces / applications */}
      <Reveal style={{ maxWidth: 1440, margin: "0 auto", padding: "150px 56px 160px" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 56 }}>
          <h2 style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 400, fontSize: 34, margin: 0 }}>Light for every space</h2>
          <span style={{ fontSize: 12, letterSpacing: "0.22em", textTransform: "uppercase", color: "#8a8a8a" }}>Applications</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 32 }}>
          {spaces.map((s) => (
            <div key={s.name}>
              <div style={{ overflow: "hidden", background: "#101010" }}>
                <div style={{ transition: "transform 1.1s cubic-bezier(0.22, 1, 0.36, 1)" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1.06)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}>
                  <Image src={s.src} alt={s.name} width={400} height={380} style={{ width: "100%", height: 380, objectFit: "cover", display: "block" }} />
                </div>
              </div>
              <div style={{ marginTop: 20 }}>
                <div style={{ fontSize: 13, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 500, marginBottom: 8 }}>{s.name}</div>
                <div style={{ fontSize: 13, fontWeight: 300, lineHeight: 1.6, color: "#8a8a8a" }}>{s.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Magnetic feature band */}
      <section style={{ background: "#0d0d0d", color: "#ffffff" }}>
        <div style={{ maxWidth: 1440, margin: "0 auto", padding: "150px 56px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr", gap: 96, alignItems: "center" }}>
            <Reveal>
              <div style={{ fontSize: 11, letterSpacing: "0.32em", textTransform: "uppercase", color: "#7f7f7f", marginBottom: 32, display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#A2C037", display: "inline-block", animation: "pulseDot 3s ease-in-out infinite" }} />
                <span>Magnetic series</span>
              </div>
              <h2 style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 300, fontSize: "clamp(36px, 3.4vw, 52px)", lineHeight: 1.12, margin: "0 0 28px" }}>
                One track. Infinite configurations.
              </h2>
              <p style={{ fontSize: 15, fontWeight: 300, lineHeight: 1.8, color: "#a8a8a8", margin: "0 0 44px", maxWidth: "42ch" }}>
                From the 35mm magnetic track to the 5mm ultra slim and flexi belt series — spots, linear modules and pendants snap anywhere along the line, and move as your space evolves.
              </p>
              <button onClick={onGoProducts} style={{ cursor: "pointer", background: "none", fontSize: 12, letterSpacing: "0.22em", textTransform: "uppercase", color: "#ffffff", border: "1px solid #3a3a3a", padding: "17px 40px", transition: "border-color 0.3s, color 0.3s", fontFamily: "var(--font-jost), sans-serif" }}
                onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "#A2C037"; el.style.color = "#A2C037"; }}
                onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "#3a3a3a"; el.style.color = "#ffffff"; }}>
                Explore the series
              </button>
            </Reveal>
            <div style={{ overflow: "hidden" }}>
              <div style={{ transition: "transform 1.1s cubic-bezier(0.22, 1, 0.36, 1)" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1.04)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}>
                <Image src="/gen/feature-magnetic.png" alt="Magnetic track" width={900} height={560} style={{ width: "100%", height: 560, objectFit: "cover", display: "block" }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section style={{ borderTop: "1px solid #ececec" }}>
        <Reveal style={{ maxWidth: 1440, margin: "0 auto", padding: "140px 56px", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 64 }}>
          {values.map((v) => (
            <div key={v.num} style={{ borderTop: "1px solid #111111", paddingTop: 32 }}>
              <div style={{ fontSize: 11, letterSpacing: "0.28em", color: "#8a8a8a", marginBottom: 20 }}>{v.num}</div>
              <h3 style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 400, fontSize: 30, margin: "0 0 16px" }}>{v.title}</h3>
              <p style={{ fontSize: 14.5, fontWeight: 300, lineHeight: 1.75, color: "#555555", margin: 0 }}>{v.body}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Bespoke band */}
      <section style={{ maxWidth: 1440, margin: "0 auto", padding: "0 56px 180px", display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 96, alignItems: "center" }}>
        <Reveal style={{ overflow: "hidden", background: "#101010" }}>
          <div style={{ transition: "transform 1.1s cubic-bezier(0.22, 1, 0.36, 1)" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1.05)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}>
            <Image src="/gen/bespoke-home.png" alt="Bespoke fixture" width={900} height={620} style={{ width: "100%", height: 620, objectFit: "cover", display: "block" }} />
          </div>
        </Reveal>
        <Reveal>
          <div style={{ fontSize: 11, letterSpacing: "0.32em", textTransform: "uppercase", color: "#8a8a8a", marginBottom: 32 }}>Bespoke</div>
          <h2 style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 300, fontSize: "clamp(36px, 3.2vw, 48px)", lineHeight: 1.15, margin: "0 0 28px" }}>
            Custom fixtures, engineered to your vision.
          </h2>
          <p style={{ fontSize: 15, fontWeight: 300, lineHeight: 1.8, color: "#555555", margin: "0 0 44px", maxWidth: "44ch" }}>
            From sleek LED fittings to bespoke fixture systems, we design for visionaries — architects, designers and clients who see beyond the ordinary.
          </p>
          <button onClick={onGoContact}
            style={{ cursor: "pointer", display: "inline-block", fontSize: 12, letterSpacing: "0.22em", textTransform: "uppercase", color: "#ffffff", background: "#111111", border: "none", padding: "18px 40px", transition: "background 0.25s", fontFamily: "var(--font-jost), sans-serif" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#7E9A24"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#111111"; }}>
            Start a project
          </button>
        </Reveal>
      </section>

    </main>
  );
}
