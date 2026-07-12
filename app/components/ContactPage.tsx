"use client";

import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <main className="fade-up-fast">
      <section
        style={{
          maxWidth: 1440,
          margin: "0 auto",
          padding: "204px 56px 180px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 120,
        }}
      >
        {/* Left: contact info */}
        <div>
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
                animation: "pulseDot 3s ease-in-out infinite",
              }}
            />
            <span>Contact</span>
          </div>
          <h1
            style={{
              fontFamily: "var(--font-cormorant), serif",
              fontWeight: 300,
              fontSize: "clamp(44px, 4.6vw, 72px)",
              lineHeight: 1.08,
              margin: "0 0 56px",
            }}
          >
            Let&apos;s illuminate your next project.
          </h1>
          <div style={{ display: "grid", gap: 36, maxWidth: 420 }}>
            <ContactDetail label="Enquiries" value="hello@fidatolighting.com" />
            <ContactDetail label="Trade & dealers" value="trade@fidatolighting.com" />
            <ContactDetail label="Studio" value="By appointment only" />
          </div>
        </div>

        {/* Right: form */}
        <form
          onSubmit={handleSubmit}
          style={{ display: "grid", gap: 40, alignContent: "start", paddingTop: 96 }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
            <FormInput
              placeholder="Name"
              value={form.name}
              onChange={(v) => setForm((f) => ({ ...f, name: v }))}
            />
            <FormInput
              placeholder="Company / practice"
              value={form.company}
              onChange={(v) => setForm((f) => ({ ...f, company: v }))}
            />
          </div>
          <FormInput
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(v) => setForm((f) => ({ ...f, email: v }))}
          />
          <textarea
            placeholder="Tell us about your project"
            rows={5}
            value={form.message}
            onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
            style={{
              fontFamily: "var(--font-jost), sans-serif",
              fontSize: 15,
              fontWeight: 300,
              border: "none",
              borderBottom: "1px solid #d8d8d8",
              padding: "14px 0",
              outline: "none",
              background: "transparent",
              color: "#111111",
              resize: "vertical",
            }}
            onFocus={(e) => { e.currentTarget.style.borderBottomColor = "#111111"; }}
            onBlur={(e) => { e.currentTarget.style.borderBottomColor = "#d8d8d8"; }}
          />
          <SubmitButton />
        </form>
      </section>
    </main>
  );
}

function ContactDetail({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ borderTop: "1px solid #ececec", paddingTop: 20 }}>
      <div
        style={{
          fontSize: 11,
          letterSpacing: "0.28em",
          textTransform: "uppercase",
          color: "#8a8a8a",
          marginBottom: 10,
        }}
      >
        {label}
      </div>
      <div style={{ fontSize: 17, fontWeight: 300 }}>{value}</div>
    </div>
  );
}

function FormInput({
  placeholder,
  value,
  onChange,
  type = "text",
}: {
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        fontFamily: "var(--font-jost), sans-serif",
        fontSize: 15,
        fontWeight: 300,
        border: "none",
        borderBottom: "1px solid #d8d8d8",
        padding: "14px 0",
        outline: "none",
        background: "transparent",
        color: "#111111",
        width: "100%",
      }}
      onFocus={(e) => { e.currentTarget.style.borderBottomColor = "#111111"; }}
      onBlur={(e) => { e.currentTarget.style.borderBottomColor = "#d8d8d8"; }}
    />
  );
}

function SubmitButton() {
  return (
    <button
      type="submit"
      style={{
        justifySelf: "start",
        cursor: "pointer",
        fontFamily: "var(--font-jost), sans-serif",
        fontSize: 12,
        letterSpacing: "0.22em",
        textTransform: "uppercase",
        color: "#ffffff",
        background: "#111111",
        border: "none",
        padding: "18px 44px",
        transition: "background 0.25s",
      }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#7E9A24"; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#111111"; }}
    >
      Send enquiry
    </button>
  );
}
