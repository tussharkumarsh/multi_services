"use client";
import Link from "next/link";
import { getService, groups } from "@/lib/services";

/** Every service, one press away on any page. The browser handles opening, Esc and outside clicks. */
export function AllServices() {
  return (
    <>
      <button type="button" className="all" popoverTarget="all">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 2h6v6H2zM12 2h6v6h-6zM2 12h6v6H2zM12 12h6v6h-6z" /></svg>Sabhi services
      </button>
      <nav id="all" popover="auto" aria-label="Sabhi services">
        {groups.map((g) => (
          <div key={g.title}>
            <h2>{g.title}</h2>
            <ul>
              {g.slugs.map((x) => (
                <li key={x}><Link href={`/${x}`} prefetch={false} onClick={() => document.getElementById("all")?.hidePopover()}>{getService(x).name}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </>
  );
}
