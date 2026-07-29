# Product Detail Pages (Per-Category Variants) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give each of the 10 product categories on `/products` a detail page at `/products/[slug]` that shows its individual SKU variants (photo, model code, colors, CCT, wattage, dimensions) — fully populated for the "Spot Light / Button Light / Track Light" category, empty-state placeholder for the other 9.

**Architecture:** Extend the existing `Product` type in `app/lib/data.ts` with `slug` and `variants` fields. Add a new dynamic route `app/products/[slug]/page.tsx` using `generateStaticParams` for static generation. Reuse the existing card/hero visual patterns already in `app/products/page.tsx` (Reveal, Eyebrow, next/image). Crop variant product photos out of the existing catalogue PDF via `pdftoppm` + `sips`, saved to `public/images/products/`.

**Tech Stack:** Next.js App Router, TypeScript, Tailwind, `next/image`, GSAP-based `Reveal` component (already exists). No test framework is configured in this repo (verify via `next build` + manual dev-server check, not unit tests).

## Global Constraints

- Follow the "This is NOT the Next.js you know" note in `AGENTS.md` — check `node_modules/next/dist/docs/` for any App Router API that looks unfamiliar (`generateStaticParams`, dynamic route params as Promises, etc.) before assuming Next 14/15-era behavior, since this repo pins Next 16.2.10.
- No test runner exists in this repo — verification is `next build` (typecheck + static generation) plus manual dev-server checks, not automated tests.
- Match existing visual language: dark `bg-[#101010]` wrapper for lifestyle photography, `Reveal` for scroll animation, `hairline`/`faint`/`muted` Tailwind color tokens already used in `app/products/page.tsx`.
- Variant spec cards use a light background (distinct from the dark lifestyle cards) since they're technical/spec imagery, per the design spec.
- Image crops are automated (`pdftoppm` + `sips`), not hand-retouched — acceptable first-pass quality.

---

## Task 1: Check Next.js 16 dynamic route API before writing the route

**Files:**
- Read only: `node_modules/next/dist/docs/` (find the App Router / dynamic routes doc)

**Interfaces:**
- Produces: confirmation of whether `params` in `page.tsx` for a dynamic segment is a plain object (`{ slug: string }`) or a `Promise<{ slug: string }>` requiring `await`, and the exact `generateStaticParams` return shape expected in this Next version.

- [ ] **Step 1: Find and read the relevant doc**

```bash
grep -rl "generateStaticParams\|dynamic segments\|params" node_modules/next/dist/docs/ | head -20
```

Read whichever file(s) cover routing / dynamic segments / `generateStaticParams`.

- [ ] **Step 2: Note the answer for use in Task 3**

Write down (in your own scratch notes, not committed) whether `page.tsx`'s default export must be `async` and `await params`, and the exact param type. This determines the exact code in Task 3, Step 3.

No commit for this task — it's a research step.

---

## Task 2: Extend the data model with `slug` and `Variant`, populate the template category

**Files:**
- Modify: `app/lib/data.ts`

**Interfaces:**
- Produces:
  - `export type Variant = { code: string; name: string; colors: string[]; cct: string[]; watt: string[]; depth?: string; cutout?: string; dimension?: string; length?: string; rotation?: string; src: string; alt: string; }`
  - `Product` gains `slug: string` and `variants: Variant[]`
  - `products[0].slug === "spot-button-track-light"` with 11 populated variants
  - `products[1..9].variants === []`

- [ ] **Step 1: Add the `Variant` type and extend `Product`**

In `app/lib/data.ts`, right after the existing `Product` type (currently lines 15-22), add:

```ts
export type Variant = {
  code: string;
  name: string;
  colors: string[];
  cct: string[];
  watt: string[];
  depth?: string;
  cutout?: string;
  dimension?: string;
  length?: string;
  rotation?: string;
  src: string;
  alt: string;
};
```

Then change the `Product` type to:

```ts
export type Product = {
  num: string;
  slug: string;
  name: string;
  desc: string;
  src: string;
  alt: string;
  pexelsId: number;
  variants: Variant[];
};
```

- [ ] **Step 2: Add slugs to the catalogue tuples and variants to the derived array**

The `catalogue` array (lines 24-85) currently maps `[name, desc, alt, pexelsId]` into `products` via `.map()`. Add a `slugs` array in the same order as `catalogue`, and a `variantsByIndex` map keyed by index, then update the `products` derivation:

```ts
const slugs = [
  "spot-button-track-light",
  "movable-light",
  "downlighter",
  "cob-light",
  "linear-light",
  "surface-light",
  "magnetic-track-35mm",
  "magnetic-slim-flexi",
  "application-light",
  "led-strip-drivers",
];

const spotButtonTrackVariants: Variant[] = [
  {
    code: "FDT-1108",
    name: "Spot Light",
    colors: ["white"],
    cct: ["3K", "4K", "5K", "6K", "CCT"],
    watt: ["7W"],
    cutout: "32mm",
    src: "/images/products/fdt-1108.jpg",
    alt: "FIDATO FDT-1108 recessed spot light product photo",
  },
  {
    code: "FDT-1152",
    name: "Track Light",
    colors: ["black"],
    cct: ["4K"],
    watt: ["12W", "24W", "36W"],
    src: "/images/products/fdt-1152.jpg",
    alt: "FIDATO FDT-1152 track light product photo",
  },
  {
    code: "FDT-1153",
    name: "Track Light",
    colors: ["black", "white"],
    cct: ["3K", "4K", "5K", "6K", "CCT"],
    watt: ["12W", "24W", "36W"],
    src: "/images/products/fdt-1153.jpg",
    alt: "FIDATO FDT-1153 track light product photo",
  },
  {
    code: "FDT-1154",
    name: "Track Bar",
    colors: ["black", "white"],
    cct: [],
    watt: [],
    length: "1 METER | 2 METER",
    src: "/images/products/fdt-1154.jpg",
    alt: "FIDATO FDT-1154 track bar product photo",
  },
  {
    code: "FDT-1260",
    name: "Spot Light",
    colors: ["black"],
    cct: ["3K"],
    watt: ["2W"],
    depth: "64mm",
    cutout: "20mm",
    src: "/images/products/fdt-1260.jpg",
    alt: "FIDATO FDT-1260 recessed spot light product photo",
  },
  {
    code: "FDT-1201",
    name: "Spot Light",
    colors: ["white"],
    cct: ["3K"],
    watt: ["1W"],
    depth: "26 mm",
    cutout: "17 mm",
    src: "/images/products/fdt-1201.jpg",
    alt: "FIDATO FDT-1201 recessed spot light product photo",
  },
  {
    code: "FDT-1202",
    name: "Spot Light",
    colors: ["black", "white"],
    cct: ["3K"],
    watt: ["3W"],
    depth: "28 mm",
    cutout: "25 mm",
    src: "/images/products/fdt-1202.jpg",
    alt: "FIDATO FDT-1202 recessed spot light product photo",
  },
  {
    code: "FDT-1203",
    name: "Spot Light",
    colors: ["white", "rose-gold"],
    cct: ["3K"],
    watt: ["3W"],
    depth: "28 mm",
    cutout: "25 mm",
    src: "/images/products/fdt-1203.jpg",
    alt: "FIDATO FDT-1203 recessed spot light product photo",
  },
  {
    code: "FDT-1204",
    name: "Spot Light",
    colors: ["black"],
    cct: ["3K"],
    watt: ["3W"],
    depth: "28 mm",
    cutout: "30 mm",
    src: "/images/products/fdt-1204.jpg",
    alt: "FIDATO FDT-1204 recessed spot light product photo",
  },
  {
    code: "FDT-1205",
    name: "Spot Light",
    colors: ["black"],
    cct: ["3K"],
    watt: ["3W"],
    depth: "28 mm",
    cutout: "30 mm",
    src: "/images/products/fdt-1205.jpg",
    alt: "FIDATO FDT-1205 recessed spot light product photo",
  },
  {
    code: "FDT-1206",
    name: "Spot Light",
    colors: ["black"],
    cct: ["3K"],
    watt: ["3W"],
    depth: "24 mm",
    cutout: "30 mm",
    src: "/images/products/fdt-1206.jpg",
    alt: "FIDATO FDT-1206 recessed spot light product photo",
  },
];

const variantsBySlug: Record<string, Variant[]> = {
  "spot-button-track-light": spotButtonTrackVariants,
};
```

Place this block right after the `catalogue` array definition (after line 85) and before the existing `export const products: Product[] = ...` line.

- [ ] **Step 2b: Update the `products` derivation to include `slug` and `variants`**

Replace the existing:

```ts
export const products: Product[] = catalogue.map(([name, desc, alt, pexelsId], i) => ({
  num: String(i + 1).padStart(2, "0"),
  name,
  desc,
  alt,
  pexelsId,
  src: `/images/cat-${i + 1}.jpg`,
}));
```

with:

```ts
export const products: Product[] = catalogue.map(([name, desc, alt, pexelsId], i) => ({
  num: String(i + 1).padStart(2, "0"),
  slug: slugs[i],
  name,
  desc,
  alt,
  pexelsId,
  src: `/images/cat-${i + 1}.jpg`,
  variants: variantsBySlug[slugs[i]] ?? [],
}));
```

- [ ] **Step 3: Typecheck**

```bash
cd "/Users/vikas/Drive/velova/fidato" && npx tsc --noEmit
```

Expected: no errors. If `Product`/`Variant` typos exist, fix them now.

- [ ] **Step 4: Commit**

```bash
git add app/lib/data.ts
git commit -m "Add slug and variant data for product categories"
```

---

## Task 3: Add the `/products/[slug]` dynamic route with variant grid and empty-state

**Files:**
- Create: `app/products/[slug]/page.tsx`

**Interfaces:**
- Consumes: `products` and `Product`/`Variant` types from `app/lib/data.ts` (Task 2); `Reveal` from `app/components/Reveal.tsx`; `Eyebrow` from `app/components/Eyebrow.tsx`; `catalogueFile` from `app/lib/data.ts`.
- Produces: a page rendering at `/products/spot-button-track-light` (and the other 9 slugs) with a hero section + variant grid or empty-state.

- [ ] **Step 1: Write the file, using the params API confirmed in Task 1**

If Task 1 confirmed `params` is a `Promise` (Next 15/16 behavior), use this shape. If Task 1 found it's a plain object, drop the `await` and change the type accordingly — but write the async/Promise version below as the default, since that has been Next's App Router direction since v15:

```tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Reveal from "../../components/Reveal";
import Eyebrow from "../../components/Eyebrow";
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
            <a
              href={catalogueFile.href}
              download
              className="mt-6 inline-block border-b border-[#d8d8d8] pb-1.5 text-xs tracking-[0.22em] text-ink uppercase transition-[border-color] duration-250 hover:border-accent"
            >
              {catalogueFile.label} — {catalogueFile.meta}
            </a>
          </div>
        )}
      </section>
    </main>
  );
}
```

- [ ] **Step 2: Typecheck**

```bash
cd "/Users/vikas/Drive/velova/fidato" && npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add "app/products/[slug]/page.tsx"
git commit -m "Add product detail route with variant grid and empty-state"
```

---

## Task 4: Link category cards on `/products` to their detail pages

**Files:**
- Modify: `app/products/page.tsx`

**Interfaces:**
- Consumes: `product.slug` (Task 2)

- [ ] **Step 1: Wrap each card in a `Link`**

In `app/products/page.tsx`, add the import:

```tsx
import Link from "next/link";
```

Then change the `products.map` block (currently lines 34-56) from:

```tsx
{products.map((p, i) => (
  <Reveal key={p.num} delay={(i % 2) * 0.12} className="group">
    <div className="overflow-hidden bg-[#101010]">
      ...
    </div>
    <div className="mt-7 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-hairline pt-[22px]">
      ...
    </div>
  </Reveal>
))}
```

to wrap the inner content in a `Link`:

```tsx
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
```

- [ ] **Step 2: Typecheck**

```bash
cd "/Users/vikas/Drive/velova/fidato" && npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/products/page.tsx
git commit -m "Link product category cards to their detail pages"
```

---

## Task 5: Crop variant product photos from the catalogue PDF

**Files:**
- Create: `public/images/products/fdt-1108.jpg`, `fdt-1152.jpg`, `fdt-1153.jpg`, `fdt-1154.jpg`, `fdt-1260.jpg`, `fdt-1201.jpg`, `fdt-1202.jpg`, `fdt-1203.jpg`, `fdt-1204.jpg`, `fdt-1205.jpg`, `fdt-1206.jpg` (11 files)

**Interfaces:**
- Produces: JPG files at the exact paths referenced by `Variant.src` in Task 2's data (`/images/products/fdt-<code>.jpg` maps to `public/images/products/fdt-<code>.jpg`).

- [ ] **Step 1: Create the output directory**

```bash
mkdir -p "/Users/vikas/Drive/velova/fidato/public/images/products"
```

- [ ] **Step 2: Rasterize PDF pages 7-14 to high-res PNGs**

Pages 7-10 each contain one variant (FDT-1108, 1152, 1153, 1154); pages 11-14 mix single-variant and 3-variant-stacked layouts (FDT-1260 alone on p.11; FDT-1201/1202/1203 stacked on p.12; FDT-1204/1205/1206 stacked on p.13). Page numbers are 1-indexed matching the earlier `Read` tool page views in this conversation.

```bash
cd "/Users/vikas/Drive/velova/fidato"
pdftoppm -jpeg -r 200 -f 7 -l 13 public/catalogue/FIDATO-Catalogue.pdf /tmp/fdt-page
ls /tmp/fdt-page*
```

Expected: files `/tmp/fdt-page-07.jpg` through `/tmp/fdt-page-13.jpg` (or similar zero-padded naming — check actual output names before next step).

- [ ] **Step 3: Inspect each rasterized page to determine crop boxes**

```bash
sips -g pixelWidth -g pixelHeight /tmp/fdt-page-07.jpg
```

Read each page image with the Read tool (it's a JPG, Read supports images) to visually determine the crop rectangle for the product photo (excluding the FIDATO logo header and the spec-text block below), for each of pages 7-13. Note: pages 12-13 contain 3 variants stacked vertically — crop each variant's photo region separately from the same source page.

- [ ] **Step 4: Crop each variant photo with `sips`**

For a single-variant page (example: page 7 → FDT-1108), crop out the top logo bar and bottom spec-text block, keeping the product photo center region:

```bash
sips -c <height> <width> --cropOffset <y> <x> /tmp/fdt-page-07.jpg --out "/Users/vikas/Drive/velova/fidato/public/images/products/fdt-1108.jpg"
```

Substitute the actual crop height/width/offset determined in Step 3 for each of the 11 variants (4 single-variant pages: 1108, 1152, 1153, 1154; page 11 single: 1260; page 12 has 3 stacked: 1201, 1202, 1203; page 13 has 3 stacked: 1204, 1205, 1206). Run `sips -c` once per variant (11 total invocations), each reading from its source page and writing to its own `fdt-<code>.jpg` output path.

- [ ] **Step 5: Verify all 11 files exist**

```bash
ls -la "/Users/vikas/Drive/velova/fidato/public/images/products/"
```

Expected: 11 `.jpg` files matching the `src` paths in Task 2's variant data.

- [ ] **Step 6: Clean up temp files and commit**

```bash
rm -f /tmp/fdt-page*
cd "/Users/vikas/Drive/velova/fidato"
git add public/images/products/
git commit -m "Add cropped variant product photos for spot/button/track light category"
```

---

## Task 6: Build and manual verification

**Files:** none (verification only)

- [ ] **Step 1: Run the production build**

```bash
cd "/Users/vikas/Drive/velova/fidato" && npm run build
```

Expected: build succeeds, and the output lists `/products/[slug]` as statically generated for all 10 slugs (look for `● /products/[slug]` with 10 entries, or equivalent static-generation summary in the build output).

- [ ] **Step 2: Start the dev server and check the populated category**

```bash
cd "/Users/vikas/Drive/velova/fidato" && npm run dev &
sleep 3
curl -s http://localhost:3000/products/spot-button-track-light | grep -o "FDT-120[1-6]\|FDT-1108\|FDT-1152\|FDT-1153\|FDT-1154\|FDT-1260" | sort -u
```

Expected: all 11 codes present in the output.

- [ ] **Step 3: Check an empty-state category**

```bash
curl -s http://localhost:3000/products/movable-light | grep -o "Full specs for this series are being added"
```

Expected: the empty-state text is present.

- [ ] **Step 4: Check `/products` links to the detail page**

```bash
curl -s http://localhost:3000/products | grep -o 'href="/products/spot-button-track-light"'
```

Expected: at least one match.

- [ ] **Step 5: Stop the dev server**

```bash
kill %1 2>/dev/null || pkill -f "next dev"
```

- [ ] **Step 6: Open in a browser and visually check**

Navigate to `http://localhost:3000/products/spot-button-track-light` in a browser (start `npm run dev` again if needed) and confirm:
- Variant cards show photo, code, colors, CCT, and spec row correctly (no broken images, no `undefined` text)
- The FDT-1154 Track Bar card shows "1 METER | 2 METER" and no empty CCT/watt chip rows
- Clicking a category card from `/products` navigates to the correct detail page
- An unpopulated category (e.g. `/products/movable-light`) shows hero + empty-state, no crash

No commit for this task — it's verification only. If any issue is found, fix it in the relevant earlier task's files and commit the fix separately.
