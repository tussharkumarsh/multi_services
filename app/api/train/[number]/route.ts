import type { NextRequest } from "next/server";
import { sample } from "@/lib/train-sample";

// Runs on the server so the RailRadar key never reaches the browser.
// CDN caching keeps repeat searches from using up the monthly quota.
export async function GET(req: NextRequest, { params }: { params: Promise<{ number: string }> }) {
  const { number } = await params;
  const live = req.nextUrl.searchParams.get("view") === "live";
  if (!/^\d{5}$/.test(number)) return Response.json({ error: "BAD_NUMBER" }, { status: 400 });
  const key = process.env.RAILRADAR_API_KEY;
  if (!key && process.env.VERCEL_ENV !== "production") return Response.json(sample(live));
  if (!key) return Response.json({ error: "NO_KEY" }, { status: 503 });
  try {
    const res = await fetch(`https://api.railradar.in/v1/trains/${number}${live ? "/live" : ""}?haltsOnly=true`, {
      headers: { Authorization: `Bearer ${key}` },
      signal: AbortSignal.timeout(20000),
      cache: "no-store",
    });
    const body = await res.json().catch(() => null);
    if (!res.ok || !body?.success) {
      const status = [404, 422, 429].includes(res.status) ? res.status : 502;
      return Response.json(
        { error: "UPSTREAM" },
        { status, headers: status === 404 ? { "Cache-Control": "public, s-maxage=86400" } : {} },
      );
    }
    return Response.json(body.data, { headers: { "Cache-Control": `public, s-maxage=${live ? 180 : 86400}` } });
  } catch {
    return Response.json({ error: "UPSTREAM" }, { status: 502 });
  }
}
