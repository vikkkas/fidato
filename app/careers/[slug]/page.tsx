import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Reveal from "../../components/Reveal";
import Eyebrow from "../../components/Eyebrow";
import ApplicationForm from "../ApplicationForm";
import { jobOpenings } from "../../lib/data";

type PageParams = { slug: string };

export function generateStaticParams(): PageParams[] {
  return jobOpenings.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = jobOpenings.find((j) => j.slug === slug);
  if (!job) return {};
  return {
    title: `${job.title} — Careers — FIDATO`,
    description: job.summary,
    alternates: { canonical: `/careers/${slug}` },
  };
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { slug } = await params;
  const job = jobOpenings.find((j) => j.slug === slug);
  if (!job) notFound();

  return (
    <main>
      <section className="mx-auto max-w-[1440px] px-6 pt-36 pb-14 sm:px-10 lg:px-14 lg:pt-[204px] lg:pb-16">
        <Eyebrow className="mb-8">
          <Link href="/careers" className="transition-colors duration-250 hover:text-accent-dark">
            Careers
          </Link>
          {" — "}
          {job.department}
        </Eyebrow>
        <h1 className="m-0 max-w-[24ch] font-serif text-[clamp(40px,4.6vw,68px)] leading-[1.08] font-light">
          {job.title}
        </h1>
        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-[13px] font-light text-muted">
          <span>
            {job.openings} {job.openings === 1 ? "opening" : "openings"}
          </span>
          <span>{job.experience}</span>
          <span>{job.location}</span>
        </div>
        <p className="mt-8 max-w-[60ch] text-[15px] leading-[1.8] font-light text-pretty text-[#333333]">
          {job.summary}
        </p>
      </section>

      <section className="mx-auto max-w-[1440px] px-6 pb-28 sm:px-10 lg:px-14 lg:pb-[180px]">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <Reveal>
            <div className="grid gap-14 border-t border-ink pt-9">
              <div>
                <div className="mb-4 text-[11px] tracking-[0.28em] text-muted uppercase">
                  Responsibilities
                </div>
                <ul className="m-0 grid list-none gap-3 p-0">
                  {job.responsibilities.map((r) => (
                    <li
                      key={r}
                      className="text-[15px] leading-[1.7] font-light text-pretty text-[#555555] before:mr-2.5 before:content-['—'] before:text-[#bbbbbb]"
                    >
                      {r}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="mb-4 text-[11px] tracking-[0.28em] text-muted uppercase">
                  Skills required
                </div>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((s) => (
                    <span
                      key={s}
                      className="border border-hairline px-3.5 py-1.5 text-[13px] font-light text-[#555555]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div id="apply" className="border-t border-ink pt-9 lg:pt-0 lg:border-t-0">
              <div className="mb-8 hidden lg:block border-t border-ink pt-9">
                <div className="mb-2 font-serif text-2xl font-light">Apply for this role</div>
                <p className="m-0 text-[14px] leading-[1.7] font-light text-muted">
                  Share your portfolio or resume — we read every application personally.
                </p>
              </div>
              <ApplicationForm defaultRole={job.title} />
            </div>
          </Reveal>
        </div>

        <div className="mt-24 border-t border-hairline pt-10">
          <Link
            href="/careers"
            className="text-[13px] tracking-[0.1em] text-ink underline decoration-[#cccccc] decoration-1 underline-offset-[6px] transition-colors duration-250 hover:text-accent-dark hover:decoration-accent-dark"
          >
            ← Back to all open roles
          </Link>
        </div>
      </section>
    </main>
  );
}
