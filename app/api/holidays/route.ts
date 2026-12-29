import type { NextRequest } from "next/server";

// The upstream sleeps when idle and can take most of a minute to wake, so answers are kept on the CDN.
export const maxDuration = 90;

export async function GET(req: NextRequest) {
  const year = req.nextUrl.searchParams.get("year") ?? "";
  const region = req.nextUrl.searchParams.get("region") ?? "";
  if (!/^20\d\d$/.test(year) || !/^([A-Z]{2}|central)$/.test(region)) return Response.json({ error: "BAD_REQUEST" }, { status: 400 });
  const url = `https://calendar-api-d7a8.onrender.com/v1/holidays?country=IN&year=${year}&region=${region}`;
  const stop = Date.now() + 75000;
  // While it wakes up the upstream answers 502 or drops the connection, so try again until it is up.
  do {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(Math.max(1000, stop - Date.now())) });
      if (res.ok)
        return Response.json(await res.json(), { headers: { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=2592000" } });
      if (res.status < 500) return Response.json({ error: "UPSTREAM" }, { status: res.status === 404 ? 404 : 502 });
    } catch {}
    await new Promise((r) => setTimeout(r, 4000));
  } while (Date.now() < stop);
  return Response.json({ error: "UPSTREAM" }, { status: 502 });
}
