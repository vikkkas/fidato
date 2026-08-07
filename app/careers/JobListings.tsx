"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Reveal from "../components/Reveal";
import { jobOpenings, type JobOpening } from "../lib/data";

function JobRow({
  job,
  isOpen,
  onToggle,
}: {
  job: JobOpening;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const reduced = useReducedMotion();

  return (
    <div className="border-b border-hairline">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="grid w-full cursor-pointer grid-cols-1 items-baseline gap-2 py-8 text-left lg:grid-cols-[2fr_1fr_1fr_auto] lg:items-center lg:gap-6"
      >
        <Link
          href={`/careers/${job.slug}`}
          onClick={(e) => e.stopPropagation()}
          className="font-serif text-2xl font-light transition-colors duration-250 hover:text-accent-dark"
        >
          {job.title}
        </Link>
        <span className="text-[13px] font-light text-muted">{job.department}</span>
        <span className="text-[13px] font-light text-muted">
          {job.openings} {job.openings === 1 ? "opening" : "openings"} &middot; {job.experience}
        </span>
        <span
          className={`justify-self-start text-[11px] tracking-[0.28em] uppercase transition-transform duration-300 lg:justify-self-end ${
            isOpen ? "rotate-45" : ""
          }`}
          aria-hidden
        >
          +
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={reduced ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduced ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-1 gap-10 pb-10 lg:grid-cols-[2fr_1fr_1fr_auto] lg:gap-6">
              <div className="lg:col-span-3">
                <p className="m-0 mb-8 max-w-[64ch] text-[15px] leading-[1.8] font-light text-pretty text-[#333333]">
                  {job.summary}
                </p>
                <div className="grid gap-8 sm:grid-cols-2">
                  <div>
                    <div className="mb-3 text-[11px] tracking-[0.28em] text-muted uppercase">
                      Responsibilities
                    </div>
                    <ul className="m-0 grid list-none gap-2.5 p-0">
                      {job.responsibilities.map((r) => (
                        <li
                          key={r}
                          className="text-[14px] leading-[1.6] font-light text-pretty text-[#555555] before:mr-2.5 before:content-['—'] before:text-[#bbbbbb]"
                        >
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="mb-3 text-[11px] tracking-[0.28em] text-muted uppercase">
                      Skills required
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {job.skills.map((s) => (
                        <span
                          key={s}
                          className="border border-hairline px-3.5 py-1.5 text-[12.5px] font-light text-[#555555]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    <div className="mt-8 text-[13px] font-light text-muted">{job.location}</div>
                  </div>
                </div>
                <div className="mt-9 flex flex-wrap gap-x-8 gap-y-3">
                  <Link
                    href={`/careers/${job.slug}`}
                    className="text-[13px] tracking-[0.1em] text-ink underline decoration-[#cccccc] decoration-1 underline-offset-[6px] transition-colors duration-250 hover:text-accent-dark hover:decoration-accent-dark"
                  >
                    View full role
                  </Link>
                  <a
                    href="#apply"
                    className="text-[13px] tracking-[0.1em] text-ink underline decoration-[#cccccc] decoration-1 underline-offset-[6px] transition-colors duration-250 hover:text-accent-dark hover:decoration-accent-dark"
                  >
                    Apply for this role
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function JobListings() {
  const [openTitle, setOpenTitle] = useState<string | null>(jobOpenings[0]?.title ?? null);

  return (
    <Reveal stagger className="border-t border-ink">
      {jobOpenings.map((job) => (
        <JobRow
          key={job.title}
          job={job}
          isOpen={openTitle === job.title}
          onToggle={() => setOpenTitle((cur) => (cur === job.title ? null : job.title))}
        />
      ))}
    </Reveal>
  );
}
