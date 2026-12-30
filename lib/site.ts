import type { Metadata } from "next";

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const site = host ? `https://${host}` : "http://localhost:3000";

/** Title, description, address and share card for one page. `card` names a picture in public/og. */
export function pageMeta(path: string, title: string, description: string, card: string): Metadata {
  const images = [{ url: `/og/${card}.jpg`, width: 1200, height: 630, alt: title }];
  return {
    title: { absolute: path === "/" ? title : `${title} | Suvidha` },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "Suvidha", locale: "hi_IN", url: path, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

/** Facts about the page for search engines. */
export const facts = (data: object) => ({ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") });
