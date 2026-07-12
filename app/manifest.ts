import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FIDATO — Architecture in Light",
    short_name: "FIDATO",
    description:
      "High-end lighting solutions for discerning clients. Lighting the Extraordinary.",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#0d0d0d",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
