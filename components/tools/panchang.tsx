"use client";
import { dateText, timeText } from "@/lib/api";
import { usePlace } from "@/lib/place";
import { useLookup, useParam } from "@/lib/use-lookup";
import { Facts, Status } from "../ui";

const DAY = 86400_000;
const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
const move = (day: string, by: number) => new Date(Date.parse(day) + by * DAY).toISOString().slice(0, 10);
const valid = (day: string) => /^(19[5-9]\d|20\d\d)-\d\d-\d\d$/.test(day) && !Number.isNaN(Date.parse(day));

/** The library is large, so it is fetched only on this page. Everything is worked out in the browser. */
async function load(q: string) {
  const [day, lat, lon] = q.split("|");
  const { getPanchangam, Observer } = await import("@ishubhamx/panchangam-js");
  return getPanchangam(new Date(`${day}T12:00:00+05:30`), new Observer(+lat, +lon, 0), { timezoneOffset: 330, sunriseMode: "drik", observanceProfile: "north_india" });
}

const time = (d: Date | null | undefined) => d && timeText(d.toISOString());
const span = (w: { start: Date; end: Date } | null) => w && `${time(w.start)} se ${time(w.end)}`;

/** "Dashami 2:24 pm tak, phir Ekadashi". The last one runs past the next sunrise, where the day's list stops. */
const turns = (list: { name: string; endTime: Date }[], day: string) => list.map((x, i) => {
  if (i === list.length - 1) return i ? `phir ${x.name}` : `${x.name}, poore din`;
  const late = x.endTime.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }) > day;
  return `${i ? "phir " : ""}${x.name} ${late ? "raat " : ""}${time(x.endTime)} tak`;
}).join(", ");

export function PanchangTool() {
  const [din, setDin] = useParam("din");
  const { place, ready } = usePlace();
  const day = valid(din) ? din : today();
  const at = place ?? { name: "New Delhi", lat: 28.6139, lon: 77.209 };
  const { data: p, error, loading, retry } = useLookup(load, ready ? `${day}|${at.lat.toFixed(2)}|${at.lon.toFixed(2)}` : "");
  const feasts = [...new Set(p?.festivals.map((f) => f.name + (f.regional?.length ? ` (${f.regional.join(", ")})` : "")))];
  return (
    <>
      <div className="fields">
        <label>Tareekh<input type="date" value={day} min="1950-01-01" max="2099-12-31" onChange={(e) => valid(e.target.value) && setDin(e.target.value)} /></label>
        <p className="acts">
          <button type="button" className="btn quiet" onClick={() => setDin(move(day, -1))}>Pichhla din</button>
          <button type="button" className="btn quiet" onClick={() => setDin(move(day, 1))}>Agla din</button>
        </p>
      </div>
      <Status loading={!ready || loading} error={error} retry={retry} what="Panchang bana rahe hain" />
      {p && (
        <section className="result" aria-live="polite">
          <p className="headline">{dateText(day, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}, {at.name}</p>
          <p className="big">{p.names.paksha} {p.tithis[0]?.name ?? p.names.tithi} <small>{p.masa.isAdhika && "Adhik "}{p.names.masa}, Vikram Samvat {p.samvat.vikram}</small></p>
          {feasts.length > 0 && <p><b>Tyohaar aur vrat:</b> {feasts.join(", ")}</p>}
          <Facts rows={[
            ["Tithi", turns(p.tithis, day)], ["Nakshatra", turns(p.nakshatras, day)], ["Yog", turns(p.yogas, day)], ["Karan", turns(p.karanas, day)],
            ["Suryoday", time(p.sunrise)], ["Suryast", time(p.sunset)], ["Chandroday", time(p.moonrise)], ["Chandrast", time(p.moonset)],
          ]} />
          <h2>Shubh samay</h2>
          <Facts rows={[["Brahma muhurat", span(p.brahmaMuhurta)], ["Abhijit muhurat", span(p.abhijitMuhurta) ?? "Budhwar ko nahi hota"]]} />
          <h2>Ashubh samay</h2>
          <Facts rows={[
            ["Rahu kaal", p.rahuKalamStart && p.rahuKalamEnd && span({ start: p.rahuKalamStart, end: p.rahuKalamEnd })],
            ["Yamaganda", span(p.yamagandaKalam)], ["Gulik kaal", span(p.gulikaKalam)],
          ]} />
          <p className="hint">Mahina purnimanta hai, jaisa Uttar Bharat mein maana jaata hai. Samay {at.name} ka hai, doosre sheher mein thoda alag hoga. Alag panchang mein tyohaar ka din kabhi-kabhi alag hota hai, isliye puja ya vrat se pehle apne pandit ya mandir se pooch lijiye.</p>
          <button type="button" className="btn quiet" popoverTarget="place">Sheher badliye</button>
        </section>
      )}
    </>
  );
}
