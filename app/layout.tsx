import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { PlaceButton } from "@/components/locate";
import { AllServices } from "@/components/menu";
import { MotionToggle } from "@/components/motion";
import { SmartSearch } from "@/components/smart-search";
import { Visits } from "@/components/visits";
import { site } from "@/lib/site";
import "./globals.css";

// Trimmed copies keep the page light; README says how to rebuild them.
const latin = localFont({ src: "./fonts/anek-latin.woff2", weight: "400 800", variable: "--latin", declarations: [{ prop: "font-stretch", value: "100% 118%" }] });
// Holds only the letters used in service names. Other Hindi text uses the phone's own font.
const deva = localFont({ src: "./fonts/anek-devanagari-labels.woff2", weight: "500 800", variable: "--deva", adjustFontFallback: false });

export const metadata: Metadata = {
  metadataBase: new URL(site),
  applicationName: "Suvidha",
  title: { default: "Suvidha", template: "%s | Suvidha" },
  // Proves to Google Search Console who owns the site. Removing it ends access.
  verification: { google: "pvMQ9ywdm_i3iqRrPI-FQEY0os5_0EFI30cfdySwUnU" },
  // Figures such as PIN codes and prices are not phone numbers.
  formatDetection: { telephone: false },
};
// Runs before the first paint, so stopped animations never start for a moment.
const motionScript = `try{if(localStorage.getItem("motion")==="off")document.documentElement.dataset.motion="off"}catch(e){}`;
export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi-Latn" className={`${latin.variable} ${deva.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body id="top">
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
        <a className="skip" href="#content">Seedhe content par jaiye</a>
        <header className="bar">
          <Link href="/" className="brand"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 28V15a12 12 0 0 1 24 0v13h-6V16a6 6 0 0 0-12 0v12z" /><circle cx="16" cy="24" r="4" /></svg>Suvidha <span lang="hi">सुविधा</span></Link>
          <SmartSearch />
          <PlaceButton />
          <AllServices />
          <MotionToggle />
        </header>
        <div id="content">{children}</div>
        <Footer />
        <Visits />
      </body>
    </html>
  );
}
