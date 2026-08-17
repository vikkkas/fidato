import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "../components/Reveal";
import Eyebrow from "../components/Eyebrow";
import Magnetic from "../components/Magnetic";
import CatalogueDownloadButton from "../components/CatalogueDownloadButton";
import { products, catalogueFile } from "../lib/data";

export const metadata: Metadata = {
  title: "Products — FIDATO",
  description:
    "Ten series. One uncompromising standard. Spot & track, magnetic, linear, COB, surface and bespoke LED lighting systems. Download the full FIDATO catalogue.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <main>
      <section className="mx-auto max-w-[1440px] px-6 pt-36 pb-14 sm:px-10 lg:px-14 lg:pt-[204px] lg:pb-20">
        <Eyebrow className="mb-8">The collection</Eyebrow>
        <h1 className="m-0 max-w-[16ch] font-serif text-[clamp(48px,5.6vw,84px)] leading-[1.05] font-light">
          Ten series. One uncompromising standard.
        </h1>
        <CatalogueDownloadButton className="mt-10 inline-block cursor-pointer border-0 border-b border-[#d8d8d8] bg-transparent px-0 pb-1.5 font-sans text-xs tracking-[0.22em] text-ink uppercase transition-[border-color] duration-250 hover:border-accent">
          {catalogueFile.label} — {catalogueFile.meta}
        </CatalogueDownloadButton>
      </section>

      <section className="mx-auto max-w-[1440px] px-6 pb-28 sm:px-10 lg:px-14 lg:pb-[180px]">
        <div className="grid grid-cols-1 gap-x-12 gap-y-16 md:grid-cols-2 lg:gap-y-20">
          {products.map((p, i) => (
            <Reveal key={p.num} delay={(i % 2) * 0.12} className="group">
              <Link href={`/products/${p.slug}`} className="block">
                <div className="overflow-hidden bg-[#101010]">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    width={1200}
                    height={1300}
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="block h-[380px] w-full object-cover transition-transform duration-[1100ms] ease-luxe group-hover:scale-[1.06] lg:h-[480px]"
                  />
                </div>
                <div className="mt-7 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-hairline pt-[22px]">
                  <div className="flex items-baseline gap-[18px]">
                    <span className="text-[11px] tracking-[0.2em] text-faint">{p.num}</span>
                    <span className="text-[15px] font-medium tracking-[0.16em] uppercase">
                      {p.name}
                    </span>
                  </div>
                  <span className="text-right text-[13px] font-light text-muted">{p.desc}</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Catalogue band */}
      <section className="bg-coal text-white">
        <Reveal className="mx-auto grid max-w-[1440px] items-center gap-10 px-6 py-24 sm:px-10 lg:grid-cols-[1.4fr_1fr] lg:px-14 lg:py-[140px]">
          <div>
            <div className="mb-8 text-[11px] tracking-[0.32em] text-[#7f7f7f] uppercase">
              The complete catalogue
            </div>
            <h2 className="m-0 mb-7 font-serif text-[clamp(36px,3.4vw,52px)] leading-[1.12] font-light text-pretty">
              Every fixture. Every finish. Every spec.
            </h2>
            <p className="m-0 max-w-[52ch] text-[15px] leading-[1.8] font-light text-pretty text-[#a8a8a8]">
              The full FDT programme — spot, track, magnetic, linear, COB and surface fixtures,
              with dimensions, cutouts, colour temperatures from 3000K to 6000K and tunable CCT,
              drivers up to 400W, Onyx LED sheets and smart control.
            </p>
          </div>
          <div className="lg:justify-self-end">
            <Magnetic>
              <CatalogueDownloadButton className="inline-block cursor-pointer border border-[#3a3a3a] bg-transparent px-10 py-[17px] font-sans text-xs tracking-[0.22em] text-white uppercase transition-colors duration-300 hover:border-accent hover:text-accent">
                {catalogueFile.label} · {catalogueFile.meta}
              </CatalogueDownloadButton>
            </Magnetic>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
