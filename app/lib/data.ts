import type { Variant } from "./product-variants/types";
import { spotButtonTrackVariants } from "./product-variants/spot-button-track-light";
import { movableLightVariants } from "./product-variants/movable-light";
import { downlighterVariants } from "./product-variants/downlighter";
import { cobLightVariants } from "./product-variants/cob-light";
import { linearLightVariants } from "./product-variants/linear-light";
import { surfaceLightVariants } from "./product-variants/surface-light";
import { magneticTrack35mmVariants } from "./product-variants/magnetic-track-35mm";
import { magneticSlimFlexiVariants } from "./product-variants/magnetic-slim-flexi";
import { applicationLightVariants } from "./product-variants/application-light";
import { ledStripDriversVariants } from "./product-variants/led-strip-drivers";

export type { Variant } from "./product-variants/types";

export type NavItem = { href: string; label: string };

export const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

/**
 * All photography is from Pexels (free to use under the Pexels license,
 * no attribution required). Source page: https://www.pexels.com/photo/{id}/
 */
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

const catalogue: [string, string, string, number][] = [
  [
    "Spot Light / Button Light / Track Light",
    "Button, spot and track systems",
    "Row of black directional spotlights mounted on an industrial track, glowing warm against a dark ceiling",
    675968,
  ],
  [
    "Movable Light",
    "Recessed & surface, 360° directional",
    "Black adjustable swing-arm wall lamps with conical shades on a stone wall",
    35898815,
  ],
  [
    "Downlighter",
    "Recessed, glare-free light",
    "Recessed round downlight set into a dark coffered ceiling, photographed in monochrome",
    30294841,
  ],
  [
    "COB Light",
    "High-output chip-on-board LEDs",
    "Close-up of a black COB LED spotlight fixture with a visible chip-on-board light source",
    10196700,
  ],
  [
    "Linear Light / Dual / Triple",
    "Single, dual and triple profiles",
    "Warm linear LED profiles running along a copper-toned architectural ceiling",
    30644177,
  ],
  [
    "Surface Light",
    "Mounted, architectural forms",
    "Minimal black surface-mounted lamp casting a soft shadow on a white wall",
    8243138,
  ],
  [
    "Magnetic Light — Track Series 35mm",
    "Modular magnetic track system",
    "Black modular track spotlights snapped onto a slim ceiling rail, in monochrome",
    9423268,
  ],
  [
    "Magnetic Light — 5mm Ultra Slim & Flexi Belt",
    "Ultra slim & flexi belt series",
    "Ultra-slim vertical light bar glowing warm white against a dark background",
    13870949,
  ],
  [
    "Application Light",
    "Task and feature lighting",
    "Sculptural wall sconce washed by dappled daylight on a pale plaster wall",
    33822837,
  ],
  [
    "LED Strip, Drivers, Remotes & Onyx LED Sheet",
    "Strips, drivers, remotes and Onyx sheet",
    "Thin LED strip lines glowing across a dark ribbed surface",
    2156723,
  ],
];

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

const variantsBySlug: Record<string, Variant[]> = {
  "spot-button-track-light": spotButtonTrackVariants,
  "movable-light": movableLightVariants,
  downlighter: downlighterVariants,
  "cob-light": cobLightVariants,
  "linear-light": linearLightVariants,
  "surface-light": surfaceLightVariants,
  "magnetic-track-35mm": magneticTrack35mmVariants,
  "magnetic-slim-flexi": magneticSlimFlexiVariants,
  "application-light": applicationLightVariants,
  "led-strip-drivers": ledStripDriversVariants,
};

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

// Same picks as the design: Magnetic Track 35mm, Linear Light, Downlighter
export const featured = [products[6], products[4], products[2]];

export type Space = { name: string; desc: string; src: string; alt: string; pexelsId: number };

export const spaces: Space[] = [
  {
    name: "Residential",
    desc: "Warmth and intimacy for the spaces you live in.",
    src: "/images/app-1.jpg",
    alt: "Dark, warmly lit residential interior with backlit shelving and track spotlights",
    pexelsId: 13722886,
  },
  {
    name: "Retail",
    desc: "Precision accents that make product the hero.",
    src: "/images/app-2.jpg",
    alt: "Minimal fashion boutique with garments lit by sculptural pendant lights",
    pexelsId: 5531709,
  },
  {
    name: "Hospitality",
    desc: "Layered, atmospheric light that sets the mood.",
    src: "/images/app-3.jpg",
    alt: "Hotel lounge with leather armchairs bathed in layered warm light",
    pexelsId: 18313776,
  },
  {
    name: "Workspace",
    desc: "Clean, glare-free light for focus and clarity.",
    src: "/images/app-4.jpg",
    alt: "Modern office workspace beneath slim black cylindrical pendant downlights",
    pexelsId: 13068366,
  },
];

export type Stat = { value: number; suffix: string; label: string };

export const stats: Stat[] = [
  { value: 1000, suffix: "+", label: "Projects completed in Ahmedabad" },
  { value: 2500, suffix: "+", label: "Projects completed globally" },
  { value: 10, suffix: "", label: "Lighting series in the collection" },
];

export type Value = { num: string; title: string; body: string };

export const values: Value[] = [
  {
    num: "01",
    title: "Trust",
    body: "Each fixture is engineered for performance, reliability and durability  so the light you invest in endures.",
  },
  {
    num: "02",
    title: "Precision",
    body: "Every design decision, from lens to finish, is made with intention and exactitude.",
  },
  {
    num: "03",
    title: "Creativity",
    body: "We design for visionaries architects, designers and clients who see beyond the ordinary.",
  },
];

export const marqueeNames = catalogue.map(([name]) => name);

// From the printed FIDATO catalogue ("Lighting the Extraordinary")
export const tagline = "Lighting the Extraordinary";

export const catalogueFile = {
  href: "/catalogue/FIDATO-Catalogue.pdf",
  label: "Download catalogue",
  meta: "PDF · 52 MB",
};

export const contactInfo = {
  phone: "+91 63521 61220",
  phoneHref: "tel:+916352161220",
  email: "fidatolighting@gmail.com",
  emailHref: "mailto:fidatolighting@gmail.com",
  website: "www.fidatolighting.com",
  address: "2, Chandrasen Bunglows, Judges Bunglow Lane Road, Opp. Atithi Hotel, Satellite, Ahmedabad 380015",
};

export const industries = [
  "Residential",
  "Commercial",
  "Industrial",
  "Hospitality",
  "Sports Arena",
  "Retail & Showrooms",
  "Outdoor & Landscape",
  "Educational Institutions",
  "Architectural & Façade",
  "Experience Centers & Galleries",
];

export const heroImage = {
  src: "/images/hero-home.jpg",
  alt: "Dramatic dark lounge interior washed in warm architectural cove lighting",
  pexelsId: 13722826,
};

// Hero slideshow — the first slide is the original Pexels hero; the rest are
// client-supplied renders dropped into public/ and cropped to match.
export const heroSlides = [
  // heroImage,
  {
    src: "/images/hero-2.jpg",
    alt: "Elegant double-height living room at dusk with a grand crystal chandelier and city skyline view",
  },
  {
    src: "/images/hero-3.jpg",
    alt: "Golden hour in a luxe dining room lit by three sculptural pendant lights",
  },
  {
    src: "/images/hero-4.jpg",
    alt: "Luxurious penthouse living room at dusk with layered chandelier, cove and accent lighting",
  },
];

export const featureMagneticImage = {
  src: "/images/feature-magnetic.jpg",
  alt: "Black magnetic track spotlights over a dark living space with a backlit display wall",
  pexelsId: 13722888,
};

export const bespokeImage = {
  src: "/images/bespoke-home.jpg",
  alt: "Sculptural geometric pendant light glowing against a black backdrop",
  pexelsId: 35279523,
};

export const aboutStudioImage = {
  src: "/images/about-studio.jpg",
  alt: "Two lighting designers reviewing drawings together at a studio workbench",
  pexelsId: 7774257,
};

export const careersTeamImage = {
  src: "/images/careers-team.jpg",
  alt: "The FIDATO team collaborating warmly around a studio table",
  pexelsId: 3184291,
};

export type Perk = { num: string; title: string; body: string };

export const perks: Perk[] = [
  {
    num: "01",
    title: "Craft over convention",
    body: "Work on fixtures that leave the ordinary behind — from magnetic track systems to fully bespoke commissions, every brief is a design problem worth solving properly.",
  },
  {
    num: "02",
    title: "Room to grow",
    body: "A young, ambitious studio means real ownership early — you'll ship work that ends up in real spaces, not slide decks.",
  },
  {
    num: "03",
    title: "Learn the whole craft",
    body: "From product engineering to lighting design to client delivery, we work close enough to the full process that you pick up more than one discipline.",
  },
  {
    num: "04",
    title: "A studio, not a hierarchy",
    body: "Small team, direct access to decisions, and a culture that values precision and creative judgement over process for its own sake.",
  },
];

export type Department = { name: string; desc: string };

export const departments: Department[] = [
  { name: "Product & Design", desc: "Fixture design, CMF, technical drawings" },
  { name: "Engineering", desc: "LED, drivers, controls and manufacturing" },
  { name: "Sales & Trade", desc: "Dealer, architect and project relationships" },
  { name: "Operations", desc: "Supply chain, logistics, quality" },
];

export type JobOpening = {
  title: string;
  openings: number;
  experience: string;
  responsibilities: string;
  skills: string;
};

export const jobOpenings: JobOpening[] = [
  {
    title: "Digital Marketing Executive",
    openings: 1,
    experience: "2yr - 3yr",
    responsibilities:
      "Manage social media, paid ads, content marketing, lead generation, campaign execution.",
    skills: "Meta Ads, Google Ads, Canva, Content Creation, Communication",
  },
  {
    title: "SEO Executive",
    openings: 1,
    experience: "2yr - 3yr",
    responsibilities: "Handle website SEO, keyword research, Google ranking, backlink creation, analytics.",
    skills: "SEO Tools, Google Analytics, Keyword Research, Technical SEO",
  },
  {
    title: "Receptionist (Female)",
    openings: 1,
    experience: "2yr - 3yr",
    responsibilities: "Manage front desk, client coordination, calls, visitor handling, scheduling meetings.",
    skills: "Communication, Professional Etiquette, MS Office",
  },
  {
    title: "Delivery & Assembly",
    openings: 3,
    experience: "1yr +",
    responsibilities: "Product delivery, installation, assembly of lighting products, site coordination.",
    skills: "Basic Electrical Knowledge, Teamwork, Physical Handling",
  },
  {
    title: "Accountant",
    openings: 1,
    experience: "2yr - 3yr",
    responsibilities: "Manage GST, invoices, vendor payments, bookkeeping, salary records, financial reporting.",
    skills: "Tally, GST Filing, Excel, Accounting Knowledge",
  },
  {
    title: "Sourcing Expert",
    openings: 1,
    experience: "2yr - 3yr",
    responsibilities: "Vendor management, material sourcing, pricing negotiation, procurement planning.",
    skills: "Negotiation, Vendor Handling, Procurement Knowledge",
  },
  {
    title: "Office Boy",
    openings: 1,
    experience: "-",
    responsibilities: "Office maintenance, pantry support, document handling, courier assistance.",
    skills: "Discipline, Time Management",
  },
  {
    title: "Project Manager",
    openings: 3,
    experience: "2yr - 3yr",
    responsibilities: "Handle project execution, timelines, site coordination, client communication.",
    skills: "Leadership, Project Coordination, Communication",
  },
  {
    title: "Sales Executive",
    openings: 10,
    experience: "2yr - 3yr",
    responsibilities: "Generate leads, client meetings, follow-ups, sales closure, relationship management.",
    skills: "Sales Skills, Presentation, Negotiation",
  },
  {
    title: "Floor / Experience Center Incharge (Female)",
    openings: 1,
    experience: "2yr - 3yr",
    responsibilities: "Manage experience center operations, customer handling, display maintenance.",
    skills: "Customer Service, Team Management",
  },
  {
    title: "Lighting Expert",
    openings: 1,
    experience: "2yr - 3yr",
    responsibilities: "Lighting consultation, technical guidance, lighting calculations, design support.",
    skills: "Lighting Design, Technical Knowledge, AutoCAD/DIALux",
  },
];
