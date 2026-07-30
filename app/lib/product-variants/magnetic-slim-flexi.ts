import type { Variant } from "./types";

// Category: Magnetic Light — 5mm Ultra Slim & Flexi Belt Series
// Pages 141-155 of FIDATO-Catalogue.pdf (title card at 141, next title card "Application Light" at 156)
// Notes / ambiguities:
// - All variants show only a single black color swatch (circle) unless noted otherwise.
// - "CCT" chip appears as a small yellow circle labeled "CCT" on most pages; treated as cct: ["CCT"].
// - Several accessory pages (Jointers, Driver, Remote, Driver Box) have no CCT/Watt shown - CCT omitted where absent, watt omitted where absent.
// - FDT-1336 "Magnetic Jointer" shows dimension "38.8x36x10.5 mm" and a CCT chip + black swatch (unusual for a jointer, but printed that way).
// - FDT-1355 "Magnetic Controller" shows a gunmetal/dark-metal knurled ring visually, but swatch printed is black; kept as "black" per printed swatch, flagged as uncertain.
// - Pages 141 (first of batch) began mid-category with Magnetic Jointer FDT-1304, confirming category start before this batch's first page; extraction began exactly at title card page 141 content immediately following it.

export const magneticSlimFlexiVariants: Variant[] = [
  { code: "FDT-1304", name: "Magnetic Jointer", colors: ["black"], cct: [], watt: [], dimension: "30x30x5 mm", src: "/images/products/fdt-1304.jpg", alt: "FIDATO FDT-1304 magnetic slim light product photo" },
  { code: "FDT-1305", name: "Magnetic Jointer", colors: ["black"], cct: [], watt: [], dimension: "45x45x5 mm", src: "/images/products/fdt-1305.jpg", alt: "FIDATO FDT-1305 magnetic slim light product photo" },
  { code: "FDT-1306", name: "Magnetic Jointer", colors: ["black"], cct: [], watt: [], dimension: "60x45x5 mm", src: "/images/products/fdt-1306.jpg", alt: "FIDATO FDT-1306 magnetic slim light product photo" },
  { code: "FDT-1307", name: "Magnetic Jointer", colors: ["black"], cct: [], watt: [], dimension: "25x25x30 mm", src: "/images/products/fdt-1307.jpg", alt: "FIDATO FDT-1307 magnetic slim light product photo" },
  { code: "FDT-1308", name: "Magnetic Flood Light", colors: ["black"], cct: ["CCT"], watt: ["12W"], dimension: "300x32x11 mm", src: "/images/products/fdt-1308.jpg", alt: "FIDATO FDT-1308 magnetic slim light product photo" },
  { code: "FDT-1309", name: "Magnetic Flood Light", colors: ["black"], cct: ["CCT"], watt: ["24W"], dimension: "600x32x11 mm", src: "/images/products/fdt-1309.jpg", alt: "FIDATO FDT-1309 magnetic slim light product photo" },
  { code: "FDT-1328", name: "Magnetic Flood Light", colors: ["black"], cct: ["CCT"], watt: ["36W"], dimension: "900x32x11 mm", src: "/images/products/fdt-1328.jpg", alt: "FIDATO FDT-1328 magnetic slim light product photo" },
  { code: "FDT-1310", name: "Magnetic Linear Light", colors: ["black"], cct: ["CCT"], watt: ["10W"], dimension: "240x32x11 mm", src: "/images/products/fdt-1310.jpg", alt: "FIDATO FDT-1310 magnetic slim light product photo" },
  { code: "FDT-1311", name: "Magnetic Linear Light", colors: ["black"], cct: ["CCT"], watt: ["20W"], dimension: "468x32x11 mm", src: "/images/products/fdt-1311.jpg", alt: "FIDATO FDT-1311 magnetic slim light product photo" },
  { code: "FDT-1313", name: "Magnetic Movable Linear Light", colors: ["black"], cct: ["CCT"], watt: ["10W"], dimension: "140x35x105 mm", src: "/images/products/fdt-1313.jpg", alt: "FIDATO FDT-1313 magnetic slim light product photo" },
  { code: "FDT-1314", name: "Magnetic Movable Linear Light", colors: ["black"], cct: ["CCT"], watt: ["20W"], dimension: "270x35x105 mm", src: "/images/products/fdt-1314.jpg", alt: "FIDATO FDT-1314 magnetic slim light product photo" },
  { code: "FDT-1315", name: "Magnetic Track Light", colors: ["black"], cct: ["CCT"], watt: ["7W"], dimension: "26x90x145 mm", src: "/images/products/fdt-1315.jpg", alt: "FIDATO FDT-1315 magnetic slim light product photo" },
  { code: "FDT-1316", name: "Magnetic Track Light", colors: ["black"], cct: ["CCT"], watt: ["12W"], dimension: "48x150x205 mm", src: "/images/products/fdt-1316.jpg", alt: "FIDATO FDT-1316 magnetic slim light product photo" },
  { code: "FDT-1317", name: "Magnetic Cylinder Light", colors: ["black"], cct: ["CCT"], watt: ["7W"], dimension: "54x75 mm", src: "/images/products/fdt-1317.jpg", alt: "FIDATO FDT-1317 magnetic slim light product photo" },
  { code: "FDT-1318", name: "Magnetic Movable Cylinder Light", colors: ["black"], cct: ["CCT"], watt: ["7W"], dimension: "54x63x98 mm", src: "/images/products/fdt-1318.jpg", alt: "FIDATO FDT-1318 magnetic slim light product photo" },
  { code: "FDT-1319", name: "Magnetic Highlighter", colors: ["black"], cct: ["CCT"], watt: ["6W"], dimension: "48x35x60 mm", src: "/images/products/fdt-1319.jpg", alt: "FIDATO FDT-1319 magnetic slim light product photo" },
  { code: "FDT-1320", name: "Magnetic Highlighter", colors: ["black"], cct: ["CCT"], watt: ["6W"], dimension: "48x35x60 mm", src: "/images/products/fdt-1320.jpg", alt: "FIDATO FDT-1320 magnetic slim light product photo" },
  { code: "FDT-1321", name: "Magnetic Hanging Light", colors: ["black"], cct: ["CCT"], watt: ["7W"], dimension: "72x110 mm", src: "/images/products/fdt-1321.jpg", alt: "FIDATO FDT-1321 magnetic slim light product photo" },
  { code: "FDT-1322", name: "Magnetic Hanging Light", colors: ["black"], cct: ["CCT"], watt: ["7W"], dimension: "62x90 mm", src: "/images/products/fdt-1322.jpg", alt: "FIDATO FDT-1322 magnetic slim light product photo" },
  { code: "FDT-1323", name: "Magnetic Tubler", colors: ["black"], cct: ["CCT"], watt: ["5W"], dimension: "22x500 mm", src: "/images/products/fdt-1323.jpg", alt: "FIDATO FDT-1323 magnetic slim light product photo" },
  { code: "FDT-1324", name: "Magnetic Tubler", colors: ["black"], cct: ["CCT"], watt: ["10W"], dimension: "22x1000 mm", src: "/images/products/fdt-1324.jpg", alt: "FIDATO FDT-1324 magnetic slim light product photo" },
  { code: "FDT-1325", name: "Magnetic Driver", colors: ["black"], cct: ["CCT"], watt: ["100W"], dimension: "32x31x282 mm", src: "/images/products/fdt-1325.jpg", alt: "FIDATO FDT-1325 magnetic slim light product photo" },
  { code: "FDT-1326", name: "Magnetic Driver", colors: ["black"], cct: ["CCT"], watt: ["200W"], dimension: "32x31x352 mm", src: "/images/products/fdt-1326.jpg", alt: "FIDATO FDT-1326 magnetic slim light product photo" },
  { code: "FDT-1327", name: "Magnetic Remote", colors: ["black"], cct: ["CCT"], watt: [], src: "/images/products/fdt-1327.jpg", alt: "FIDATO FDT-1327 magnetic slim light product photo" },
  { code: "FDT-1312", name: "Magnetic Movable Flood Light", colors: ["black"], cct: ["CCT"], watt: ["20W"], dimension: "270x35x105 mm", src: "/images/products/fdt-1312.jpg", alt: "FIDATO FDT-1312 magnetic slim light product photo" },
  { code: "FDT-1329", name: "Magnetic Rainbow Light", colors: ["black"], cct: ["CCT"], watt: ["7W"], dimension: "85x50x120 mm", src: "/images/products/fdt-1329.jpg", alt: "FIDATO FDT-1329 magnetic slim light product photo" },
  { code: "FDT-1330", name: "Magnetic Wall Washer", colors: ["black"], cct: ["CCT"], watt: ["7W"], dimension: "105x120 mm", src: "/images/products/fdt-1330.jpg", alt: "FIDATO FDT-1330 magnetic slim light product photo" },
  { code: "FDT-1331", name: "Magnetic Light", colors: ["black"], cct: ["CCT"], watt: ["7W"], dimension: "120x180 mm", src: "/images/products/fdt-1331.jpg", alt: "FIDATO FDT-1331 magnetic slim light product photo" },
  { code: "FDT-1332", name: "Magnetic Light", colors: ["black"], cct: ["CCT"], watt: ["7W"], dimension: "90x78 mm", src: "/images/products/fdt-1332.jpg", alt: "FIDATO FDT-1332 magnetic slim light product photo" },
  { code: "FDT-1333", name: "Magnetic Light", colors: ["black"], cct: ["CCT"], watt: ["10W"], dimension: "26x300 mm", src: "/images/products/fdt-1333.jpg", alt: "FIDATO FDT-1333 magnetic slim light product photo" },
  { code: "FDT-1334", name: "Magnetic Light", colors: ["black"], cct: ["CCT"], watt: ["20W"], dimension: "26x600 mm", src: "/images/products/fdt-1334.jpg", alt: "FIDATO FDT-1334 magnetic slim light product photo" },
  { code: "FDT-1335", name: "Magnetic Flexi Belt", colors: ["black"], cct: ["CCT"], watt: [], dimension: "20000x28.5x2.8 mm", src: "/images/products/fdt-1335.jpg", alt: "FIDATO FDT-1335 magnetic slim light product photo" },
  { code: "FDT-1336", name: "Magnetic Jointer", colors: ["black"], cct: ["CCT"], watt: [], dimension: "38.8x36x10.5 mm", src: "/images/products/fdt-1336.jpg", alt: "FIDATO FDT-1336 magnetic slim light product photo" },
  { code: "FDT-1337", name: "Magnetic Jointer", colors: ["black"], cct: ["CCT"], watt: [], dimension: "38.8x36x10.5 mm", src: "/images/products/fdt-1337.jpg", alt: "FIDATO FDT-1337 magnetic slim light product photo" },
  { code: "FDT-1338", name: "Magnetic Jointer", colors: ["black"], cct: ["CCT"], watt: [], dimension: "44x33x30 mm", src: "/images/products/fdt-1338.jpg", alt: "FIDATO FDT-1338 magnetic slim light product photo" },
  { code: "FDT-1339", name: "Magnetic Jointer", colors: ["black"], cct: ["CCT"], watt: [], dimension: "38.8x36x10.5 mm", src: "/images/products/fdt-1339.jpg", alt: "FIDATO FDT-1339 magnetic slim light product photo" },
  { code: "FDT-1340", name: "Magnetic Jointer", colors: ["black"], cct: ["CCT"], watt: [], dimension: "50x36.5x7 mm", src: "/images/products/fdt-1340.jpg", alt: "FIDATO FDT-1340 magnetic slim light product photo" },
  { code: "FDT-1341", name: "Magnetic Jointer", colors: ["black"], cct: ["CCT"], watt: [], dimension: "65x45 mm", src: "/images/products/fdt-1341.jpg", alt: "FIDATO FDT-1341 magnetic slim light product photo" },
  { code: "FDT-1342", name: "Magnetic Jointer", colors: ["black"], cct: ["CCT"], watt: [], dimension: "65x85 mm", src: "/images/products/fdt-1342.jpg", alt: "FIDATO FDT-1342 magnetic slim light product photo" },
  { code: "FDT-1343", name: "Magnetic Jointer", colors: ["black"], cct: ["CCT"], watt: [], dimension: "86x40 mm", src: "/images/products/fdt-1343.jpg", alt: "FIDATO FDT-1343 magnetic slim light product photo" },
  { code: "FDT-1344", name: "Magnetic Jointer", colors: ["black"], cct: ["CCT"], watt: [], dimension: "32x10x7.5 mm", src: "/images/products/fdt-1344.jpg", alt: "FIDATO FDT-1344 magnetic slim light product photo" },
  { code: "FDT-1345", name: "Magnetic Jointer", colors: ["black"], cct: ["CCT"], watt: [], dimension: "34x18x11 mm", src: "/images/products/fdt-1345.jpg", alt: "FIDATO FDT-1345 magnetic slim light product photo" },
  { code: "FDT-1346", name: "Magnetic Driver", colors: ["black"], cct: ["CCT"], watt: ["200W"], dimension: "154x80x25 mm", src: "/images/products/fdt-1346.jpg", alt: "FIDATO FDT-1346 magnetic slim light product photo" },
  { code: "FDT-1347", name: "Magnetic Driver BOx", colors: ["black"], cct: ["CCT"], watt: [], dimension: "250x90x45 mm", src: "/images/products/fdt-1347.jpg", alt: "FIDATO FDT-1347 magnetic slim light product photo" },
  { code: "FDT-1348", name: "Magnetic Light", colors: ["black"], cct: ["CCT"], watt: ["12W"], dimension: "200x135 mm", src: "/images/products/fdt-1348.jpg", alt: "FIDATO FDT-1348 magnetic slim light product photo" },
  { code: "FDT-1349", name: "Magnetic Light", colors: ["black"], cct: ["CCT"], watt: ["12W"], dimension: "350x85 mm", src: "/images/products/fdt-1349.jpg", alt: "FIDATO FDT-1349 magnetic slim light product photo" },
  { code: "FDT-1350", name: "Magnetic Light", colors: ["black"], cct: ["CCT"], watt: ["20W"], dimension: "600x160 mm", src: "/images/products/fdt-1350.jpg", alt: "FIDATO FDT-1350 magnetic slim light product photo" },
  { code: "FDT-1351", name: "Magnetic Light", colors: ["black"], cct: ["CCT"], watt: ["4W"], dimension: "100 mm", src: "/images/products/fdt-1351.jpg", alt: "FIDATO FDT-1351 magnetic slim light product photo" },
  { code: "FDT-1352", name: "Magnetic Light", colors: ["black"], cct: ["CCT"], watt: ["7W"], dimension: "150 mm", src: "/images/products/fdt-1352.jpg", alt: "FIDATO FDT-1352 magnetic slim light product photo" },
  { code: "FDT-1353", name: "Magnetic Light", colors: ["black"], cct: ["CCT"], watt: ["7W"], dimension: "200 mm", src: "/images/products/fdt-1353.jpg", alt: "FIDATO FDT-1353 magnetic slim light product photo" },
  { code: "FDT-1354", name: "Magnetic Speaker", colors: ["black"], cct: ["CCT"], watt: ["10W"], dimension: "65x75 mm", src: "/images/products/fdt-1354.jpg", alt: "FIDATO FDT-1354 magnetic slim light product photo" },
  { code: "FDT-1355", name: "Magnetic Controller", colors: ["black"], cct: ["CCT"], watt: [], dimension: "70x62 mm", src: "/images/products/fdt-1355.jpg", alt: "FIDATO FDT-1355 magnetic slim light product photo" },
];
