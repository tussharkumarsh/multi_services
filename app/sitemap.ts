import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...services.map((s) => `/${s.slug}`), "/about"].map((path) => ({ url: site + path }));
}
