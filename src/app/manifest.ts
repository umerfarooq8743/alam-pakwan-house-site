import type { MetadataRoute } from "next";
import { BUSINESS } from "@/config/business";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: BUSINESS.name,
    short_name: "Alam Pakwan",
    description: BUSINESS.description,
    start_url: "/",
    display: "standalone",
    background_color: "#F9F5EC",
    theme_color: "#0B2A21",
    icons: [
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
