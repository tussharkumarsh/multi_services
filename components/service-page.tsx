import { Suspense, type ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getService, services } from "@/lib/services";

export function serviceMeta(slug: string): Metadata {
  const s = getService(slug);
  return { title: `${s.name} (${s.hi})`, description: s.about, alternates: { canonical: `/${slug}` } };
}

export function ServicePage({ slug, children }: { slug: string; children: ReactNode }) {
  const s = getService(slug);
  const i = services.indexOf(s);
  const next = [1, 2, 3].map((n) => services[(i + n) % services.length]);
  return (
    <main className="service">
      <header className="nameboard">
        <h1><span lang="hi">{s.hi}</span><span>{s.name}</span></h1>
      </header>
      <p className="about">{s.about}</p>
      <div className="tool"><Suspense fallback={<p className="loading">Khul raha hai</p>}>{children}</Suspense></div>
      <p className="source">Jaankari ka source: <a href={s.source.url} rel="noopener" target="_blank">{s.source.name}</a></p>
      <nav className="more" aria-label="Aur services">
        {next.map((n) => <Link key={n.slug} href={`/${n.slug}`}><span lang="hi">{n.hi}</span> {n.name}</Link>)}
        <Link href="/#services">Sabhi services</Link>
      </nav>
    </main>
  );
}
