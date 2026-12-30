import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { AllServices } from "@/components/menu";
import { MotionToggle } from "@/components/motion";
import { skyScript } from "@/components/scene";
import { SmartSearch } from "@/components/smart-search";
import { Visits } from "@/components/visits";
import "./globals.css";

// Trimmed copies keep the page light; README says how to rebuild them.
const latin = localFont({ src: "./fonts/anek-latin.woff2", weight: "400 800", variable: "--latin", declarations: [{ prop: "font-stretch", value: "100% 118%" }] });
// Holds only the letters used in service names. Other Hindi text uses the phone's own font.
const deva = localFont({ src: "./fonts/anek-devanagari-labels.woff2", weight: "500 800", variable: "--deva", adjustFontFallback: false });

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title: { default: "Suvidha: roz ke kaam ki free services", template: "%s | Suvidha" },
  description: "PIN code, IFSC, mausam, currency, sone ka bhaav, chhuttiyan, radio aur aur bhi. Free, bina login.",
};
export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi-Latn" className={`${latin.variable} ${deva.variable}`} data-sky="day" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: skyScript }} />
        <a className="skip" href="#content">Seedhe content par jaiye</a>
        <header className="bar">
          <Link href="/" className="brand"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 28V15a12 12 0 0 1 24 0v13h-6V16a6 6 0 0 0-12 0v12z" /><circle cx="16" cy="24" r="4" /></svg>Suvidha <span lang="hi">सुविधा</span></Link>
          <SmartSearch />
          <AllServices />
          <MotionToggle />
        </header>
        <div id="content">{children}</div>
        <footer>
          <p>Suvidha ek independent website hai. Ye Indian Railways, India Post, RBI ya kisi sarkari vibhag ki website nahi hai. Zaroori kaam se pehle jaankari official source par confirm kijiye.</p>
          <p>Aapki search ka jawab sidhe data dene wali service se aata hai, isliye aapki search us service tak jaati hai. Suvidha use save nahi karta. Kitne log kaunsa page kholte hain, ye Vercel Analytics bina cookie ke ginta hai.</p>
          <MotionToggle />
        </footer>
        <Visits />
      </body>
    </html>
  );
}
