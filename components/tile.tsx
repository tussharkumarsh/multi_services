import Link from "next/link";
import { getService } from "@/lib/services";
import { Art } from "./art";

export function Tile({ slug, live, wide }: { slug: string; live?: string; wide?: boolean }) {
  const s = getService(slug);
  return (
    <li className={wide ? "wide" : undefined}>
      <Link href={`/${slug}`} className={`tile tone-${s.tone}`}>
        <span className="words">
          <b>{s.name}</b>
          <span className="hi" lang="hi">{s.hi}</span>
          <span className="what">{s.what}</span>
          {live && <span className="live">{live}</span>}
        </span>
        <Art slug={slug} />
      </Link>
    </li>
  );
}
