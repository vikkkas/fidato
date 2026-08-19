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
  { value: 10, suffix: "+", label: "Lighting series in the collection" },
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
  email: "contact@fidatolightings.com",
  emailHref: "mailto:contact@fidatolightings.com",
  website: "www.fidatolightings.com",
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
  slug: string;
  title: string;
  department: string;
  openings: number;
  experience: string;
  location: string;
  summary: string;
  responsibilities: string[];
  skills: string[];
};

function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/[()/]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const rawJobOpenings: Omit<JobOpening, "slug">[] = [
  {
    title: "Digital Marketing Executive",
    department: "Marketing",
    openings: 1,
    experience: "2–3 years",
    location: "Ahmedabad, Studio HQ",
    summary:
      "Own the studio's presence across paid and organic channels, turning campaigns into qualified leads for the sales team.",
    responsibilities: [
      "Plan and run paid campaigns across Meta Ads and Google Ads",
      "Manage social media content calendar and posting cadence",
      "Produce content for campaigns, launches and product features",
      "Generate and qualify leads for the sales pipeline",
      "Execute end-to-end marketing campaigns and report on performance",
    ],
    skills: ["Meta Ads", "Google Ads", "Canva", "Content Creation", "Communication"],
  },
  {
    title: "SEO Executive",
    department: "Marketing",
    openings: 1,
    experience: "2–3 years",
    location: "Ahmedabad, Studio HQ",
    summary:
      "Grow organic visibility for the FIDATO site and catalogue through disciplined, technically sound SEO work.",
    responsibilities: [
      "Own on-page and technical SEO across the website",
      "Run keyword research to guide content and page structure",
      "Improve Google ranking for priority product and category pages",
      "Build and maintain a quality backlink profile",
      "Track performance with analytics and report monthly progress",
    ],
    skills: ["SEO Tools", "Google Analytics", "Keyword Research", "Technical SEO"],
  },
  {
    title: "Receptionist",
    department: "Operations",
    openings: 1,
    experience: "2–3 years",
    location: "Ahmedabad, Studio HQ",
    summary: "The first point of contact for the studio — setting the tone for every client and visitor who walks in.",
    responsibilities: [
      "Manage the front desk and greet visitors and clients",
      "Handle incoming calls and route enquiries appropriately",
      "Coordinate and schedule meetings across teams",
      "Support day-to-day client coordination",
    ],
    skills: ["Communication", "Professional Etiquette", "MS Office"],
  },
  {
    title: "Delivery & Assembly",
    department: "Operations",
    openings: 3,
    experience: "1+ years",
    location: "Ahmedabad, site-based",
    summary: "Get fixtures from the studio into finished spaces — safely installed and assembled to spec.",
    responsibilities: [
      "Deliver lighting products to client and project sites",
      "Install and assemble fixtures on site",
      "Coordinate timing and logistics with the project team",
      "Handle products with care during transport and installation",
    ],
    skills: ["Basic Electrical Knowledge", "Teamwork", "Physical Handling"],
  },
  {
    title: "Accountant",
    department: "Finance",
    openings: 1,
    experience: "2–3 years",
    location: "Ahmedabad, Studio HQ",
    summary: "Keep the studio's books precise and compliant as the business scales.",
    responsibilities: [
      "Manage GST filings and compliance",
      "Process invoices and vendor payments",
      "Maintain bookkeeping and salary records",
      "Prepare financial reports for management",
    ],
    skills: ["Tally", "GST Filing", "Excel", "Accounting Knowledge"],
  },
  {
    title: "Sourcing Expert",
    department: "Operations",
    openings: 1,
    experience: "2–3 years",
    location: "Ahmedabad, Studio HQ",
    summary: "Manage the vendor relationships and material pipeline that keep production honest and on time.",
    responsibilities: [
      "Manage vendor relationships and onboarding",
      "Source materials and components for production",
      "Negotiate pricing and terms with suppliers",
      "Plan procurement against project timelines",
    ],
    skills: ["Negotiation", "Vendor Handling", "Procurement Knowledge"],
  },
  {
    title: "Office Boy",
    department: "Operations",
    openings: 1,
    experience: "Fresher friendly",
    location: "Ahmedabad, Studio HQ",
    summary: "Keep the studio running smoothly day to day.",
    responsibilities: [
      "Maintain office cleanliness and upkeep",
      "Support pantry and hospitality needs",
      "Handle document filing and courier drop-offs/pickups",
    ],
    skills: ["Discipline", "Time Management"],
  },
  {
    title: "Project Manager",
    department: "Projects",
    openings: 3,
    experience: "2–3 years",
    location: "Ahmedabad, site + studio",
    summary: "Own project execution end to end — from timeline to site coordination to client sign-off.",
    responsibilities: [
      "Lead project execution and manage timelines",
      "Coordinate on-site work with vendors and installation teams",
      "Communicate progress and issues directly with clients",
      "Resolve site-level roadblocks quickly and decisively",
    ],
    skills: ["Leadership", "Project Coordination", "Communication"],
  },
  {
    title: "Business Development Executive",
    department: "Sales & Trade",
    openings: 10,
    experience: "2–3 years",
    location: "Ahmedabad, field + studio",
    summary: "Drive the studio's growth — building the dealer, architect and client relationships that turn into projects.",
    responsibilities: [
      "Generate and pursue new leads",
      "Run client meetings and presentations",
      "Follow up consistently through the sales cycle",
      "Close sales and manage ongoing client relationships",
    ],
    skills: ["Sales Skills", "Presentation", "Negotiation"],
  },
  {
    title: "Floor / Experience Center Incharge",
    department: "Sales & Trade",
    openings: 1,
    experience: "2–3 years",
    location: "Ahmedabad, Experience Center",
    summary: "Run the experience center as the physical face of the FIDATO brand.",
    responsibilities: [
      "Manage day-to-day experience center operations",
      "Handle walk-in customers and product demonstrations",
      "Maintain displays and showroom presentation",
      "Coordinate with sales on customer follow-through",
    ],
    skills: ["Customer Service", "Team Management"],
  },
  {
    title: "Lighting Expert",
    department: "Product & Design",
    openings: 1,
    experience: "2–3 years",
    location: "Ahmedabad, Studio HQ",
    summary: "Bring technical lighting expertise to client projects — from calculations to design guidance.",
    responsibilities: [
      "Provide lighting consultation for client projects",
      "Perform lighting calculations and technical planning",
      "Offer technical guidance to the design and sales teams",
      "Support design development with lighting expertise",
    ],
    skills: ["Lighting Design", "Technical Knowledge", "AutoCAD/DIALux"],
  },
];

export const jobOpenings: JobOpening[] = rawJobOpenings.map((job) => ({
  ...job,
  slug: slugifyTitle(job.title),
}));
