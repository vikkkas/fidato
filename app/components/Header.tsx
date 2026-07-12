"use client";

import Image from "next/image";

type Page = "home" | "products" | "about" | "contact";

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  scrolled: boolean;
}

const navItems: { key: Page; label: string }[] = [
  { key: "home", label: "Home" },
  { key: "products", label: "Products" },
  { key: "about", label: "About" },
  { key: "contact", label: "Contact" },
];

export default function Header({ currentPage, onNavigate, scrolled }: HeaderProps) {
  const overHero = currentPage === "home" && !scrolled;

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: overHero ? "rgba(255,255,255,0)" : "rgba(255,255,255,0.92)",
        backdropFilter: overHero ? "blur(0px)" : "blur(12px)",
        WebkitBackdropFilter: overHero ? "blur(0px)" : "blur(12px)",
        borderBottom: `1px solid ${overHero ? "rgba(255,255,255,0)" : "#ececec"}`,
        transition: "background 0.5s ease, border-color 0.5s ease, backdrop-filter 0.5s ease",
      }}
    >
      <div
        style={{
          maxWidth: 1440,
          margin: "0 auto",
          padding: "0 56px",
          height: overHero ? 104 : 72,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transition: "height 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <button
          onClick={() => onNavigate("home")}
          style={{ cursor: "pointer", background: "none", border: "none", padding: 0, display: "flex", alignItems: "center", position: "relative" }}
          aria-label="Go to home"
        >
          <Image
            src="/fidato-logo-black-t.png"
            alt="FIDATO"
            height={26}
            width={120}
            style={{ height: 26, width: "auto", opacity: overHero ? 0 : 1, transition: "opacity 0.5s ease" }}
            priority
          />
          <Image
            src="/fidato-logo-white.png"
            alt=""
            height={26}
            width={120}
            style={{ height: 26, width: "auto", position: "absolute", left: 0, top: 0, opacity: overHero ? 1 : 0, transition: "opacity 0.5s ease" }}
            priority
          />
        </button>

        <nav style={{ display: "flex", alignItems: "center", gap: 44 }}>
          {navItems.map((item) => (
            <NavLink
              key={item.key}
              label={item.label}
              active={currentPage === item.key}
              overHero={overHero}
              onClick={() => onNavigate(item.key)}
            />
          ))}
        </nav>
      </div>
    </header>
  );
}

function NavLink({
  label,
  active,
  overHero,
  onClick,
}: {
  label: string;
  active: boolean;
  overHero: boolean;
  onClick: () => void;
}) {
  const color = overHero ? "#ffffff" : "#111111";
  const underline = active ? (overHero ? "rgba(255,255,255,0.7)" : "#111111") : "transparent";

  return (
    <button
      onClick={onClick}
      style={{
        cursor: "pointer",
        background: "none",
        border: "none",
        padding: 0,
        fontSize: 12,
        letterSpacing: "0.22em",
        textTransform: "uppercase",
        fontWeight: active ? 500 : 400,
        color,
        paddingBottom: 6,
        borderBottom: `1px solid ${underline}`,
        transition: "border-color 0.25s, color 0.5s ease",
        fontFamily: "var(--font-jost), sans-serif",
      }}
      onMouseEnter={(e) => {
        if (!active) (e.currentTarget as HTMLElement).style.borderBottomColor = "#A2C037";
      }}
      onMouseLeave={(e) => {
        if (!active) (e.currentTarget as HTMLElement).style.borderBottomColor = "transparent";
      }}
    >
      {label}
    </button>
  );
}
