import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Pagyx — 100% Offline Privacy-First PDF Suite",
    short_name: "Pagyx",
    description:
      "15 fast, private PDF tools running 100% locally in your browser. Zero uploads, zero servers.",
    start_url: "/",
    display: "standalone",
    background_color: "#0f172a",
    theme_color: "#4f46e5",
  };
}
