"use client";
import Link from "next/link";
import { dateText, findPlace, timeText, UserError } from "@/lib/api";
import { usePlace } from "@/lib/place";
import { useLookup, useParam } from "@/lib/use-lookup";
import { DayPicker, move, useDay } from "../day-picker";
import { Facts, SearchForm, Status } from "../ui";

/** Worked out in the browser. Sunrise is when the sun's upper edge shows at sea level, the same rule the Panchang page uses. */
async function load(q: string, signal: AbortSignal) {
  const [day, where] = [q.slice(0, 10), q.slice(11)];
  const [{ Body, Observer, SearchAltitude, SearchRiseSet }, at] = await Promise.all([import("astronomy-engine"), findPlace(where, signal)]);
  const spot = new Observer(at.lat, at.lon, 0);
  const midnight = (d: string) => new Date(`${d}T00:00:00+05:30`);
  const sun = (d: string) => {
    const rise = SearchRiseSet(Body.Sun, spot, 1, midnight(d), 1), set = SearchRiseSet(Body.Sun, spot, -1, midnight(d), 1);
    if (!rise || !set) throw new UserError("Is jagah ke liye samay nahi nikla. Doosri jagah chuniye.");
    return { day: d, rise: rise.date, set: set.date, long: +set.date - +rise.date };
  };
  const passes = (height: number, direction: 1 | -1) => SearchAltitude(Body.Sun, spot, direction, midnight(day), 1, height)?.date;
  return {
    yesterday: sun(move(day, -1)),
    days: Array.from({ length: 7 }, (_, i) => sun(move(day, i))),
    dawn: passes(-6, 1), dusk: passes(-6, -1), goldTill: passes(6, 1), goldFrom: passes(6, -1),
  };
}

const time = (d?: Date) => d && timeText(d.toISOString());
const span = (a?: Date, b?: Date) => a && b && `${time(a)} se ${time(b)}`;
const length = (ms: number) => { const m = Math.round(ms / 60000); return `${Math.floor(m / 60)} ghante ${m % 60} minute`; };
function change(ms: number) {
  const s = Math.round(Math.abs(ms) / 1000);
  if (s < 5) return "Pichhle din ke barabar";
  return `Pichhle din se ${s >= 60 ? `${Math.floor(s / 60)} minute ` : ""}${s % 60} second ${ms > 0 ? "bada" : "chhota"}`;
}

export function SunTool() {
  const [day, setDay] = useDay();
  const [q, setQ] = useParam("q");
  const { place, ready } = usePlace();
  const at = place ?? { name: "New Delhi", lat: 28.6139, lon: 77.209 };
  const shown = q || (ready ? at.name : "");
  const { data, error, loading, retry } = useLookup(load, shown && `${day}|${q || `~${at.lat.toFixed(2)},${at.lon.toFixed(2)}`}`);
  const now = data?.days[0];
  return (
    <>
      <SearchForm label="Sheher, gaon ya PIN code" placeholder="Jaipur" value={shown} button="Samay dekhiye" onSearch={setQ} />
      <DayPicker day={day} onChange={setDay} />
      <Status loading={!shown || loading} error={error} retry={retry} what="Samay nikaal rahe hain" />
      {data && now && (
        <section className="result" aria-live="polite">
          <p className="headline">{dateText(day, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}, {shown}</p>
          <div className="sun">
            <p className="big"><small>Suryoday</small> {time(now.rise)}</p>
            <p className="big"><small>Suryast</small> {time(now.set)}</p>
          </div>
          <Facts rows={[
            ["Din ki lambai", length(now.long)], ["Badlaav", change(now.long - data.yesterday.long)],
            ["Subah ka ujala", data.dawn && `${time(data.dawn)} se`], ["Shaam ka ujala", data.dusk && `${time(data.dusk)} tak`],
            ["Sooraj sabse upar", time(new Date(+now.rise + now.long / 2))],
            ["Photo ke liye sunehri dhoop", <>{span(now.rise, data.goldTill)}<br />{span(data.goldFrom, now.set)}</>],
          ]} />
          <h2>Saat din ka samay</h2>
          <table>
            <thead><tr><th>Din</th><th>Suryoday</th><th>Suryast</th><th className="num">Din ki lambai</th></tr></thead>
            <tbody>
              {data.days.map((d) => (
                <tr key={d.day}>
                  <th scope="row">{dateText(d.day, { weekday: "short", day: "numeric", month: "short" })}</th>
                  <td>{time(d.rise)}</td><td>{time(d.set)}</td><td className="num">{Math.floor(Math.round(d.long / 60000) / 60)}:{String(Math.round(d.long / 60000) % 60).padStart(2, "0")}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="hint">Samay khule maidan ka hai. Pahaad ya oonchi imaarat ke paas sooraj der se dikhta hai. Tithi, chandroday aur rahu kaal ke liye <Link href={`/panchang?din=${day}`} prefetch={false}>Panchang</Link> dekhiye.</p>
          {q && <p className="hint">Jagah ki jaankari: © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>.</p>}
        </section>
      )}
    </>
  );
}
