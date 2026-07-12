"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Magnetic from "../components/Magnetic";

const inputClass =
  "w-full border-0 border-b border-[#d8d8d8] bg-transparent px-0 py-3.5 font-sans text-[15px] font-light text-ink transition-[border-color] duration-250 focus:border-ink";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", company: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const reduced = useReducedMotion();

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status !== "idle") return;
    setStatus("sending");
    // No backend yet — hand the enquiry to the studio inbox.
    const body = encodeURIComponent(
      `Name: ${form.name}\nCompany / practice: ${form.company}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:fidatolighting@gmail.com?subject=${encodeURIComponent(
      "Project enquiry — " + (form.name || "FIDATO website")
    )}&body=${body}`;
    setTimeout(() => setStatus("sent"), 600);
  };

  return (
    <div className="lg:pt-24">
      <AnimatePresence mode="wait">
        {status === "sent" ? (
          <motion.div
            key="sent"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-ink pt-8"
          >
            <div className="mb-4 font-serif text-3xl font-light">Thank you.</div>
            <p className="m-0 max-w-[44ch] text-[15px] leading-[1.8] font-light text-[#555555]">
              Your enquiry is on its way. We respond to every project personally — expect to hear
              from the studio within two working days.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            exit={reduced ? undefined : { opacity: 0, y: -16 }}
            transition={{ duration: 0.4 }}
            className="grid content-start gap-10"
          >
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
              <input
                type="text"
                required
                placeholder="Name"
                aria-label="Name"
                value={form.name}
                onChange={set("name")}
                className={inputClass}
              />
              <input
                type="text"
                placeholder="Company / practice"
                aria-label="Company or practice"
                value={form.company}
                onChange={set("company")}
                className={inputClass}
              />
            </div>
            <input
              type="email"
              required
              placeholder="Email"
              aria-label="Email"
              value={form.email}
              onChange={set("email")}
              className={inputClass}
            />
            <textarea
              placeholder="Tell us about your project"
              aria-label="Tell us about your project"
              rows={5}
              value={form.message}
              onChange={set("message")}
              className={`${inputClass} resize-y`}
            />
            <Magnetic className="justify-self-start">
              <button
                type="submit"
                disabled={status === "sending"}
                className="cursor-pointer border-0 bg-ink px-11 py-[18px] font-sans text-xs tracking-[0.22em] text-white uppercase transition-colors duration-250 hover:bg-accent-dark disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send enquiry"}
              </button>
            </Magnetic>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
