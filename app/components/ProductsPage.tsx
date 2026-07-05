"use client";

import ImagePlaceholder from "./ImagePlaceholder";

const catalogue = [
  ["Spot & Track Light", "Button, spot and track systems"],
  ["Movable Light", "Directional, adjustable beams"],
  ["Downlighter", "Recessed, glare-free light"],
  ["COB Light", "High-output single-source LEDs"],
  ["Linear Light", "Single, dual and triple profiles"],
  ["Surface Light", "Mounted, architectural forms"],
  ["Magnetic Track 35mm", "Modular magnetic series"],
  ["Magnetic Ultra Slim 5mm", "Ultra slim & flexi belt series"],
  ["Application Light", "Task and feature lighting"],
  ["LED Strip & Drivers", "Strips, remotes, Onyx LED sheet"],
];

const products = catalogue.map(([name, desc], i) => ({
  num: String(i + 1).padStart(2, "0"),
  name,
  desc,
}));

export default function ProductsPage() {
  return (
    <main className="fade-up-fast">
      <section style={{ maxWidth: 1440, margin: "0 auto", padding: "120px 56px 80px" }}>
        <div
          style={{
            fontSize: 11,
            letterSpacing: "0.32em",
            textTransform: "uppercase",
            color: "#8a8a8a",
            marginBottom: 32,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "#A2C037",
              display: "inline-block",
            }}
          />
          <span>The collection</span>
        </div>
        <h1
          style={{
            fontFamily: "var(--font-cormorant), serif",
            fontWeight: 300,
            fontSize: "clamp(48px, 5.6vw, 84px)",
            lineHeight: 1.05,
            margin: 0,
            maxWidth: "16ch",
          }}
        >
          Ten series. One uncompromising standard.
        </h1>
      </section>

      <section style={{ maxWidth: 1440, margin: "0 auto", padding: "0 56px 180px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "80px 48px",
          }}
        >
          {products.map((p) => (
            <div key={p.num}>
              <div style={{ overflow: "hidden", background: "#f4f4f2" }}>
                <ImagePlaceholder height={480} label={p.name} />
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "space-between",
                  gap: 24,
                  marginTop: 28,
                  borderTop: "1px solid #ececec",
                  paddingTop: 22,
                }}
              >
                <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
                  <span style={{ fontSize: 11, letterSpacing: "0.2em", color: "#b0b0b0" }}>{p.num}</span>
                  <span
                    style={{
                      fontSize: 15,
                      letterSpacing: "0.16em",
                      textTransform: "uppercase",
                      fontWeight: 500,
                    }}
                  >
                    {p.name}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 300,
                    color: "#8a8a8a",
                    textAlign: "right",
                  }}
                >
                  {p.desc}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
