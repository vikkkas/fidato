"use client";

import Image from "next/image";

type Page = "home" | "products" | "about" | "contact";

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const navItems: { key: Page; label: string }[] = [
  { key: "home", label: "Home" },
  { key: "products", label: "Products" },
  { key: "about", label: "About" },
  { key: "contact", label: "Contact" },
];

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid #ececec",
      }}
    >
      <div
        style={{
          maxWidth: 1440,
          margin: "0 auto",
          padding: "0 56px",
          height: 84,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <button
          onClick={() => onNavigate("home")}
          style={{ cursor: "pointer", background: "none", border: "none", padding: 0, display: "flex", alignItems: "center" }}
          aria-label="Go to home"
        >
          <Image src="/fidato-logo-black.png" alt="FIDATO" height={26} width={120} style={{ height: 26, width: "auto" }} priority />
        </button>

        <nav style={{ display: "flex", alignItems: "center", gap: 44 }}>
          {navItems.map((item) => (
            <NavLink
              key={item.key}
              label={item.label}
              active={currentPage === item.key}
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
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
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
        color: "#111111",
        paddingBottom: 6,
        borderBottom: active ? "1px solid #111111" : "1px solid transparent",
        transition: "border-color 0.25s",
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
