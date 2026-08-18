"use client";

import { useActionState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Magnetic from "../components/Magnetic";
import { submitContactForm, type ContactState } from "./actions";

const inputClass =
  "w-full border-0 border-b border-[#d8d8d8] bg-transparent px-0 py-3.5 font-sans text-[15px] font-light text-ink transition-[border-color] duration-250 focus:border-ink";

const errorClass = "mt-1.5 text-xs font-light text-red-600";

const initialState: ContactState = { status: "idle", errors: {} };

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContactForm, initialState);
  const reduced = useReducedMotion();

  return (
    <div className="lg:pt-24">
      <AnimatePresence mode="wait">
        {state.status === "sent" ? (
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
            action={formAction}
            exit={reduced ? undefined : { opacity: 0, y: -16 }}
            transition={{ duration: 0.4 }}
            className="grid content-start gap-10"
          >
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
              <div>
                <input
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
              <input
                type="text"
                name="company"
                placeholder="Company / practice"
                aria-label="Company or practice"
                className={inputClass}
              />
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
            <textarea
              name="message"
              placeholder="Tell us about your project"
              aria-label="Tell us about your project"
              rows={5}
              className={`${inputClass} resize-y`}
            />
            {state.status === "error" && state.message && (
              <p className={errorClass} aria-live="polite">
                {state.message}
              </p>
            )}
            <Magnetic className="justify-self-start">
              <button
                type="submit"
                disabled={pending}
                className="cursor-pointer border-0 bg-ink px-11 py-[18px] font-sans text-xs tracking-[0.22em] text-white uppercase transition-colors duration-250 hover:bg-accent-dark disabled:opacity-60"
              >
                {pending ? "Sending…" : "Send enquiry"}
              </button>
            </Magnetic>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
