import { Suspense, type ReactNode } from "react";
import type { Metadata } from "next";
import { getService, groups } from "@/lib/services";
import { Art } from "./art";
import { RestOffscreen } from "./motion";
import { Tile } from "./tile";

export function serviceMeta(slug: string): Metadata {
  const s = getService(slug);
  return { title: `${s.name} (${s.hi})`, description: s.about, alternates: { canonical: `/${slug}` } };
}

export function ServicePage({ slug, children }: { slug: string; children: ReactNode }) {
  const s = getService(slug);
  const group = groups.find((g) => g.slugs.includes(slug))!;
  return (
    <main className="service">
      <RestOffscreen />
      <header className={`banner tone-${s.tone}`}>
        <div>
          <h1>{s.name} <span lang="hi">{s.hi}</span></h1>
          <p>{s.about}</p>
        </div>
        <Art slug={slug} />
      </header>
      <div className="body">
        <div className="tool"><Suspense fallback={<p className="loading">Khul raha hai</p>}>{children}</Suspense></div>
        {s.source && <p className="source">Jaankari ka source: <a href={s.source.url} rel="noopener" target="_blank">{s.source.name}</a></p>}
        <nav aria-label={group.title}>
          <h2>{group.title}</h2>
          <ul className="tiles">
            {group.slugs.filter((x) => x !== slug).map((x) => <Tile key={x} slug={x} />)}
          </ul>
        </nav>
      </div>
    </main>
  );
}
