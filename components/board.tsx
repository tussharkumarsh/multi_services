"use client";
import { startTransition, useEffect, useRef, useState, ViewTransition } from "react";
import Link from "next/link";
import { getService, groups } from "@/lib/services";
import { Art } from "./art";
import { Choices } from "./ui";

// Wide tiles make the rows come out even at every width: 30 places in fives, 28 in fours, 27 in threes.
const wide: Record<string, string> = { "train-status": "wide", "mandi-bhav": "wide-l wide-xl", weather: "wide-xl", "photo-resize": "wide-xl" };

/** All services at once, with buttons that narrow them to one kind of work. */
export function Board() {
  const [group, setGroup] = useState("");
  const list = useRef<HTMLUListElement>(null);
  // The drawings take turns: one plays at a time, so the page is lively without being busy.
  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      const links = list.current?.querySelectorAll("a");
      if (document.hidden || !links?.length) return;
      links.forEach((a) => a.removeAttribute("data-on"));
      links[(i = (i + 5) % links.length)].setAttribute("data-on", "");
    }, 2600);
    return () => clearInterval(t);
  }, []);
  const shown = groups.filter((g) => !group || g.title === group).flatMap((g) => g.slugs);
  return (
    <section id="services" className="board">
      <h2>Sabhi services</h2>
      <Choices label="Kis tarah ka kaam" value={group} onChange={(v) => startTransition(() => setGroup(v))}
        options={[["", "Sab"], ...groups.map((g): [string, string] => [g.title, g.title])]} />
      <ul ref={list} className={group ? "tiles few" : "tiles"}>
        {shown.map((slug, i) => {
          const s = getService(slug);
          return (
            <ViewTransition key={slug}>
              <li className={group ? undefined : wide[slug]} style={{ "--i": i } as React.CSSProperties}>
                <Link href={`/${slug}`} className={`tile tone-${s.tone}`}>
                  <span className="pic"><Art slug={slug} /></span>
                  <span className="words"><b>{s.name}</b><span className="hi" lang="hi">{s.hi}</span><span className="what">{s.what}</span></span>
                </Link>
              </li>
            </ViewTransition>
          );
        })}
      </ul>
    </section>
  );
}
