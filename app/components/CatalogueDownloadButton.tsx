"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { catalogueFile } from "../lib/data";

const EASE_LUXE = [0.22, 1, 0.36, 1] as const;

const inputClass =
  "w-full border-0 border-b border-[#d8d8d8] bg-transparent px-0 py-3 font-sans text-[15px] font-light text-ink transition-[border-color] duration-250 focus:border-ink";

const emptyForm = { name: "", phone: "", email: "", profession: "", reason: "" };

export default function CatalogueDownloadButton({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle");
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const reduced = useReducedMotion();
  const headingId = useId();

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    firstFieldRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const openModal = () => {
    if (status === "done") {
      setForm(emptyForm);
      setStatus("idle");
    }
    setOpen(true);
  };

  const close = () => setOpen(false);

  const triggerDownload = () => {
    const link = document.createElement("a");
    link.href = catalogueFile.href;
    link.setAttribute("download", "");
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status !== "idle") return;
    setStatus("submitting");
    setTimeout(() => {
      triggerDownload();
      setStatus("done");
    }, 500);
  };

  return (
    <>
      <button type="button" onClick={openModal} className={className}>
        {children}
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: EASE_LUXE }}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-coal/80 px-6 backdrop-blur-sm"
                onMouseDown={(e) => {
                  if (e.target === e.currentTarget) close();
                }}
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby={headingId}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
                  transition={{ duration: 0.45, ease: EASE_LUXE }}
                  className="relative max-h-[90vh] w-full max-w-[540px] overflow-y-auto bg-paper p-8 sm:p-12"
                >
                  <button
                    type="button"
                    onClick={close}
                    aria-label="Close"
                    className="absolute top-6 right-6 cursor-pointer border-0 bg-transparent p-1 font-sans text-2xl leading-none font-light text-muted transition-colors duration-250 hover:text-ink"
                  >
                    &times;
                  </button>

                  <AnimatePresence mode="wait">
                    {status === "done" ? (
                      <motion.div
                        key="done"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: EASE_LUXE }}
                        className="border-t border-ink pt-8"
                      >
                        <div id={headingId} className="mb-4 font-serif text-3xl font-light">
                          Thank you.
                        </div>
                        <p className="m-0 mb-7 max-w-[44ch] text-[15px] leading-[1.8] font-light text-muted">
                          Your download should begin automatically. If it doesn&rsquo;t, use the
                          link below.
                        </p>
                        <a
                          href={catalogueFile.href}
                          download
                          onClick={close}
                          className="inline-block border-b border-[#d8d8d8] pb-1.5 text-xs tracking-[0.22em] text-ink uppercase transition-[border-color] duration-250 hover:border-accent"
                        >
                          {catalogueFile.label} — {catalogueFile.meta}
                        </a>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        onSubmit={handleSubmit}
                        exit={reduced ? undefined : { opacity: 0, y: -12 }}
                        transition={{ duration: 0.3 }}
                        className="grid content-start gap-8"
                      >
                        <div>
                          <div className="mb-3 text-[11px] tracking-[0.28em] text-muted uppercase">
                            Before you download
                          </div>
                          <h2
                            id={headingId}
                            className="m-0 font-serif text-[clamp(26px,3vw,34px)] leading-[1.15] font-light text-pretty"
                          >
                            Get the FIDATO catalogue
                          </h2>
                          <p className="m-0 mt-3 text-sm leading-[1.7] font-light text-muted">
                            A few details, and the {catalogueFile.meta} PDF is yours.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                          <input
                            ref={firstFieldRef}
                            type="text"
                            required
                            placeholder="Name"
                            aria-label="Name"
                            value={form.name}
                            onChange={set("name")}
                            className={inputClass}
                          />
                          <input
                            type="tel"
                            required
                            placeholder="Contact number"
                            aria-label="Contact number"
                            value={form.phone}
                            onChange={set("phone")}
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
                        <input
                          type="text"
                          required
                          placeholder="Profession"
                          aria-label="Profession"
                          value={form.profession}
                          onChange={set("profession")}
                          className={inputClass}
                        />
                        <textarea
                          required
                          placeholder="Reason for downloading the catalogue"
                          aria-label="Reason for downloading the catalogue"
                          rows={3}
                          value={form.reason}
                          onChange={set("reason")}
                          className={`${inputClass} resize-y`}
                        />

                        <button
                          type="submit"
                          disabled={status === "submitting"}
                          className="mt-2 cursor-pointer justify-self-start border-0 bg-ink px-11 py-[18px] font-sans text-xs tracking-[0.22em] text-white uppercase transition-colors duration-250 hover:bg-accent-dark disabled:opacity-60"
                        >
                          {status === "submitting" ? "Preparing…" : "Download catalogue"}
                        </button>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
