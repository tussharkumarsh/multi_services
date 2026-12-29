import type { Metadata, Viewport } from "next";
import { Anek_Devanagari, Anek_Latin } from "next/font/google";
import Link from "next/link";
import { MotionToggle } from "@/components/motion";
import { skyScript } from "@/components/scene";
import "./globals.css";

const latin = Anek_Latin({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--latin" });
const deva = Anek_Devanagari({ subsets: ["devanagari"], axes: ["wdth"], variable: "--deva" });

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
        <div className="bar">
          <Link href="/" className="brand"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 28V15a12 12 0 0 1 24 0v13h-6V16a6 6 0 0 0-12 0v12z" /><circle cx="16" cy="24" r="4" /></svg>Suvidha <span lang="hi">सुविधा</span></Link>
          <span className="tools"><MotionToggle /><Link href="/#services">Sabhi services</Link></span>
        </div>
        <div id="content">{children}</div>
        <footer>
          <p>Suvidha ek independent website hai. Ye Indian Railways, India Post, RBI ya kisi sarkari vibhag ki website nahi hai. Zaroori kaam se pehle jaankari official source par confirm kijiye.</p>
          <p>Aapki search ka jawab sidhe data dene wali service se aata hai, isliye aapki search us service tak jaati hai. Suvidha use save nahi karta.</p>
        </footer>
      </body>
    </html>
  );
}
