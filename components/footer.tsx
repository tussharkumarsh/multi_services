import Link from "next/link";
import { getService, groups, services } from "@/lib/services";
import { MotionToggle } from "./motion";
import { Train } from "./scene";

export function Footer() {
  return (
    <footer>
      {/* The home page's viaduct carries on along the top edge. */}
      <svg className="rail" viewBox="0 0 1600 96" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <defs>
          <pattern id="rail" width="60" height="48" patternUnits="userSpaceOnUse" y="48"><path d="M0 0h60v48H51V32a21 21 0 0 0-42 0v16H0z" /></pattern>
        </defs>
        <g className="express"><g transform="scale(.8)"><Train /></g></g>
        <rect y="42" width="1600" height="7" /><rect y="48" width="1600" height="48" fill="url(#rail)" />
      </svg>
      <div className="foot">
        <div className="foot-in">
          <div className="about">
            <Link href="/" className="brand"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 28V15a12 12 0 0 1 24 0v13h-6V16a6 6 0 0 0-12 0v12z" /><circle cx="16" cy="24" r="4" /></svg>Suvidha <span lang="hi">सुविधा</span></Link>
            <p>Train status, mausam, mandi bhav, PIN code, EMI aur baaki roz ke kaam, sab ek jagah. {services.length} services, free aur bina login.</p>
            <a className="up" href="#top">Upar jaiye</a>
          </div>
          <nav aria-label="Saari services">
            {groups.map((g) => (
              <div key={g.title}>
                <h2>{g.title}</h2>
                <ul>{g.slugs.map((x) => <li key={x}><Link href={`/${x}`} prefetch={false}>{getService(x).name}</Link></li>)}</ul>
              </div>
            ))}
          </nav>
          <div className="fine">
            <p>Suvidha ek independent website hai. Ye Indian Railways, India Post, RBI ya kisi sarkari vibhag ki website nahi hai. Zaroori kaam se pehle jaankari official source par confirm kijiye.</p>
            <p><Link href="/about">Hamare baare mein</Link> <Link href="/about#privacy">Aapki privacy</Link> <Link href="/about#source">Jaankari kahan se aati hai</Link> <MotionToggle /></p>
          </div>
        </div>
      </div>
    </footer>
  );
}
