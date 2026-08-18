"use client";

import { useActionState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Magnetic from "../components/Magnetic";
import { jobOpenings } from "../lib/data";
import { submitApplicationForm, type ApplicationState } from "./actions";

const inputClass =
  "w-full border-0 border-b border-[#d8d8d8] bg-transparent px-0 py-3.5 font-sans text-[15px] font-light text-ink transition-[border-color] duration-250 focus:border-ink";

const selectClass =
  "w-full appearance-none border-0 border-b border-[#d8d8d8] bg-transparent bg-[url('data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2211%22%20height%3D%227%22%20viewBox%3D%220%200%2011%207%22%3E%3Cpath%20d%3D%22M1%201l4.5%204.5L10%201%22%20stroke%3D%22%238a8a8a%22%20stroke-width%3D%221.3%22%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%2F%3E%3C%2Fsvg%3E')] bg-[right_2px_center] bg-no-repeat px-0 py-3.5 font-sans text-[15px] font-light text-ink transition-[border-color] duration-250 focus:border-ink";

const errorClass = "mt-1.5 text-xs font-light text-red-600";

const initialState: ApplicationState = { status: "idle", errors: {} };

export default function ApplicationForm({ defaultRole = "" }: { defaultRole?: string }) {
  const [state, formAction, pending] = useActionState(submitApplicationForm, initialState);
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
              Your application is on its way. We review every submission personally — expect to
              hear from the studio within a week if there&rsquo;s a fit.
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
            </div>
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
              <select name="role" aria-label="Role applying for" defaultValue={defaultRole} className={selectClass}>
                <option value="">Role you&rsquo;re applying for</option>
                {jobOpenings.map((j) => (
                  <option key={j.title} value={j.title}>
                    {j.title}
                  </option>
                ))}
                <option value="Other">Other / speculative</option>
              </select>
              <div>
                <input
                  type="url"
                  name="portfolio"
                  placeholder="Portfolio / resume link"
                  aria-label="Portfolio or resume link"
                  aria-invalid={!!state.errors.portfolio}
                  className={inputClass}
                />
                {state.errors.portfolio && <p className={errorClass}>{state.errors.portfolio}</p>}
              </div>
            </div>
            <textarea
              name="message"
              placeholder="Tell us why you'd be a good fit"
              aria-label="Tell us why you'd be a good fit"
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
                {pending ? "Sending…" : "Send application"}
              </button>
            </Magnetic>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
