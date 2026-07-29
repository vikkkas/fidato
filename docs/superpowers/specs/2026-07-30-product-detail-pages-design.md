# Product detail pages (per-category variants)

## Problem

The `/products` page lists FIDATO's 10 lighting series (category cards), but the
printed catalogue (`public/catalogue/FIDATO-Catalogue.pdf`, ~179 pages) shows that
each category is actually a family of individual SKUs ("variants") — e.g. the
"Spot Light / Button Light / Track Light" category contains 11 distinct products
(FDT-1108, FDT-1152, FDT-1153, FDT-1154, FDT-1260, FDT-1201–FDT-1206), each with
its own photo, model code, color/finish options, CCT options, wattage, and
dimensions (depth/cutout or overall dimension/length, depending on the product).

There is currently no way to browse into a category and see its variants.

## Scope

**Full implementation** (data + images + working UI) for one category only:
**"Spot Light / Button Light / Track Light"** (`products[0]`, 11 variants, PDF
pages 6–14). This is the template.

**Scaffolding only** for the other 9 categories: the route and page work, but
render an empty-state ("Full specs coming soon") since their variant data hasn't
been extracted from the PDF yet. Extracting and populating those is future work,
repeating this same template.

Out of scope: pricing, e-commerce/cart, search/filtering across variants,
touching the homepage `featured` grid.

## Data model (`app/lib/data.ts`)

Add a `slug` to `Product`, and a `variants: Variant[]` field:

```ts
export type Variant = {
  code: string;              // "FDT-1108"
  name: string;              // "Spot Light" — repeats across variants in a category
  colors: string[];          // ["black"] | ["black","white"] | ["black","silver","rose-gold"]
  cct: string[];             // subset of ["3K","4K","5K","6K","CCT"]
  watt: string[];            // ["7W"] or ["12W","24W","36W"]
  depth?: string;            // "28 mm" — recessed spot/downlight spec
  cutout?: string;           // "25 mm"
  dimension?: string;        // "78x78x113 mm" — surface-mount spec, alt. to depth/cutout
  length?: string;           // "1 METER" / "2 METER" — track bar spec, alt. to depth/cutout
  rotation?: string;         // "360°" where shown (movable heads)
  src: string;               // "/images/products/fdt-1108.jpg"
  alt: string;
};

export type Product = {
  num: string;
  slug: string;              // "spot-button-track-light"
  name: string;
  desc: string;
  src: string;
  alt: string;
  pexelsId: number;
  variants: Variant[];       // [] for the 9 not-yet-extracted categories
};
```

`depth`/`cutout` vs `dimension` vs `length` are mutually exclusive per variant
(mirrors what the PDF actually prints per product — recessed spots show
depth/cutout, surface-mounted units show a single dimension, track bars show
length). The variant card renders whichever fields are present.

Slugs are hand-written (kebab-case of the category's primary name), not derived
at runtime, to keep them stable if names change.

## Variants extracted for the template category (PDF pages 6–14)

| Code | Name | Colors | CCT | Watt | Depth | Cutout |
|---|---|---|---|---|---|---|
| FDT-1108 | Spot Light | white | 3K,4K,5K,6K,CCT | 7W | — | 32mm (shown as cutout dim on drawing) |
| FDT-1152 | Track Light | black | 4K | 12W,24W,36W | — | — |
| FDT-1153 | Track Light | black,white | 3K,4K,5K,6K,CCT | 12W,24W,36W | — | — |
| FDT-1154 | Track Bar | black,white | — | — (length: 1 METER, 2 METER) | — | — |
| FDT-1260 | Spot Light | black | 3K | 2W | 64mm | 20mm |
| FDT-1201 | Spot Light | white | 3K | 1W | 26mm | 17mm |
| FDT-1202 | Spot Light | black,white | 3K | 3W | 28mm | 25mm |
| FDT-1203 | Spot Light | white,rose-gold | 3K | 3W | 28mm | 25mm |
| FDT-1204 | Spot Light | black | 3K | 3W | 28mm | 30mm |
| FDT-1205 | Spot Light | black | 3K | 3W | 28mm | 30mm |
| FDT-1206 | Spot Light | black | 3K | 3W | 24mm | 30mm |

`FDT-1154` (Track Bar) uses a `length` field instead of depth/cutout.

## Routing

New dynamic route `app/products/[slug]/page.tsx`. `generateStaticParams` returns
all 10 category slugs. `/products` cards (`app/products/page.tsx`) become
`<Link href={`/products/${p.slug}`}>` wrapping the existing card markup (no
visual change to the list page besides making cards clickable).

## Detail page layout

1. **Category hero** — reuses the existing hero visual language from
   `app/products/page.tsx` (large image, num/name, desc), sized down slightly
   since it's now a sub-page.
2. **Variant grid** — below the hero, one card per variant:
   - product photo (light `#f2f2f2`-ish background, matching the PDF's spec-sheet
     style — distinct from the dark lifestyle-photo cards used elsewhere on the
     site, since these are technical/spec images, not mood photography)
   - name + code chip (`FDT-1108` styled like a small tag)
   - color swatches (small circles)
   - CCT chips (3K/4K/5K/6K/CCT pills)
   - spec row: watt · depth/cutout, or watt · dimension, or length — whichever
     fields are present on that variant
3. **Empty state** (9 other categories): hero renders normally; where the
   variant grid would be, show a centered message — "Full specs for this series
   are being added — download the catalogue for complete details" with a link
   to `catalogueFile.href`.

## Images

Rasterize PDF pages 6–14 to PNG (e.g. via `pdftoppm` or similar) and crop each
page's product-photo region into `public/images/products/fdt-<code-lowercase>.jpg`
(e.g. `fdt-1108.jpg`). Automated crop, not hand-retouched — acceptable as a first
pass, replaceable with professional cutouts later. One image per variant code
(FDT-1201–1206 currently share a page layout of 3 stacked variants per page —
each gets cropped separately).

## Testing

No test framework in this repo currently (Next.js app, no test runner
configured) — verify by running the dev server and checking:
- `/products` → cards link to `/products/[slug]`
- `/products/spot-button-track-light` renders all 11 variant cards with correct
  codes/colors/CCT/watt/dims
- The other 9 category slugs render hero + empty-state without erroring
- Build passes (`next build`) with `generateStaticParams` covering all slugs
