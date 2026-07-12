import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";

// One-time registration shared by every client component that animates.
// registerPlugin and CustomEase.create are both idempotent.
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, CustomEase);
  // Same curve as the design's cubic-bezier(0.22, 1, 0.36, 1)
  CustomEase.create("luxe", "0.22, 1, 0.36, 1");
}

export { gsap, ScrollTrigger };
