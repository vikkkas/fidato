import type { Metadata } from "next";
import Eyebrow from "../components/Eyebrow";
import Reveal from "../components/Reveal";
import CatalogueDownloadButton from "../components/CatalogueDownloadButton";
import ContactForm from "./ContactForm";
import { contactInfo, catalogueFile } from "../lib/data";

export const metadata: Metadata = {
  title: "Contact — FIDATO",
  description:
    "Let's illuminate your next project. Enquiries, trade and bespoke commissions — FIDATO Lighting, Ahmedabad.",
  alternates: { canonical: "/contact" },
};

function ContactDetail({
  label,
  value,
  href,
  download,
}: {
  label: string;
  value: string;
  href?: string;
  download?: boolean;
}) {
  return (
    <div className="border-t border-hairline pt-5">
      <div className="mb-2.5 text-[11px] tracking-[0.28em] text-muted uppercase">{label}</div>
      {href ? (
        <a
          href={href}
          download={download}
          className="text-[17px] leading-[1.6] font-light transition-colors duration-250 hover:text-accent-dark"
        >
          {value}
        </a>
      ) : (
        <div className="text-[17px] leading-[1.6] font-light">{value}</div>
      )}
    </div>
  );
}

export default function ContactPage() {
  return (
    <main>
      <section className="mx-auto grid max-w-[1440px] grid-cols-1 gap-16 px-6 pt-36 pb-28 sm:px-10 lg:grid-cols-2 lg:gap-[120px] lg:px-14 lg:pt-[204px] lg:pb-[180px]">
        <div>
          <Eyebrow className="mb-8">Contact</Eyebrow>
          <h1 className="m-0 mb-14 font-serif text-[clamp(44px,4.6vw,72px)] leading-[1.08] font-light text-pretty">
            Let&rsquo;s illuminate your next project.
          </h1>
          <Reveal stagger className="grid max-w-[420px] gap-9">
            <ContactDetail
              label="Enquiries"
              value={contactInfo.email}
              href={contactInfo.emailHref}
            />
            <ContactDetail label="Phone" value={contactInfo.phone} href={contactInfo.phoneHref} />
            <ContactDetail label="Studio" value={contactInfo.address} />
            <div className="border-t border-hairline pt-5">
              <div className="mb-2.5 text-[11px] tracking-[0.28em] text-muted uppercase">
                Catalogue
              </div>
              <CatalogueDownloadButton className="cursor-pointer border-0 bg-transparent p-0 text-left font-sans text-[17px] leading-[1.6] font-light transition-colors duration-250 hover:text-accent-dark">
                {catalogueFile.label} ({catalogueFile.meta})
              </CatalogueDownloadButton>
            </div>
          </Reveal>
        </div>

        <ContactForm />
      </section>
    </main>
  );
}
