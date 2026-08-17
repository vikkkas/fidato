import Image from "next/image";
import Link from "next/link";
import CatalogueDownloadButton from "./CatalogueDownloadButton";
import { navItems, contactInfo, catalogueFile } from "../lib/data";

export default function Footer() {
  return (
    <footer className="bg-coal text-white">
      <div className="mx-auto max-w-[1440px] px-6 pt-24 pb-14 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-16 border-b border-[#262626] pb-20 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Image
              src="/fidato-logo-green-t.png"
              alt="FIDATO"
              height={30}
              width={140}
              className="mb-7 block h-[30px] w-auto"
            />
            <p className="m-0 max-w-[38ch] text-sm leading-[1.8] font-light text-pretty text-[#9a9a9a]">
              Architecture in light, emotion in form. High-end lighting for spaces that deserve
              nothing less.
            </p>
          </div>

          <div>
            <div className="mb-6 text-[11px] tracking-[0.28em] text-[#6f6f6f] uppercase">
              Explore
            </div>
            <div className="grid gap-3.5">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-light text-[#d8d8d8] transition-colors duration-250 hover:text-accent"
                >
                  {item.label}
                </Link>
              ))}
              <CatalogueDownloadButton className="cursor-pointer border-0 bg-transparent p-0 text-left font-sans text-sm font-light text-[#d8d8d8] transition-colors duration-250 hover:text-accent">
                Catalogue <span className="text-[#6f6f6f]">({catalogueFile.meta})</span>
              </CatalogueDownloadButton>
            </div>
          </div>

          <div>
            <div className="mb-6 text-[11px] tracking-[0.28em] text-[#6f6f6f] uppercase">
              Contact
            </div>
            <div className="grid gap-3.5 text-sm font-light text-[#d8d8d8]">
              <a
                href={contactInfo.emailHref}
                className="transition-colors duration-250 hover:text-accent"
              >
                {contactInfo.email}
              </a>
              <a
                href={contactInfo.phoneHref}
                className="transition-colors duration-250 hover:text-accent"
              >
                {contactInfo.phone}
              </a>
              <span>{contactInfo.website}</span>
              <span className="max-w-[32ch] leading-[1.7] text-[#9a9a9a]">
                {contactInfo.address}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-8 text-[11px] tracking-[0.18em] text-[#6f6f6f] uppercase sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Fidato Lighting</span>
          <span>Trust · Precision · Creativity</span>
        </div>
      </div>
    </footer>
  );
}
