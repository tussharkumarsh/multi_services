import { Suspense, type ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getService, groups } from "@/lib/services";
import { Art, Icon } from "./art";
import { RestOffscreen } from "./motion";

export function serviceMeta(slug: string): Metadata {
  const s = getService(slug);
  return { title: `${s.name} (${s.hi})`, description: s.about, alternates: { canonical: `/${slug}` } };
}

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
        <p className="crumbs"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>{group.title}</span><span aria-hidden="true">/</span><b>{s.name}</b></p>
        <header className={`banner tone-${s.tone}`}>
          <div>
            <h1>{s.name} <span lang="hi">{s.hi}</span></h1>
            <p>{s.about}</p>
          </div>
          <Art slug={slug} />
        </header>
        <div className={beside.includes(slug) ? "tool beside" : "tool"}><Suspense fallback={<p className="loading">Khul raha hai</p>}>{children}</Suspense></div>
        {s.source && <p className="source">Jaankari ka source: <a href={s.source.url} rel="noopener" target="_blank">{s.source.name}</a></p>}
        <nav className="next" aria-label={group.title}>
          <h2>{group.title} ki aur services</h2>
          <Links slugs={group.slugs.filter((x) => x !== slug)} here={slug} />
        </nav>
      </main>
    </div>
  );
}
