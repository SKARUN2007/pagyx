import type { MetadataRoute } from "next";
import { ALL_TOOL_ROUTES } from "@/lib/presets";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Pagyx — 100% Offline Privacy-First Toolkit",
    short_name: "Pagyx",
    description: `${ALL_TOOL_ROUTES.length.toLocaleString()}+ fast, private PDF, image, template & developer tools running 100% locally in your browser. Zero uploads, zero servers.`,
    start_url: "/",
    display: "standalone",
    background_color: "#0f172a",
    theme_color: "#4f46e5",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
