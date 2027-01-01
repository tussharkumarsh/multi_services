"use client";
import { useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import { dateText, getJson, rupees, timeText } from "@/lib/api";
import { mandiStates } from "@/lib/crops";
import { holidaysOrCentral, states } from "@/lib/holidays";
import { usePlace, type Place } from "@/lib/place";
import { getMatches, waiting, type Match } from "@/lib/score";
import { forecast, look, symbol, temp } from "@/lib/sky";
import { useLookup } from "@/lib/use-lookup";

type Here = { place: Place | null; ready: boolean };
const none = () => () => {};
const isoToday = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

function Card({ href, name, value, more, loading, children }: { href: string; name: string; value?: ReactNode; more?: ReactNode; loading?: boolean; children?: ReactNode }) {
  return (
    <li>
      <Link href={href} prefetch={false}>
        <span className="name">{name}</span>
        <b className={loading ? "wait" : undefined}>{loading ? <span className="gone">La rahe hain</span> : (value ?? "Dekhiye")}</b>
        <span className="more">{more}</span>
      </Link>
      {children}
    </li>
  );
}

const loadSky = async (at: string, signal: AbortSignal) => {
  const [lat, lon] = at.split(",");
  return (await forecast(+lat, +lon, signal))[0];
};

function Weather({ place, ready }: Here) {
  const { data, loading } = useLookup(loadSky, ready ? (place ? `${place.lat},${place.lon}` : "28.614,77.209") : "");
  const [, icon, words] = look(data && symbol(data));
  return (
    <Card href="/weather" name={`${place?.name ?? "Delhi"} mein abhi`} loading={!ready || loading}
      value={data && <><span aria-hidden="true">{icon}</span> {Math.round(temp(data))}°C</>} more={words}>
      <button type="button" className="edit" popoverTarget="place" aria-label="Sheher badliye">Badliye</button>
    </Card>
  );
}

const loadMatch = async (sport: string, signal: AbortSignal) => (await getMatches(sport, signal))[0] ?? null;
const run = (m: Match, side: "home" | "away") => (waiting(m[`${side}_innings`]) ? "" : m[`${side}_score_text`] ?? m[`${side}_score`]);

function Score() {
  const { data: m, loading } = useLookup(loadMatch, "cricket");
  const live = m?.status === "live";
  return (
    <Card href="/live-score" name={live ? "Live cricket" : "Cricket"} loading={loading}
      value={m === null ? "Aaj match nahi" : m && <span className="teams">{(["home", "away"] as const).map((x) => <span key={x}><i>{m[x]}</i> {live && run(m, x)}</span>)}</span>}
      more={m && !live ? (m.status === "upcoming" ? `${dateText(m.time, { day: "numeric", month: "short" })}, ${timeText(m.time)}` : m.result_text || "Khatam") : undefined} />
  );
}

async function loadOnion(q: string, signal: AbortSignal) {
  const { rows } = await getJson<{ rows: { date: string; modal: number }[] }>(`/api/mandi?${q}`, signal, 85000);
  const day = rows.filter((r) => r.date === rows[0]?.date).map((r) => r.modal).toSorted((a, b) => a - b);
  return day.length ? day[Math.floor(day.length / 2)] / 100 : null;
}
function Onion({ place, ready }: Here) {
  const state = mandiStates[place?.state ?? ""] ?? "Maharashtra";
  const { data, loading } = useLookup(loadOnion, ready ? `${new URLSearchParams({ state, commodity: "Onion" })}` : "");
  return <Card href="/mandi-bhav?q=Onion" name="Pyaaz ka thok bhav" loading={!ready || loading} value={data ? `${rupees(data)} kilo` : undefined} more={`${state} ki mandiyan`} />;
}

async function loadHoliday(q: string, signal: AbortSignal) {
  const [region, today] = q.split("|");
  const year = +today.slice(0, 4);
  for (const y of [year, year + 1]) {
    const { days } = await holidaysOrCentral(region, y, signal);
    const next = days.find((d) => d.type !== "restricted_holiday" && d.date >= today);
    if (next) return next;
  }
  return null;
}
function Holiday({ today, place, ready }: Here & { today: string }) {
  const region = place && place.state in states ? place.state : "central";
  const { data, loading } = useLookup(loadHoliday, today && ready ? `${region}|${today}` : "");
  return <Card href="/holidays" name="Agli sarkari chhutti" loading={!today || !ready || loading} value={data ? dateText(data.date, { day: "numeric", month: "short", weekday: "short" }) : undefined} more={data?.name} />;
}

/** What people check every morning, already answered. */
export function Today({ gold, dollar }: { gold?: string; dollar?: string }) {
  const today = useSyncExternalStore(none, isoToday, () => "");
  const here = usePlace();
  return (
    <section className="today" aria-labelledby="aaj">
      <h2 id="aaj">Aaj {today && <small>{dateText(today, { weekday: "long", day: "numeric", month: "long" })}</small>}</h2>
      <ul>
        <Weather {...here} />
        <Score />
        <Card href="/gold-silver-rate" name="Sona 24K, 10 gram" value={gold} more="International bhaav" />
        <Card href="/currency" name="1 dollar" value={dollar} more="Aaj ka rate" />
        <Onion {...here} />
        <Holiday {...here} today={today} />
      </ul>
      <p className="credit">
        <a href="https://sportscore.com/" target="_blank" rel="noopener">Powered by SportScore</a>, <a href="https://api.met.no/" target="_blank" rel="noopener">MET Norway</a>, <a href="https://mandi-api.vercel.app" target="_blank" rel="noopener">Mandi Price API</a>
      </p>
    </section>
  );
}
