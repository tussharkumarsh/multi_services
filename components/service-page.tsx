import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { help } from "@/lib/help";
import { getService, groups } from "@/lib/services";
import { facts, pageMeta, site } from "@/lib/site";
import { Art, Icon } from "./art";
import { AskPlace } from "./locate";
import { RestOffscreen } from "./motion";

export const serviceMeta = (slug: string) => pageMeta(`/${slug}`, help[slug].title, getService(slug).about, slug);

/** Tools that start from the visitor's place. */
const local = ["weather", "restaurants", "ev-charging", "mandi-bhav", "holidays", "land-area", "earthquakes", "nearby", "panchang", "sunrise"];

/** Short forms whose answer sits beside the fields on wide screens. */
const beside = ["calculator", "land-area", "currency", "gold-silver-rate", "qr-code", "photo-resize", "msp"];

const Links = ({ slugs, here }: { slugs: string[]; here: string }) => (
  <ul>
    {slugs.map((x) => (
      <li key={x}>
        <Link href={`/${x}`} prefetch={false} className={`tone-${getService(x).tone}`} aria-current={x === here ? "page" : undefined}>
          <span className="pic"><Icon slug={x} /></span>{getService(x).name}
        </Link>
      </li>
    ))}
  </ul>
);

export function ServicePage({ slug, children }: { slug: string; children: ReactNode }) {
  const s = getService(slug);
  const group = groups.find((g) => g.slugs.includes(slug))!;
  return (
    <div className="service">
      <RestOffscreen />
      <nav className="side-nav" aria-label="Services">
        {groups.map((g) => (
          <details key={g.title} name="side" open={g === group}>
            <summary>{g.title}</summary>
            <Links slugs={g.slugs} here={slug} />
          </details>
        ))}
      </nav>
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={facts({ "@graph": [
          { "@type": "WebApplication", name: `${s.name}, Suvidha`, alternateName: s.hi, url: `${site}/${slug}`, description: s.about, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", inLanguage: "hi-Latn", isAccessibleForFree: true, offers: { "@type": "Offer", price: 0, priceCurrency: "INR" } },
          { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Suvidha", item: `${site}/` }, { "@type": "ListItem", position: 2, name: s.name, item: `${site}/${slug}` }] },
        ] })} />
        <p className="crumbs"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>{group.title}</span><span aria-hidden="true">/</span><b>{s.name}</b></p>
        <header className={`banner tone-${s.tone}`}>
          <div>
            <h1>{s.name} <span lang="hi">{s.hi}</span></h1>
            <p>{s.about}</p>
          </div>
          <Art slug={slug} />
        </header>
        {local.includes(slug) && <AskPlace />}
        <div className={beside.includes(slug) ? "tool beside" : "tool"}><Suspense fallback={<p className="loading">Khul raha hai</p>}>{children}</Suspense></div>
        {s.source && <p className="source">Jaankari ka source: <a href={s.source.url} rel="noopener" target="_blank">{s.source.name}</a></p>}
        <section className="asks" aria-label="Aksar pooche jaane wale sawaal">
          {help[slug].asks.map(([q, a]) => <div key={q}><h2>{q}</h2><p>{a}</p></div>)}
        </section>
        <nav className="next" aria-label={group.title}>
          <h2>{group.title} ki aur services</h2>
          <Links slugs={group.slugs.filter((x) => x !== slug)} here={slug} />
        </nav>
      </main>
    </div>
  );
}
