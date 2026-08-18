"use client";

import { useActionState, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { catalogueFile } from "../lib/data";
import { submitCatalogueForm, type CatalogueState } from "./catalogue-actions";

const EASE_LUXE = [0.22, 1, 0.36, 1] as const;

const inputClass =
  "w-full border-0 border-b border-[#d8d8d8] bg-transparent px-0 py-3 font-sans text-[15px] font-light text-ink transition-[border-color] duration-250 focus:border-ink";

const errorClass = "mt-1.5 text-xs font-light text-red-600";

const initialState: CatalogueState = { status: "idle", errors: {} };

function CatalogueForm({ headingId, close }: { headingId: string; close: () => void }) {
  const [state, formAction, pending] = useActionState(submitCatalogueForm, initialState);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    firstFieldRef.current?.focus();
  }, []);

  useEffect(() => {
    if (state.status === "sent") {
      const link = document.createElement("a");
      link.href = catalogueFile.href;
      link.setAttribute("download", "");
      document.body.appendChild(link);
      link.click();
      link.remove();
    }
  }, [state.status]);

  return (
    <AnimatePresence mode="wait">
      {state.status === "sent" ? (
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
            Your download should begin automatically. If it doesn&rsquo;t, use the link below.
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
          action={formAction}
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
            <div>
              <input
                ref={firstFieldRef}
                type="text"
                name="name"
                required
                placeholder="Name"
                aria-label="Name"
                aria-invalid={!!state.errors.name}
                className={inputClass}
              />
              {state.errors.name && <p className={errorClass}>{state.errors.name}</p>}
            </div>
            <div>
              <input
                type="tel"
                name="phone"
                required
                placeholder="Contact number"
                aria-label="Contact number"
                aria-invalid={!!state.errors.phone}
                className={inputClass}
              />
              {state.errors.phone && <p className={errorClass}>{state.errors.phone}</p>}
            </div>
          </div>
          <div>
            <input
              type="email"
              name="email"
              required
              placeholder="Email"
              aria-label="Email"
              aria-invalid={!!state.errors.email}
              className={inputClass}
            />
            {state.errors.email && <p className={errorClass}>{state.errors.email}</p>}
          </div>
          <div>
            <input
              type="text"
              name="profession"
              required
              placeholder="Profession"
              aria-label="Profession"
              aria-invalid={!!state.errors.profession}
              className={inputClass}
            />
            {state.errors.profession && <p className={errorClass}>{state.errors.profession}</p>}
          </div>
          <div>
            <textarea
              name="reason"
              required
              placeholder="Reason for downloading the catalogue"
              aria-label="Reason for downloading the catalogue"
              rows={3}
              aria-invalid={!!state.errors.reason}
              className={`${inputClass} resize-y`}
            />
            {state.errors.reason && <p className={errorClass}>{state.errors.reason}</p>}
          </div>

          {state.status === "error" && state.message && (
            <p className={errorClass} aria-live="polite">
              {state.message}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="mt-2 cursor-pointer justify-self-start border-0 bg-ink px-11 py-[18px] font-sans text-xs tracking-[0.22em] text-white uppercase transition-colors duration-250 hover:bg-accent-dark disabled:opacity-60"
          >
            {pending ? "Preparing…" : "Download catalogue"}
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

export default function CatalogueDownloadButton({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [sessionId, setSessionId] = useState(0);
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
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const openModal = () => {
    setSessionId((id) => id + 1);
    setOpen(true);
  };
  const close = () => setOpen(false);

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

                  <CatalogueForm key={sessionId} headingId={headingId} close={close} />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
