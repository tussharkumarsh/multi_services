import type { NextRequest } from "next/server";
import type { Past } from "@/lib/past";

type Page = { titles?: { normalized: string }; description?: string; thumbnail?: { source: string }; content_urls?: { desktop: { page: string } } };
type Entry = { text: string; year?: number; pages?: Page[] };
type Feed = Partial<Record<"events" | "births" | "deaths", Entry[]>>;

const india = /\b(India|Indians?|Mughal|Maratha|Sikhs?|Bollywood|Bengali|Punjabi)\b/;
/** Names that hold the word but are about somewhere else. */
const elsewhere = /\b(American Indians?|West Indians?|Indian Ocean|Indian Territory|Indian Wars?|Indian reservations?|Cleveland Indians|Indian Removal|Indian Creek|Indian Wells)\b/g;
const about = (s: string) => india.test(s.replace(elsewhere, ""));

// The day's feed is over 1 MB, so the page gets only the parts it shows. It is the same for everyone and changes slowly.
export async function GET(_: NextRequest, { params }: { params: Promise<{ day: string }> }) {
  const { day } = await params;
  // 2024 is a leap year, so 29 February is allowed.
  const date = new Date(`2024-${day}T00:00:00Z`);
  if (!/^\d\d-\d\d$/.test(day) || Number.isNaN(+date) || date.toISOString().slice(5, 10) !== day) return Response.json({ error: "BAD_REQUEST" }, { status: 400 });
  const res = await fetch(`https://en.wikipedia.org/api/rest_v1/feed/onthisday/all/${day.replace("-", "/")}`, {
    headers: { "User-Agent": "Suvidha/1.0 (on this day page)" }, signal: AbortSignal.timeout(20000),
  }).catch(() => null);
  const feed = res?.ok ? ((await res.json().catch(() => null)) as Feed | null) : null;
  if (!feed?.events?.length) return Response.json({ error: "UPSTREAM" }, { status: 502 });

  const list = (kind: Past["kind"], entries: Entry[] = []): Past[] => entries.flatMap(({ text, year, pages = [] }) => {
    if (year === undefined) return [];
    const links = pages.slice(0, 3).flatMap((p) => (p.titles && p.content_urls ? [{ title: p.titles.normalized, url: p.content_urls.desktop.page }] : []));
    return [{
      kind, year, text, links,
      // For events the first picture is often of something only mentioned in passing.
      img: kind === "event" ? undefined : pages[0]?.thumbnail?.source,
      india: about([text, ...pages.map((p) => p.description ?? "")].join(" | ")) || undefined,
    }];
  });
  return Response.json(
    [...list("event", feed.events), ...list("birth", feed.births), ...list("death", feed.deaths)],
    { headers: { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800" } },
  );
}
