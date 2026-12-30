"use client";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import { dateText, getJson, rupees, timeText, UserError } from "@/lib/api";
import { getMatches, waiting, type Match } from "@/lib/score";
import { forecast, look, symbol, temp } from "@/lib/sky";
import { useLookup } from "@/lib/use-lookup";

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

/* The visitor's city stays in this browser only. */
const DELHI = "Delhi|28.614|77.209";
const watchers = new Set<() => void>();
const readCity = () => { try { return localStorage.getItem("city") ?? DELHI; } catch { return DELHI; } };
function useCity() {
  const city = useSyncExternalStore((f) => { watchers.add(f); return () => watchers.delete(f); }, readCity, () => "");
  return [city, (next: string) => { try { localStorage.setItem("city", next); } catch {} watchers.forEach((f) => f()); }] as const;
}
const loadSky = async (city: string, signal: AbortSignal) => {
  const [, lat, lon] = city.split("|");
  return (await forecast(+lat, +lon, signal))[0];
};

function Weather() {
  const [city, setCity] = useCity();
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const name = city.split("|")[0];
  const { data, loading } = useLookup(loadSky, city);
  const [, icon, words] = look(data && symbol(data));

  const change = async (form: FormData) => {
    const q = String(form.get("city") ?? "").trim();
    if (!q) return setOpen(false);
    setNote("Dhoondh rahe hain");
    try {
      const [p] = await getJson<{ lat: string; lon: string; name: string }[]>(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q)}&format=jsonv2&countrycodes=in&limit=1`);
      if (!p) return setNote("Ye jagah nahi mili");
      setCity(`${(p.name || q).replaceAll("|", " ")}|${p.lat}|${p.lon}`);
      setNote("");
      setOpen(false);
    } catch (e) {
      setNote(e instanceof UserError ? "Abhi nahi ho paya, dobara koshish kijiye" : "Dobara koshish kijiye");
    }
  };

  if (open) return (
    <li>
      <form className="city" onSubmit={(e) => { e.preventDefault(); change(new FormData(e.currentTarget)); }}>
        <label htmlFor="city" role="status">{note || "Aapka sheher"}</label>
        <span><input id="city" name="city" autoFocus defaultValue={name} maxLength={60} autoComplete="off" onKeyDown={(e) => e.key === "Escape" && setOpen(false)} /><button className="btn">Rakhiye</button></span>
      </form>
    </li>
  );
  return (
    <Card href={name && name !== "Delhi" ? `/weather?q=${encodeURIComponent(name)}` : "/weather"} name={`${name || "Delhi"} mein abhi`} loading={!city || loading}
      value={data && <><span aria-hidden="true">{icon}</span> {Math.round(temp(data))}°C</>} more={words}>
      <button type="button" className="edit" onClick={() => setOpen(true)} aria-label="Sheher badliye">Badliye</button>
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
function Onion() {
  const { data, loading } = useLookup(loadOnion, "state=Maharashtra&commodity=Onion");
  return <Card href="/mandi-bhav?q=Onion" name="Pyaaz ka thok bhav" loading={loading} value={data ? `${rupees(data)} kilo` : undefined} more="Maharashtra ki mandiyan" />;
}

type Day = { name: string; date: string; type: string };
async function loadHoliday(today: string, signal: AbortSignal) {
  const year = +today.slice(0, 4);
  for (const y of [year, year + 1]) {
    const { data } = await getJson<{ data: Day[] }>(`/api/holidays?region=central&year=${y}`, signal, 85000);
    const next = data.filter((d) => d.type !== "restricted_holiday" && d.date >= today).toSorted((a, b) => a.date.localeCompare(b.date))[0];
    if (next) return next;
  }
  return null;
}
function Holiday({ today }: { today: string }) {
  const { data, loading } = useLookup(loadHoliday, today);
  return <Card href="/holidays" name="Agli sarkari chhutti" loading={!today || loading} value={data ? dateText(data.date, { day: "numeric", month: "short", weekday: "short" }) : undefined} more={data?.name} />;
}

/** What people check every morning, already answered. */
export function Today({ gold, dollar }: { gold?: string; dollar?: string }) {
  const today = useSyncExternalStore(none, isoToday, () => "");
  return (
    <section className="today" aria-labelledby="aaj">
      <h2 id="aaj">Aaj {today && <small>{dateText(today, { weekday: "long", day: "numeric", month: "long" })}</small>}</h2>
      <ul>
        <Weather />
        <Score />
        <Card href="/gold-silver-rate" name="Sona 24K, 10 gram" value={gold} more="International bhaav" />
        <Card href="/currency" name="1 dollar" value={dollar} more="Aaj ka rate" />
        <Onion />
        <Holiday today={today} />
      </ul>
      <p className="credit">
        <a href="https://sportscore.com/" target="_blank" rel="noopener">Powered by SportScore</a>, <a href="https://api.met.no/" target="_blank" rel="noopener">MET Norway</a>, <a href="https://mandi-api.vercel.app" target="_blank" rel="noopener">Mandi Price API</a>
      </p>
    </section>
  );
}
