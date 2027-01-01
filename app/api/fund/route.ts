import type { NextRequest } from "next/server";

type Scheme = { schemeCode: number; schemeName: string };

// The source's own cache sometimes drops the header that lets browsers read its answers, so searches go through here.
export async function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get("q") ?? "").trim();
  if (!q || q.length > 80) return Response.json({ error: "BAD_REQUEST" }, { status: 400 });
  const res = await fetch(`https://api.mfapi.in/mf/search?q=${encodeURIComponent(q)}`, { signal: AbortSignal.timeout(20000) }).catch(() => null);
  const body = res?.ok ? ((await res.json().catch(() => null)) as Scheme[] | null) : null;
  if (!Array.isArray(body)) return Response.json({ error: "UPSTREAM" }, { status: 502 });
  return Response.json(body, { headers: { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800" } });
}
