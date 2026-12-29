import type { NextRequest } from "next/server";
import { fetchAwake } from "@/lib/wake";

export const maxDuration = 90;

const states = ["Maharashtra", "Uttar Pradesh", "Punjab", "Madhya Pradesh", "Karnataka"];
type Row = { district: string; market: string; variety: string; arrival_date: string; min_price: number; max_price: number; modal_price: number };

// The upstream sleeps when idle and allows 100 requests per 15 minutes, so answers are kept on the CDN.
// Its prices change once a day.
const headers = { "Cache-Control": "public, s-maxage=10800, stale-while-revalidate=86400" };

export async function GET(req: NextRequest) {
  const state = req.nextUrl.searchParams.get("state") ?? "";
  const commodity = req.nextUrl.searchParams.get("commodity") ?? "";
  if (!states.includes(state) || commodity.length > 80) return Response.json({ error: "BAD_REQUEST" }, { status: 400 });
  const query = new URLSearchParams(commodity ? { state, commodity } : { state });
  const res = await fetchAwake(`https://mandi-api.onrender.com/v1/${commodity ? "prices" : "commodities"}?${query}`);
  const body = res?.ok ? await res.json().catch(() => null) : null;
  if (!Array.isArray(body?.data)) return Response.json({ error: "UPSTREAM" }, { status: res?.status === 429 ? 429 : 502 });
  if (!commodity) return Response.json(body.data, { headers });

  // Newest price for each mandi and variety. Some mandis file 0.01 when they have no price.
  const rows = (body.data as Row[]).filter((r) => r.modal_price >= 10).sort((a, b) => b.arrival_date.localeCompare(a.arrival_date));
  const seen = new Set<string>();
  const latest = rows.filter((r) => {
    const key = `${r.market}|${r.variety}`;
    return !seen.has(key) && seen.add(key);
  });
  return Response.json(
    {
      full: body.data.length < 200,
      rows: latest.map((r) => ({ market: r.market.replace(/\s*\bAPMC\b\s*/, " ").trim(), district: r.district, variety: r.variety, date: r.arrival_date, min: r.min_price, max: r.max_price, modal: r.modal_price })),
    },
    { headers },
  );
}
