import type { Metadata, Viewport } from "next";
import { Anek_Devanagari, Anek_Latin } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const latin = Anek_Latin({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--latin" });
const deva = Anek_Devanagari({ subsets: ["devanagari"], axes: ["wdth"], variable: "--deva" });

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title: { default: "Suvidha: roz ke kaam ki free services", template: "%s | Suvidha" },
  description: "PIN code, IFSC, mausam, currency, sone ka bhaav, chhuttiyan, radio aur aur bhi. Free, bina login.",
};
export const viewport: Viewport = { themeColor: "#12406b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi-Latn" className={`${latin.variable} ${deva.variable}`}>
      <body>
        <a className="skip" href="#content">Seedhe content par jaiye</a>
        <div className="bar">
          <Link href="/" className="brand"><span lang="hi">सुविधा</span> Suvidha</Link>
          <Link href="/#services">Sabhi services</Link>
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
