"use client";
import { getJson, timeText, UserError } from "@/lib/api";
import { forecast, look, symbol, temp, type Step } from "@/lib/sky";
import { usePlace } from "@/lib/place";
import { useLookup, useParam } from "@/lib/use-lookup";
import { Facts, SearchForm, Status } from "../ui";

type Place = { lat: string; lon: string; display_name: string; name: string };
const dayOf = (iso: string) => new Date(iso).toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

async function find(q: string, signal: AbortSignal) {
  const own = q.match(/^@([^,]+),([^,]+),(.*)$/);
  if (own) return { lat: own[1], lon: own[2], name: own[3], display_name: own[3] };
  const [place] = await getJson<Place[]>(
    `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q)}&format=jsonv2&countrycodes=in&limit=1`, signal);
  if (!place) throw new UserError(`"${q}" naam ki jagah Bharat mein nahi mili. Spelling check kijiye ya paas ka sheher likhiye.`);
  return place;
}

async function load(q: string, signal: AbortSignal) {
  const place = await find(q, signal);
  const steps = await forecast(+place.lat, +place.lon, signal);
  const days = new Map<string, Step[]>();
  for (const s of steps) days.set(dayOf(s.time), [...(days.get(dayOf(s.time)) ?? []), s]);
  const daily = [...days].filter(([, v]) => v.length >= 4).slice(0, 8).map(([day, v]) => {
    const temps = v.map(temp);
    // Around noon best describes the day.
    const noon = v.reduce((a, b) => (Math.abs(new Date(b.time).getUTCHours() - 7) < Math.abs(new Date(a.time).getUTCHours() - 7) ? b : a));
    return { day, min: Math.min(...temps), max: Math.max(...temps), code: symbol(noon) };
  });
  return { place, now: steps[0], hours: steps.filter((s) => s.data.next_1_hours).slice(1, 13), daily };
}

export function WeatherTool() {
  const [q, setQ] = useParam("q");
  const { place, ready } = usePlace();
  // A search in the address comes first, then the visitor's own place.
  const mine = q ? null : place;
  const shown = q || (ready ? (mine?.name ?? "New Delhi") : "");
  const { data, error, loading, retry } = useLookup(load, mine ? `@${mine.lat},${mine.lon},${mine.name}` : shown);
  const now = data?.now.data.instant.details;
  return (
    <>
      <SearchForm label="Sheher, gaon ya PIN code" placeholder="Jaipur" value={shown} button="Mausam dekhiye" onSearch={setQ} />
      <Status loading={loading} error={error} retry={retry} what="Mausam ki jaankari la rahe hain" />
      {data && now && (
        <section className="result">
          <p className="headline">{data.place.name || shown}</p>
          <p className="big"><span aria-hidden="true">{look(symbol(data.now))[1]}</span> {Math.round(now.air_temperature)}°C <small>{look(symbol(data.now))[2]}</small></p>
          <Facts rows={[["Nami", `${Math.round(now.relative_humidity)}%`], ["Hawa", `${Math.round(now.wind_speed * 3.6)} km/h`]]} />
          {data.hours.length > 0 && (
            <>
              <h2>Agle ghante</h2>
              <ol className="hours">
                {data.hours.map((s) => (
                  <li key={s.time}><span>{timeText(s.time)}</span><b title={look(symbol(s))[2]}>{look(symbol(s))[1]}</b><span>{Math.round(temp(s))}°</span></li>
                ))}
              </ol>
            </>
          )}
          <h2>Agle din</h2>
          <table>
            <thead><tr><th>Din</th><th>Mausam</th><th className="num">Kam</th><th className="num">Zyada</th></tr></thead>
            <tbody>
              {data.daily.map((d) => (
                <tr key={d.day}>
                  <th scope="row">{new Date(d.day + "T06:00:00Z").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", timeZone: "Asia/Kolkata" })}</th>
                  <td><span aria-hidden="true">{look(d.code)[1]}</span> {look(d.code)[2]}</td>
                  <td className="num">{Math.round(d.min)}°</td><td className="num">{Math.round(d.max)}°</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="hint">Jagah ki jaankari: © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>. {data.place.display_name}</p>
        </section>
      )}
    </>
  );
}
