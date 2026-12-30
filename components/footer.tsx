import Link from "next/link";
import { getService, groups, services } from "@/lib/services";
import { MotionToggle } from "./motion";

export function Footer() {
  return (
    <footer>
      {/* The home page's rangoli carries on as a border. */}
      <svg className="rail" viewBox="0 0 1600 64" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <defs>
          <pattern id="border" width="80" height="64" patternUnits="userSpaceOnUse">
            <path d="M0 64a40 40 0 0 1 80 0z" className="b1" /><path d="M14 64a26 26 0 0 1 52 0z" className="b2" /><path d="M27 64a13 13 0 0 1 26 0z" className="b3" />
            <circle cx="40" cy="12" r="5" className="b2" /><circle cx="0" cy="34" r="5" className="b3" /><circle cx="80" cy="34" r="5" className="b3" />
          </pattern>
        </defs>
        <rect className="border" x="-80" width="1760" height="64" fill="url(#border)" />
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
