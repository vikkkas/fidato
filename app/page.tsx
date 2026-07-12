"use client";

import { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./components/HomePage";
import ProductsPage from "./components/ProductsPage";
import AboutPage from "./components/AboutPage";
import ContactPage from "./components/ContactPage";

type Page = "home" | "products" | "about" | "contact";

export default function FidatoSite() {
  const [page, setPage] = useState<Page>("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navigate = (target: Page) => {
    setPage(target);
    setScrolled(false);
    try {
      window.scrollTo({ top: 0, behavior: "instant" });
    } catch {
      window.scrollTo(0, 0);
    }
  };

  return (
    <div
      style={{
        fontFamily: "var(--font-jost), sans-serif",
        color: "#111111",
        background: "#ffffff",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Header currentPage={page} onNavigate={navigate} scrolled={scrolled} />

      {page === "home" && (
        <HomePage
          onGoProducts={() => navigate("products")}
          onGoContact={() => navigate("contact")}
        />
      )}
      {page === "products" && <ProductsPage />}
      {page === "about" && <AboutPage />}
      {page === "contact" && <ContactPage />}

      <Footer onNavigate={navigate} />
    </div>
  );
}
