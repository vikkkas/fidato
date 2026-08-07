"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Magnetic from "../components/Magnetic";
import { jobOpenings } from "../lib/data";

const inputClass =
  "w-full border-0 border-b border-[#d8d8d8] bg-transparent px-0 py-3.5 font-sans text-[15px] font-light text-ink transition-[border-color] duration-250 focus:border-ink";

const selectClass =
  "w-full appearance-none border-0 border-b border-[#d8d8d8] bg-transparent bg-[url('data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2211%22%20height%3D%227%22%20viewBox%3D%220%200%2011%207%22%3E%3Cpath%20d%3D%22M1%201l4.5%204.5L10%201%22%20stroke%3D%22%238a8a8a%22%20stroke-width%3D%221.3%22%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%2F%3E%3C%2Fsvg%3E')] bg-[right_2px_center] bg-no-repeat px-0 py-3.5 font-sans text-[15px] font-light text-ink transition-[border-color] duration-250 focus:border-ink";

export default function ApplicationForm({ defaultRole = "" }: { defaultRole?: string }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: defaultRole,
    portfolio: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const reduced = useReducedMotion();

  const set =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status !== "idle") return;
    setStatus("sending");
    // No backend yet — hand the application to the studio inbox.
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nRole applying for: ${form.role || "Not specified"}\nPortfolio / resume link: ${form.portfolio}\n\n${form.message}`
    );
    window.location.href = `mailto:fidatolighting@gmail.com?subject=${encodeURIComponent(
      "Career application — " + (form.name || "FIDATO website")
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
              Your application is on its way. We review every submission personally — expect to
              hear from the studio within a week if there&rsquo;s a fit.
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
                type="email"
                required
                placeholder="Email"
                aria-label="Email"
                value={form.email}
                onChange={set("email")}
                className={inputClass}
              />
            </div>
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
              <select
                aria-label="Role applying for"
                value={form.role}
                onChange={set("role")}
                className={selectClass}
              >
                <option value="">Role you&rsquo;re applying for</option>
                {jobOpenings.map((j) => (
                  <option key={j.title} value={j.title}>
                    {j.title}
                  </option>
                ))}
                <option value="Other">Other / speculative</option>
              </select>
              <input
                type="url"
                placeholder="Portfolio / resume link"
                aria-label="Portfolio or resume link"
                value={form.portfolio}
                onChange={set("portfolio")}
                className={inputClass}
              />
            </div>
            <textarea
              placeholder="Tell us why you'd be a good fit"
              aria-label="Tell us why you'd be a good fit"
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
                {status === "sending" ? "Sending…" : "Send application"}
              </button>
            </Magnetic>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
