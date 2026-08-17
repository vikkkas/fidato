import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Reveal from "../../components/Reveal";
import Eyebrow from "../../components/Eyebrow";
import CatalogueDownloadButton from "../../components/CatalogueDownloadButton";
import { products, catalogueFile, type Variant } from "../../lib/data";

type PageParams = { slug: string };

export function generateStaticParams(): PageParams[] {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return {};
  return {
    title: `${product.name} — FIDATO`,
    description: product.desc,
    alternates: { canonical: `/products/${slug}` },
  };
}

function VariantSpecRow({ variant }: { variant: Variant }) {
  if (variant.length) {
    return <span className="text-[13px] text-muted">{variant.length}</span>;
  }
  if (variant.dimension) {
    return (
      <span className="text-[13px] text-muted">
        {variant.watt.join(" | ")} · {variant.dimension}
      </span>
    );
  }
  if (variant.depth || variant.cutout) {
    return (
      <span className="text-[13px] text-muted">
        {variant.watt.join(" | ")}
        {variant.depth ? ` · Depth ${variant.depth}` : ""}
        {variant.cutout ? ` · Cutout ${variant.cutout}` : ""}
      </span>
    );
  }
  return <span className="text-[13px] text-muted">{variant.watt.join(" | ")}</span>;
}

function VariantCard({ variant }: { variant: Variant }) {
  return (
    <div className="border border-hairline bg-[#f2f1ee] p-6">
      <div className="overflow-hidden bg-[#e8e7e3]">
        <Image
          src={variant.src}
          alt={variant.alt}
          width={800}
          height={800}
          sizes="(min-width: 1024px) 22vw, (min-width: 768px) 45vw, 90vw"
          className="block h-[220px] w-full object-contain"
        />
      </div>
      <div className="mt-5 flex items-center justify-between">
        <span className="text-[14px] font-medium tracking-[0.1em] uppercase text-ink">
          {variant.name}
        </span>
        <span className="border border-hairline px-2 py-1 text-[11px] tracking-[0.08em] text-muted">
          {variant.code}
        </span>
      </div>
      {variant.colors.length > 0 && (
        <div className="mt-3 flex gap-2">
          {variant.colors.map((color) => (
            <span
              key={color}
              title={color}
              className="h-4 w-4 rounded-full border border-hairline"
              style={{
                background:
                  color === "black"
                    ? "#111"
                    : color === "white"
                      ? "#fff"
                      : color === "silver"
                        ? "#c6c6c6"
                        : color === "rose-gold"
                          ? "#b76e79"
                          : color,
              }}
            />
          ))}
        </div>
      )}
      {variant.cct.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {variant.cct.map((c) => (
            <span
              key={c}
              className="rounded-full bg-[#e8e7e3] px-2 py-0.5 text-[10px] tracking-[0.06em] text-muted"
            >
              {c}
            </span>
          ))}
        </div>
      )}
      <div className="mt-3 border-t border-hairline pt-3">
        <VariantSpecRow variant={variant} />
      </div>
    </div>
  );
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  return (
    <main>
      <section className="mx-auto max-w-[1440px] px-6 pt-36 pb-14 sm:px-10 lg:px-14 lg:pt-[204px] lg:pb-16">
        <Eyebrow className="mb-8">{product.num} — The collection</Eyebrow>
        <h1 className="m-0 max-w-[24ch] font-serif text-[clamp(40px,4.6vw,68px)] leading-[1.08] font-light">
          {product.name}
        </h1>
        <p className="mt-6 max-w-[52ch] text-[15px] leading-[1.8] font-light text-muted">
          {product.desc}
        </p>
      </section>

      <section className="mx-auto max-w-[1440px] px-6 pb-28 sm:px-10 lg:px-14 lg:pb-[180px]">
        {product.variants.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {product.variants.map((variant, i) => (
              <Reveal key={variant.code} delay={(i % 4) * 0.08}>
                <VariantCard variant={variant} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="border border-hairline py-24 text-center">
            <p className="m-0 text-[15px] font-light text-muted">
              Full specs for this series are being added.
            </p>
            <CatalogueDownloadButton className="mt-6 inline-block cursor-pointer border-0 border-b border-[#d8d8d8] bg-transparent px-0 pb-1.5 font-sans text-xs tracking-[0.22em] text-ink uppercase transition-[border-color] duration-250 hover:border-accent">
              {catalogueFile.label} — {catalogueFile.meta}
            </CatalogueDownloadButton>
          </div>
        )}
      </section>
    </main>
  );
}
