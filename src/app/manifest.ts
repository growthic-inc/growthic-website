import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Growthic | Modern Growth & Brand Architecture",
    short_name: "Growthic",
    description:
      "Growthic is a growth and brand architecture partner for high-growth tech founders, executives, and scaling enterprises.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#1a46ef",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
