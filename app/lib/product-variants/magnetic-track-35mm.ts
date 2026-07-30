import type { Variant } from "./types";

// Category: Magnetic Light — Track Series (35mm), pages 124-140
// Title card at page 123 ("Magnetic Light / Track Series"); next title card found at page 141
// ("Magnetic Light / 5mm Ultra Slim & Flexi Belt Series") — that is a DIFFERENT category, so
// this file stops at page 140.
//
// CORRECTION (controller, post-extraction): the original extraction agent overran its boundary
// and included FDT-1304, 1305, 1306, 1307, 1308, 1309, 1328, 1310, 1311 (Jointers/Flood/Linear
// lights), which the magnetic-slim-flexi.ts extraction agent independently confirmed belong to
// the NEXT category (its own scout verified it began exactly at the true page-141 title card).
// Those 9 duplicate entries were removed from this file to resolve the overlap; they remain in
// magnetic-slim-flexi.ts as the authoritative source.
//
// Notes / ambiguities:
// - FDT-1157 (Magnetic Movable Linear Light) and FDT-1158 (Magnetic Flood Light) show only a
//   single Watt value (12W) with no depth/cutout/dimension/length field on the page — omitted per spec.
// - FDT-1159 (Magnetic Degree Track Light) shows two watt tiers (10W, 20W) with no dimension/depth/cutout shown.
// - FDT-1161, FDT-1162 (Magnetic Track Bar) and FDT-1301/1302/1303 show meter lengths as color-swatch-adjacent
//   text ("1 Meter | 2 Meter | 3 Meter") — captured as `length` with the first value, watt omitted (none shown).
// - FDT-1167 (Magnetic Ring) shows only a physical dimension callout (100mm x 1000mm) with no watt/CCT at all —
//   treated as `dimension` combining both measurements as printed.
// - FDT-1304/1305/1306/1307 (Magnetic Jointer) are accessories with only a Dimension field, no watt/CCT.
// - FDT-1308/1309/1328/1310/1311 show "CCT" as a single color-chip-style CCT indicator (not full 3K/4K/5K/6K
//   spread) — recorded as cct: ["CCT"].
// - All color swatches for this whole run are solid black circles — colors: ["black"] throughout.

export const magneticTrack35mmVariants: Variant[] = [
  {
    code: "FDT-1155",
    name: "Magnetic Flood Light",
    colors: ["black"],
    cct: ["3K", "4K", "5K", "6K", "CCT"],
    watt: ["10W", "20W", "30W"],
    dimension: "300 mm",
    src: "/images/products/fdt-1155.jpg",
    alt: "FIDATO FDT-1155 magnetic track light product photo",
  },
  {
    code: "FDT-1156",
    name: "Magnetic Linear Light",
    colors: ["black"],
    cct: ["3K", "4K", "5K", "6K", "CCT"],
    watt: ["12W", "24W"],
    dimension: "220 mm",
    src: "/images/products/fdt-1156.jpg",
    alt: "FIDATO FDT-1156 magnetic track light product photo",
  },
  {
    code: "FDT-1157",
    name: "Magnetic Movable Linear Light",
    colors: ["black"],
    cct: ["3K", "4K", "5K", "6K", "CCT"],
    watt: ["12W"],
    src: "/images/products/fdt-1157.jpg",
    alt: "FIDATO FDT-1157 magnetic track light product photo",
  },
  {
    code: "FDT-1158",
    name: "Magnetic Flood Light",
    colors: ["black"],
    cct: ["3K", "4K", "5K", "6K", "CCT"],
    watt: ["12W"],
    src: "/images/products/fdt-1158.jpg",
    alt: "FIDATO FDT-1158 magnetic track light product photo",
  },
  {
    code: "FDT-1159",
    name: "Magnetic Degree Track Light",
    colors: ["black"],
    cct: ["3K", "4K", "5K", "6K", "CCT"],
    watt: ["10W", "20W"],
    src: "/images/products/fdt-1159.jpg",
    alt: "FIDATO FDT-1159 magnetic track light product photo",
  },
  {
    code: "FDT-1160",
    name: "Magnetic Hanging Light",
    colors: ["black"],
    cct: ["3K", "4K", "5K", "6K", "CCT"],
    watt: ["10W"],
    dimension: "300 mm",
    src: "/images/products/fdt-1160.jpg",
    alt: "FIDATO FDT-1160 magnetic track light product photo",
  },
  {
    code: "FDT-1161",
    name: "Magnetic Track Bar",
    colors: ["black"],
    cct: [],
    watt: [],
    length: "1 Meter",
    src: "/images/products/fdt-1161.jpg",
    alt: "FIDATO FDT-1161 magnetic track light product photo",
  },
  {
    code: "FDT-1162",
    name: "Magnetic Track Bar",
    colors: ["black"],
    cct: [],
    watt: [],
    length: "1 Meter",
    src: "/images/products/fdt-1162.jpg",
    alt: "FIDATO FDT-1162 magnetic track light product photo",
  },
  {
    code: "FDT-1163",
    name: "Magnetic Driver",
    colors: ["black"],
    cct: [],
    watt: ["100 W", "200W"],
    dimension: "220 mm",
    src: "/images/products/fdt-1163.jpg",
    alt: "FIDATO FDT-1163 magnetic track light product photo",
  },
  {
    code: "FDT-1164",
    name: "Magnetic Arch Flood Light",
    colors: ["black"],
    cct: ["3K", "4K", "5K", "6K"],
    watt: ["12W"],
    dimension: "360mm",
    src: "/images/products/fdt-1164.jpg",
    alt: "FIDATO FDT-1164 magnetic track light product photo",
  },
  {
    code: "FDT-1165",
    name: "Magnetic Arch Linear Light",
    colors: ["black"],
    cct: ["3K", "4K", "5K", "6K"],
    watt: ["12W"],
    dimension: "360mm",
    src: "/images/products/fdt-1165.jpg",
    alt: "FIDATO FDT-1165 magnetic track light product photo",
  },
  {
    code: "FDT-1166",
    name: "Magnetic Arch Track Light",
    colors: ["black"],
    cct: ["3K", "4K", "5K", "6K"],
    watt: ["12W"],
    dimension: "110mm",
    src: "/images/products/fdt-1166.jpg",
    alt: "FIDATO FDT-1166 magnetic track light product photo",
  },
  {
    code: "FDT-1167",
    name: "Magnetic Ring",
    colors: ["black"],
    cct: [],
    watt: [],
    dimension: "100mm x 1000mm",
    src: "/images/products/fdt-1167.jpg",
    alt: "FIDATO FDT-1167 magnetic track light product photo",
  },
  {
    code: "FDT-1168",
    name: "Magnetic Ring Light",
    colors: ["black"],
    cct: [],
    watt: [],
    dimension: "100mm x 1000mm",
    src: "/images/products/fdt-1168.jpg",
    alt: "FIDATO FDT-1168 magnetic track light product photo",
  },
  {
    code: "FDT-1169",
    name: "Magnetic Arc Driver",
    colors: ["black"],
    cct: [],
    watt: ["100 W"],
    dimension: "285mm",
    src: "/images/products/fdt-1169.jpg",
    alt: "FIDATO FDT-1169 magnetic track light product photo",
  },
  {
    code: "FDT-1301",
    name: "Magnetic Track Bar",
    colors: ["black"],
    cct: [],
    watt: [],
    length: "1 Meter",
    src: "/images/products/fdt-1301.jpg",
    alt: "FIDATO FDT-1301 magnetic track light product photo",
  },
  {
    code: "FDT-1302",
    name: "Magnetic Track Bar",
    colors: ["black"],
    cct: [],
    watt: [],
    length: "2 Meter",
    src: "/images/products/fdt-1302.jpg",
    alt: "FIDATO FDT-1302 magnetic track light product photo",
  },
  {
    code: "FDT-1303",
    name: "Magnetic Track Bar",
    colors: ["black"],
    cct: [],
    watt: [],
    length: "3 Meter",
    src: "/images/products/fdt-1303.jpg",
    alt: "FIDATO FDT-1303 magnetic track light product photo",
  },
];
