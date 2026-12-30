import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Suvidha", short_name: "Suvidha", description: "Roz ke kaam ki free services, bina login.", lang: "hi-Latn",
    start_url: "/", display: "standalone", background_color: "#f5faf8", theme_color: "#ffffff",
    icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png" }],
  };
}
