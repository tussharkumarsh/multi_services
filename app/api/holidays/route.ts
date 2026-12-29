import type { NextRequest } from "next/server";
import { fetchAwake } from "@/lib/wake";

// The upstream sleeps when idle and can take most of a minute to wake, so answers are kept on the CDN.
export const maxDuration = 90;

export async function GET(req: NextRequest) {
  const year = req.nextUrl.searchParams.get("year") ?? "";
  const region = req.nextUrl.searchParams.get("region") ?? "";
  if (!/^20\d\d$/.test(year) || !/^([A-Z]{2}|central)$/.test(region)) return Response.json({ error: "BAD_REQUEST" }, { status: 400 });
  const url = `https://calendar-api-d7a8.onrender.com/v1/holidays?country=IN&year=${year}&region=${region}`;
  const res = await fetchAwake(url);
  if (!res?.ok) return Response.json({ error: "UPSTREAM" }, { status: res?.status === 404 ? 404 : 502 });
  return Response.json(await res.json(), { headers: { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=2592000" } });
}
