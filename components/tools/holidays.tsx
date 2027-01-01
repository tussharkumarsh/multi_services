"use client";
import { dateText } from "@/lib/api";
import { holidays, holidaysOrCentral, states, type Day } from "@/lib/holidays";
import { usePlace } from "@/lib/place";
import { useLookup, useParam } from "@/lib/use-lookup";
import { Status } from "../ui";

const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

/** A state taken from the visitor's place, marked "auto", may fall back to the central list. */
async function load(q: string, signal: AbortSignal) {
  const [region, year, auto] = q.split("-");
  return auto ? holidaysOrCentral(region, year, signal) : { days: await holidays(region, year, signal), region };
}

export function HolidaysTool() {
  const [chosen, setRegion] = useParam("state");
  const { place, ready } = usePlace();
  const own = place && place.state in states ? place.state : "central";
  const region = chosen || own;
  const thisYear = Number(today().slice(0, 4));
  // In December people are planning the next year.
  const [year, setYear] = useParam("year", String(today().slice(5, 7) === "12" ? thisYear + 1 : thisYear));
  const { data: found, error, loading, retry } = useLookup(load, chosen ? `${chosen}-${year}` : ready ? `${own}-${year}-auto` : "");
  const data = found?.days;
  const fixed = data?.filter((d) => d.type !== "restricted_holiday") ?? [];
  const optional = data?.filter((d) => d.type === "restricted_holiday") ?? [];
  const next = fixed.find((d) => d.date >= today());
  return (
    <>
      <div className="fields">
        <label>Rajya<select value={found?.region ?? region} onChange={(e) => setRegion(e.target.value)}>
          <option value="central">Kendra sarkar</option>
          {Object.entries(states).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select></label>
        <label>Saal<select value={year} onChange={(e) => setYear(e.target.value)}>
          {[thisYear, thisYear + 1].map((y) => <option key={y}>{y}</option>)}
        </select></label>
      </div>
      <Status loading={loading} error={error} retry={retry} what="List la rahe hain. Pehli baar mein ek minute tak lag sakta hai" />
      {data && (
        <section className="result">
          {found?.region !== region && <p className="hint">{states[region]} ki {year} ki list abhi nahi mili, isliye Kendra sarkar ki list dikha rahe hain.</p>}
          {next && <p className="headline">Agli chhutti: {next.name}, {dateText(next.date, { day: "numeric", month: "long", weekday: "long" })}</p>}
          <Days title="Sarkari chhuttiyan" days={fixed} />
          <Days title="Restricted (vaikalpik) chhuttiyan" days={optional} />
          {data[0].source?.startsWith("https://") && <p className="hint">Ye list is <a href={data[0].source} target="_blank" rel="noopener">notification</a> se li gayi hai. Chaand par nirbhar tyohaaron ki tareekh badal sakti hai.</p>}
        </section>
      )}
    </>
  );
}

function Days({ title, days }: { title: string; days: Day[] }) {
  if (!days.length) return null;
  return (
    <>
      <h2>{title}</h2>
      <table>
        <tbody>
          {days.map((d) => (
            <tr key={d.date + d.name}>
              <th scope="row">{d.name}</th>
              <td>{dateText(d.date, { day: "numeric", month: "short" })}</td>
              <td>{dateText(d.date, { weekday: "long" })}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
