"use client";

import ImagePlaceholder from "./ImagePlaceholder";

interface HomePageProps {
  onGoProducts: () => void;
  onGoContact: () => void;
}

const featured = [
  { num: "07", name: "Magnetic Track 35mm", placeholder: "Magnetic Track 35mm" },
  { num: "05", name: "Linear Light", placeholder: "Linear Light" },
  { num: "03", name: "Downlighter", placeholder: "Downlighter" },
];

const values = [
  {
    num: "01",
    title: "Trust",
    body: "Each fixture is engineered for performance, reliability and durability — so the light you invest in endures.",
  },
  {
    num: "02",
    title: "Precision",
    body: "Every design decision, from lens to finish, is made with intention and exactitude.",
  },
  {
    num: "03",
    title: "Creativity",
    body: "We design for visionaries — architects, designers and clients who see beyond the ordinary.",
  },
];

export default function HomePage({ onGoProducts, onGoContact }: HomePageProps) {
  return (
    <main className="fade-up">
      {/* Hero */}
      <section
        style={{
          position: "relative",
          height: "calc(100vh - 84px)",
          minHeight: 620,
        }}
      >
        <ImagePlaceholder
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 45%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 56,
            right: 56,
            bottom: 72,
            color: "#ffffff",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              fontSize: 11,
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              fontWeight: 500,
              marginBottom: 20,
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
            <span>High-end lighting solutions</span>
          </div>
          <h1
            style={{
              fontFamily: "var(--font-cormorant), serif",
              fontWeight: 300,
              fontSize: "clamp(56px, 7vw, 104px)",
              lineHeight: 1.02,
              margin: 0,
              letterSpacing: "0.01em",
              maxWidth: "12ch",
            }}
          >
            Architecture in light.
          </h1>
        </div>
        <button
          onClick={onGoProducts}
          style={{
            position: "absolute",
            right: 56,
            bottom: 72,
            cursor: "pointer",
            background: "none",
            border: "none",
            color: "#ffffff",
            fontSize: 12,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            borderBottom: "1px solid rgba(255,255,255,0.6)",
            paddingBottom: 8,
            transition: "border-color 0.25s",
            fontFamily: "var(--font-jost), sans-serif",
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderBottomColor = "#A2C037"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderBottomColor = "rgba(255,255,255,0.6)"; }}
        >
          Explore the collection
        </button>
      </section>

      {/* Statement */}
      <section
        style={{
          maxWidth: 1440,
          margin: "0 auto",
          padding: "180px 56px 160px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 11,
            letterSpacing: "0.32em",
            textTransform: "uppercase",
            color: "#8a8a8a",
            marginBottom: 40,
          }}
        >
          Fidato — Italian for &ldquo;trusted&rdquo;
        </div>
        <p
          style={{
            fontFamily: "var(--font-cormorant), serif",
            fontWeight: 300,
            fontSize: "clamp(32px, 3.4vw, 52px)",
            lineHeight: 1.28,
            margin: "0 auto",
            maxWidth: "26ch",
          }}
        >
          Lighting is more than illumination — it is emotion in form, made for those who demand nothing but the best.
        </p>
      </section>

      {/* Featured series */}
      <section style={{ maxWidth: 1440, margin: "0 auto", padding: "0 56px 160px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            marginBottom: 56,
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-cormorant), serif",
              fontWeight: 400,
              fontSize: 34,
              margin: 0,
            }}
          >
            Selected series
          </h2>
          <button
            onClick={onGoProducts}
            style={{
              cursor: "pointer",
              background: "none",
              border: "none",
              padding: 0,
              fontSize: 12,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#111111",
              borderBottom: "1px solid #d8d8d8",
              paddingBottom: 6,
              transition: "border-color 0.25s",
              fontFamily: "var(--font-jost), sans-serif",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderBottomColor = "#A2C037"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderBottomColor = "#d8d8d8"; }}
          >
            View all — 10 series
          </button>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 40,
          }}
        >
          {featured.map((item) => (
            <button
              key={item.num}
              onClick={onGoProducts}
              style={{
                cursor: "pointer",
                display: "block",
                background: "none",
                border: "none",
                padding: 0,
                textAlign: "left",
              }}
            >
              <div style={{ overflow: "hidden", background: "#f4f4f2" }}>
                <ImagePlaceholder height={460} label={item.placeholder} />
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginTop: 24 }}>
                <span style={{ fontSize: 11, letterSpacing: "0.2em", color: "#b0b0b0" }}>{item.num}</span>
                <span
                  style={{
                    fontSize: 14,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    fontWeight: 500,
                  }}
                >
                  {item.name}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Philosophy */}
      <section style={{ borderTop: "1px solid #ececec" }}>
        <div
          style={{
            maxWidth: 1440,
            margin: "0 auto",
            padding: "140px 56px",
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 64,
          }}
        >
          {values.map((v) => (
            <div key={v.num} style={{ borderTop: "1px solid #111111", paddingTop: 32 }}>
              <div style={{ fontSize: 11, letterSpacing: "0.28em", color: "#8a8a8a", marginBottom: 20 }}>
                {v.num}
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontWeight: 400,
                  fontSize: 30,
                  margin: "0 0 16px",
                }}
              >
                {v.title}
              </h3>
              <p
                style={{
                  fontSize: 14.5,
                  fontWeight: 300,
                  lineHeight: 1.75,
                  color: "#555555",
                  margin: 0,
                }}
              >
                {v.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bespoke band */}
      <section
        style={{
          maxWidth: 1440,
          margin: "0 auto",
          padding: "0 56px 180px",
          display: "grid",
          gridTemplateColumns: "1.1fr 1fr",
          gap: 96,
          alignItems: "center",
        }}
      >
        <ImagePlaceholder height={620} label="Bespoke fixture" />
        <div>
          <div
            style={{
              fontSize: 11,
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: "#8a8a8a",
              marginBottom: 32,
            }}
          >
            Bespoke
          </div>
          <h2
            style={{
              fontFamily: "var(--font-cormorant), serif",
              fontWeight: 300,
              fontSize: "clamp(36px, 3.2vw, 48px)",
              lineHeight: 1.15,
              margin: "0 0 28px",
            }}
          >
            Custom fixtures, engineered to your vision.
          </h2>
          <p
            style={{
              fontSize: 15,
              fontWeight: 300,
              lineHeight: 1.8,
              color: "#555555",
              margin: "0 0 44px",
              maxWidth: "44ch",
            }}
          >
            From sleek LED fittings to bespoke fixture systems, we design for visionaries — architects, designers and clients who see beyond the ordinary.
          </p>
          <BespokeButton onClick={onGoContact} />
        </div>
      </section>
    </main>
  );
}

function BespokeButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        cursor: "pointer",
        display: "inline-block",
        fontSize: 12,
        letterSpacing: "0.22em",
        textTransform: "uppercase",
        color: "#ffffff",
        background: "#111111",
        border: "none",
        padding: "18px 40px",
        transition: "background 0.25s",
        fontFamily: "var(--font-jost), sans-serif",
      }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#7E9A24"; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#111111"; }}
    >
      Start a project
    </button>
  );
}
