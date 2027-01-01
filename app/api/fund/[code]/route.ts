import type { NextRequest } from "next/server";

type Reply = { meta?: { fund_house: string; scheme_category: string; scheme_name: string }; data?: { date: string; nav: string }[] };

// A fund's full history is long, so the few figures the page needs are worked out here. NAVs change once a day.
export async function GET(_: NextRequest, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  if (!/^\d{5,6}$/.test(code)) return Response.json({ error: "BAD_REQUEST" }, { status: 400 });
  const res = await fetch(`https://api.mfapi.in/mf/${code}`, { signal: AbortSignal.timeout(20000) }).catch(() => null);
  const body = res?.ok ? ((await res.json().catch(() => null)) as Reply | null) : null;
  if (!body) return Response.json({ error: "UPSTREAM" }, { status: res?.status === 404 ? 404 : 502 });
  const days = (body.data ?? []).map((d) => ({ date: d.date.split("-").reverse().join("-"), nav: Number(d.nav) })).filter((d) => d.nav > 0)
    .sort((a, b) => b.date.localeCompare(a.date));
  if (!body.meta || !days.length) return Response.json({ error: "NOT_FOUND" }, { status: 404 });

  const [now, before] = days;
  const growth = [1, 3, 5].flatMap((years) => {
    const then = new Date(now.date);
    then.setUTCFullYear(then.getUTCFullYear() - years);
    const old = days.find((d) => d.date <= then.toISOString().slice(0, 10));
    // A long gap in the prices would give a wrong figure.
    return old && then.getTime() - Date.parse(old.date) < 10 * 86400_000 ? [{ years, yearly: (now.nav / old.nav) ** (1 / years) - 1 }] : [];
  });
  return Response.json(
    { name: body.meta.scheme_name, house: body.meta.fund_house, category: body.meta.scheme_category, now, before: before ?? null, growth },
    { headers: { "Cache-Control": "public, s-maxage=10800, stale-while-revalidate=86400" } },
  );
}
