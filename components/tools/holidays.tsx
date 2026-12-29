"use client";
import { dateText, getJson, UserError } from "@/lib/api";
import { useLookup, useParam } from "@/lib/use-lookup";
import { Status } from "../ui";

type Day = { name: string; date: string; type: string; source?: string };
const states: Record<string, string> = {
  AN: "Andaman and Nicobar", AP: "Andhra Pradesh", AR: "Arunachal Pradesh", AS: "Assam", BR: "Bihar", CH: "Chandigarh", CG: "Chhattisgarh",
  DL: "Delhi", GA: "Goa", GJ: "Gujarat", HR: "Haryana", HP: "Himachal Pradesh", JK: "Jammu and Kashmir", JH: "Jharkhand", KA: "Karnataka",
  KL: "Kerala", LA: "Ladakh", LD: "Lakshadweep", MP: "Madhya Pradesh", MH: "Maharashtra", MN: "Manipur", ML: "Meghalaya", MZ: "Mizoram",
  NL: "Nagaland", OD: "Odisha", PY: "Puducherry", PB: "Punjab", RJ: "Rajasthan", SK: "Sikkim", TN: "Tamil Nadu", TG: "Telangana",
  TR: "Tripura", UP: "Uttar Pradesh", UK: "Uttarakhand", WB: "West Bengal",
};
const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

async function load(q: string, signal: AbortSignal) {
  const [region, year] = q.split("-");
  const r = await getJson<{ data: Day[] }>(`/api/holidays?region=${region}&year=${year}`, signal, 85000);
  if (!r.data?.length) throw new UserError("Is saal ki list abhi uplabdh nahi hai. Doosra saal ya Kendra sarkar chuniye.");
  return r.data.toSorted((a, b) => a.date.localeCompare(b.date));
}

export function HolidaysTool() {
  const [region, setRegion] = useParam("state", "central");
  const thisYear = Number(today().slice(0, 4));
  // In December people are planning the next year.
  const [year, setYear] = useParam("year", String(today().slice(5, 7) === "12" ? thisYear + 1 : thisYear));
  const { data, error, loading, retry } = useLookup(load, `${region}-${year}`);
  const fixed = data?.filter((d) => d.type !== "restricted_holiday") ?? [];
  const optional = data?.filter((d) => d.type === "restricted_holiday") ?? [];
  const next = fixed.find((d) => d.date >= today());
  return (
    <>
      <div className="fields">
        <label>Rajya<select value={region} onChange={(e) => setRegion(e.target.value)}>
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
