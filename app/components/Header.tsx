"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { navItems } from "../lib/data";

const EASE_LUXE = [0.22, 1, 0.36, 1] as const;

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  // Transparent over the home hero until the page is scrolled.
  const overHero = pathname === "/" && !scrolled && !menuOpen;
  const light = overHero || menuOpen; // white logo / links

  return (
    <>
    <header
      className="fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500"
      style={{
        background: overHero || menuOpen ? "rgba(255,255,255,0)" : "rgba(255,255,255,0.92)",
        backdropFilter: overHero || menuOpen ? "blur(0px)" : "blur(12px)",
        WebkitBackdropFilter: overHero || menuOpen ? "blur(0px)" : "blur(12px)",
        borderBottom: `1px solid ${overHero || menuOpen ? "rgba(255,255,255,0)" : "#ececec"}`,
      }}
    >
      <div
        className="mx-auto flex max-w-[1440px] items-center justify-between px-6 transition-[height] duration-500 ease-luxe sm:px-10 lg:px-14"
        style={{ height: overHero ? 104 : 72 }}
      >
        <Link href="/" aria-label="FIDATO — home" className="relative flex items-center">
          <Image
            src="/fidato-logo-black-t.png"
            alt="FIDATO"
            height={26}
            width={120}
            priority
            className="block h-[26px] w-auto transition-opacity duration-500"
            style={{ opacity: light ? 0 : 1 }}
          />
          <Image
            src="/fidato-logo-white.png"
            alt=""
            height={26}
            width={120}
            priority
            className="absolute top-0 left-0 block h-[26px] w-auto transition-opacity duration-500"
            style={{ opacity: light ? 1 : 0 }}
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:gap-11 md:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative pb-1.5 text-xs tracking-[0.22em] uppercase transition-colors duration-500 ${
                  active ? "font-medium" : "font-normal"
                }`}
                style={{ color: overHero ? "#ffffff" : "#111111" }}
              >
                {item.label}
                <span
                  className="absolute inset-x-0 bottom-0 h-px origin-left bg-current opacity-0 transition-opacity duration-250 group-hover:bg-accent group-hover:opacity-100"
                  style={
                    active
                      ? { opacity: 1, background: overHero ? "rgba(255,255,255,0.7)" : "#111111" }
                      : undefined
                  }
                />
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-0 bottom-0 h-px"
                    style={{ background: overHero ? "rgba(255,255,255,0.7)" : "#111111" }}
                    transition={{ duration: 0.5, ease: EASE_LUXE }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((v) => !v)}
          className="flex h-10 w-10 flex-col items-end justify-center gap-[7px] md:hidden"
        >
          <motion.span
            animate={menuOpen ? { rotate: 45, y: 4, width: 28 } : { rotate: 0, y: 0, width: 28 }}
            className="block h-px"
            style={{ background: light ? "#ffffff" : "#111111" }}
          />
          <motion.span
            animate={menuOpen ? { rotate: -45, y: -4, width: 28 } : { rotate: 0, y: 0, width: 20 }}
            className="block h-px"
            style={{ background: light ? "#ffffff" : "#111111" }}
          />
        </button>
      </div>

    </header>

    {/* Mobile overlay menu — outside <header>: its backdrop-filter would
        otherwise become the containing block for this fixed overlay. */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-coal px-8 md:hidden"
          >
            {navItems.map((item, i) => (
              <motion.div
                key={item.href}
                initial={reduced ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08 + i * 0.07, ease: EASE_LUXE }}
              >
                <Link
                  href={item.href}
                  className={`block border-b border-white/10 py-5 font-serif text-4xl font-light ${
                    pathname === item.href ? "text-accent" : "text-white"
                  }`}
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-10 text-[11px] tracking-[0.28em] text-white/40 uppercase"
            >
              Architecture in light
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
