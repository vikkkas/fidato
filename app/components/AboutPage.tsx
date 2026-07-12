"use client";

import Image from "next/image";

const values = [
  { num: "01", title: "Trust", body: "Each fixture is engineered for performance, reliability and durability — so the light you invest in endures." },
  { num: "02", title: "Precision", body: "Every design decision, from lens to finish, is made with intention and exactitude." },
  { num: "03", title: "Creativity", body: "We design for visionaries — architects, designers and clients who see beyond the ordinary." },
];

export default function AboutPage() {
  return (
    <main className="fade-up-fast">
      <section style={{ maxWidth: 1440, margin: "0 auto", padding: "204px 56px 100px" }}>
        <div style={{ fontSize: 11, letterSpacing: "0.32em", textTransform: "uppercase", color: "#8a8a8a", marginBottom: 32, display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#A2C037", display: "inline-block", animation: "pulseDot 3s ease-in-out infinite" }} />
          <span>At Fidato</span>
        </div>
        <h1 style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 300, fontSize: "clamp(44px, 5vw, 76px)", lineHeight: 1.1, margin: 0, maxWidth: "20ch" }}>
          We believe lighting is more than illumination.
        </h1>
      </section>

      <section style={{ maxWidth: 1440, margin: "0 auto", padding: "0 56px 140px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 96, alignItems: "start" }}>
        <div style={{ overflow: "hidden", background: "#101010" }}>
          <div
            style={{ transition: "transform 1.1s cubic-bezier(0.22, 1, 0.36, 1)" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1.05)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
          >
            <Image src="/gen/about-studio.png" alt="Studio" width={900} height={680} style={{ width: "100%", height: 680, objectFit: "cover", display: "block" }} />
          </div>
        </div>

        <div style={{ paddingTop: 24 }}>
          <p style={{ fontSize: 16, fontWeight: 300, lineHeight: 1.9, color: "#333333", margin: "0 0 32px" }}>
            It is architecture in light, emotion in form. We exist to provide high-end lighting solutions for discerning clients who demand nothing but the best.
          </p>
          <p style={{ fontSize: 16, fontWeight: 300, lineHeight: 1.9, color: "#555555", margin: "0 0 32px" }}>
            From sleek LED fittings to bespoke fixture systems, our extensive range offers variety in size, shape, colour and style — while always aligning with one uncompromising goal: to define space, elevate mood and reflect craftsmanship.
          </p>
          <p style={{ fontSize: 16, fontWeight: 300, lineHeight: 1.9, color: "#555555", margin: "0 0 56px" }}>
            Our promise is simple yet profound: to be the preferred solution for unique, custom lighting designs that truly illuminate the essence of your environment.
          </p>

          <div style={{ borderTop: "1px solid #111111" }}>
            {values.map((v) => (
              <div key={v.num} style={{ padding: "28px 0", borderBottom: "1px solid #ececec" }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 18, marginBottom: 12 }}>
                  <span style={{ fontSize: 11, letterSpacing: "0.2em", color: "#b0b0b0" }}>{v.num}</span>
                  <span style={{ fontFamily: "var(--font-cormorant), serif", fontSize: 24 }}>{v.title}</span>
                </div>
                <p style={{ fontSize: 13.5, fontWeight: 300, lineHeight: 1.7, color: "#666666", margin: 0 }}>{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
