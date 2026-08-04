import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "../components/Reveal";
import Eyebrow from "../components/Eyebrow";
import ApplicationForm from "./ApplicationForm";
import { perks, departments, jobOpenings, careersTeamImage, contactInfo } from "../lib/data";

export const metadata: Metadata = {
  title: "Careers — FIDATO",
  description:
    "Join FIDATO. We're building the future of architectural lighting — careers in product design, engineering, sales and operations. Ahmedabad.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <main>
      <section className="mx-auto max-w-[1440px] px-6 pt-36 pb-16 sm:px-10 lg:px-14 lg:pt-[204px] lg:pb-[100px]">
        <Eyebrow className="mb-8">Careers</Eyebrow>
        <h1 className="m-0 max-w-[18ch] font-serif text-[clamp(44px,5vw,76px)] leading-[1.1] font-light text-pretty">
          Build the extraordinary with us.
        </h1>
      </section>

      <section className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-12 px-6 pb-28 sm:px-10 lg:grid-cols-2 lg:gap-24 lg:px-14 lg:pb-[140px]">
        <Reveal className="group overflow-hidden bg-[#101010]">
          <Image
            src={careersTeamImage.src}
            alt={careersTeamImage.alt}
            width={1300}
            height={1300}
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="block h-[440px] w-full object-cover transition-transform duration-[1100ms] ease-luxe group-hover:scale-[1.05] lg:h-[560px]"
          />
        </Reveal>

        <div className="lg:pt-6">
          <Reveal>
            <p className="m-0 mb-8 text-base leading-[1.9] font-light text-pretty text-[#333333]">
              FIDATO is a small, ambitious studio designing and engineering lighting for spaces
              that deserve nothing less than the extraordinary. We&rsquo;re looking for people who
              share that standard.
            </p>
            <p className="m-0 mb-14 text-base leading-[1.9] font-light text-pretty text-[#555555]">
              Whether you design fixtures, write the code behind our controls, manage a dealer
              relationship or keep the supply chain honest — you&rsquo;ll be working close to the
              product, close to the client, and close to the decisions that shape both.
            </p>
          </Reveal>

          <Reveal stagger className="border-t border-ink">
            {departments.map((d) => (
              <div key={d.name} className="flex items-baseline gap-[18px] border-b border-hairline py-6">
                <span className="font-serif text-2xl font-light">{d.name}</span>
                <span className="text-[13px] font-light text-muted">{d.desc}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Why FIDATO */}
      <section className="border-t border-hairline bg-coal text-white">
        <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-14 lg:py-[140px]">
          <Reveal className="mb-14 flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="m-0 font-serif text-[34px] font-normal">Why FIDATO</h2>
            <span className="text-xs tracking-[0.22em] text-[#7f7f7f] uppercase">
              Lighting the Extraordinary
            </span>
          </Reveal>
          <Reveal
            stagger
            className="grid grid-cols-1 gap-12 sm:grid-cols-2 sm:gap-16 lg:grid-cols-4"
          >
            {perks.map((p) => (
              <div key={p.num} className="border-t border-[#2c2c2c] pt-8">
                <div className="mb-5 text-[11px] tracking-[0.28em] text-[#7f7f7f]">{p.num}</div>
                <h3 className="m-0 mb-4 font-serif text-2xl font-light">{p.title}</h3>
                <p className="m-0 text-[14px] leading-[1.75] font-light text-pretty text-[#a8a8a8]">
                  {p.body}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Open roles */}
      <section className="border-t border-hairline">
        <div className="mx-auto max-w-[1440px] px-6 pt-28 pb-20 sm:px-10 lg:px-14 lg:pt-[140px] lg:pb-24">
          <Eyebrow className="mb-8">Open applications</Eyebrow>
          <h2 className="m-0 mb-7 font-serif text-[clamp(32px,3.2vw,48px)] leading-[1.15] font-light text-pretty">
            We&rsquo;re hiring across the studio.
          </h2>
          <p className="m-0 mb-14 max-w-[60ch] text-[15px] leading-[1.8] font-light text-pretty text-[#555555]">
            {jobOpenings.reduce((sum, j) => sum + j.openings, 0)} positions open across{" "}
            {jobOpenings.length}{" "} roles. Find where you&rsquo;d fit and share your portfolio or
            resume below.
          </p>

          <Reveal stagger className="border-t border-ink">
            {jobOpenings.map((job) => (
              <div key={job.title} className="grid gap-3 border-b border-hairline py-9 lg:grid-cols-[1fr_2fr] lg:gap-10">
                <div>
                  <h3 className="m-0 mb-2 font-serif text-2xl font-light">{job.title}</h3>
                  <div className="text-[13px] font-light text-muted">
                    {job.openings} {job.openings === 1 ? "opening" : "openings"} &middot;{" "}
                    {job.experience === "-" ? "Fresher friendly" : job.experience}
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <div className="mb-2 text-[11px] tracking-[0.28em] text-muted uppercase">
                      Responsibilities
                    </div>
                    <p className="m-0 text-[14px] leading-[1.75] font-light text-pretty text-[#555555]">
                      {job.responsibilities}
                    </p>
                  </div>
                  <div>
                    <div className="mb-2 text-[11px] tracking-[0.28em] text-muted uppercase">
                      Skills required
                    </div>
                    <p className="m-0 text-[14px] leading-[1.75] font-light text-pretty text-[#555555]">
                      {job.skills}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Application */}
      <section className="mx-auto grid max-w-[1440px] grid-cols-1 gap-16 px-6 pt-28 pb-28 sm:px-10 lg:grid-cols-2 lg:gap-[120px] lg:px-14 lg:pt-[140px] lg:pb-[180px]">
        <div>
          <Eyebrow className="mb-8">Apply</Eyebrow>
          <h2 className="m-0 mb-7 font-serif text-[clamp(32px,3.2vw,48px)] leading-[1.15] font-light text-pretty">
            Tell us where you&rsquo;d fit.
          </h2>
          <p className="m-0 mb-11 max-w-[46ch] text-[15px] leading-[1.8] font-light text-pretty text-[#555555]">
            Share your portfolio or resume for one of the roles above, or if you think you&rsquo;d
            be a strong addition to the studio regardless. We read every application and reply if
            there&rsquo;s a match.
          </p>
          <div className="grid max-w-[420px] gap-9 border-t border-hairline pt-9">
            <div>
              <div className="mb-2.5 text-[11px] tracking-[0.28em] text-muted uppercase">
                Or write to us directly
              </div>
              <a
                href={contactInfo.emailHref}
                className="text-[17px] leading-[1.6] font-light transition-colors duration-250 hover:text-accent-dark"
              >
                {contactInfo.email}
              </a>
            </div>
          </div>
        </div>

        <ApplicationForm />
      </section>
    </main>
  );
}
