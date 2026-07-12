"use client";

import Image from "next/image";

type Page = "home" | "products" | "about" | "contact";

interface FooterProps {
  onNavigate: (page: Page) => void;
}

const navItems: { key: Page; label: string }[] = [
  { key: "home", label: "Home" },
  { key: "products", label: "Products" },
  { key: "about", label: "About" },
  { key: "contact", label: "Contact" },
];

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer style={{ background: "#0d0d0d", color: "#ffffff" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "96px 56px 56px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.4fr 1fr 1fr",
            gap: 64,
            paddingBottom: 80,
            borderBottom: "1px solid #262626",
          }}
        >
          <div>
            <Image
              src="/fidato-logo-green-t.png"
              alt="FIDATO"
              height={30}
              width={140}
              style={{ height: 30, width: "auto", display: "block", marginBottom: 28 }}
            />
            <p
              style={{
                fontSize: 14,
                fontWeight: 300,
                lineHeight: 1.8,
                color: "#9a9a9a",
                margin: 0,
                maxWidth: "38ch",
              }}
            >
              Architecture in light, emotion in form. High-end lighting for spaces that deserve nothing less.
            </p>
          </div>

          <div>
            <div
              style={{
                fontSize: 11,
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                color: "#6f6f6f",
                marginBottom: 24,
              }}
            >
              Explore
            </div>
            <div style={{ display: "grid", gap: 14 }}>
              {navItems.map((item) => (
                <FooterLink key={item.key} label={item.label} onClick={() => onNavigate(item.key)} />
              ))}
            </div>
          </div>

          <div>
            <div
              style={{
                fontSize: 11,
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                color: "#6f6f6f",
                marginBottom: 24,
              }}
            >
              Contact
            </div>
            <div style={{ display: "grid", gap: 14, fontSize: 14, fontWeight: 300, color: "#d8d8d8" }}>
              <span>hello@fidatolighting.com</span>
              <span>fidatolighting.com</span>
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: 32,
            fontSize: 11,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#6f6f6f",
          }}
        >
          <span>© 2026 Fidato Lighting</span>
          <span>Trust · Precision · Creativity</span>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: "none",
        border: "none",
        padding: 0,
        cursor: "pointer",
        fontSize: 14,
        fontWeight: 300,
        color: "#d8d8d8",
        transition: "color 0.25s",
        textAlign: "left",
        fontFamily: "var(--font-jost), sans-serif",
      }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#A2C037"; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#d8d8d8"; }}
    >
      {label}
    </button>
  );
}
