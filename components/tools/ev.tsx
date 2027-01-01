"use client";
import { findPlace, getJson, UserError } from "@/lib/api";
import { usePlace } from "@/lib/place";
import { useLookup, useParam } from "@/lib/use-lookup";
import { LocateButton } from "../locate";
import { Choices, SearchForm, Status } from "../ui";

type Station = {
  id: string; operator: string; city: string; address: string; latitude: number; longitude: number; distance_km: number;
  total_chargers: number; max_power_kw: number | null; currents: string[]; standards: string[];
};
type Vehicle = "car" | "two_three_wheeler";
const plugs: Record<string, string> = {
  CCS2: "CCS2", CHADEMO: "CHAdeMO", TYPE2_AC: "Type 2", TYPE2: "Type 2", BHARAT_AC001: "Bharat AC", BHARAT_DC001: "Bharat DC", LEV_DC: "LEV DC", LEV_AC: "LEV AC",
};

async function load(q: string, signal: AbortSignal) {
  const [vehicle, where] = q.split("|");
  const at = await findPlace(where, signal);
  const near = (km: number) =>
    getJson<{ data: Station[]; meta: { total_found?: number; total?: number } }>(
      `https://ev-charging-stations-api.vercel.app/v1/stations/near?lat=${at.lat.toFixed(4)}&lng=${at.lon.toFixed(4)}&radius=${km}&vehicle=${vehicle}&limit=40`, signal);
  let km = 10;
  let r = await near(km);
  if (!r.data.length) r = await near((km = 50));
  if (!r.data.length) throw new UserError("50 km ke andar aisa koi charging station list mein nahi hai. Paas ka bada sheher likh kar dekhiye.");
  return { km, total: r.meta.total_found ?? r.meta.total ?? r.data.length, list: r.data };
}

/** Some addresses in the source PDF were extracted as unreadable symbols; those fall back to the city. */
const readable = (t: string) => t.replace(/[\x20-\x7e]/g, "").length < t.length * 0.15;
const tidy = (s: Station) => !readable(s.address) ? s.city : s.address.replace(/,?\s*,\s*City=.*$/i, "").replace(/\s+/g, " ").replace(/[\s,]+$/, "");

export function EvTool() {
  const [q, setQ] = useParam("q");
  const [vehicle, setVehicle] = useParam("gaadi", "car");
  const { place, ready } = usePlace();
  // A search in the address comes first, then the visitor's own place, which is kept out of the address bar.
  const mine = q ? null : place;
  const here = mine?.own;
  const shown = q || (ready ? (mine?.name ?? "New Delhi") : "");
  const where = mine ? `${here ? "@" : "~"}${mine.lat},${mine.lon}` : shown;
  const kind: Vehicle = vehicle === "two_three_wheeler" ? vehicle : "car";
  const { data, error, loading, retry } = useLookup(load, where && `${kind}|${where}`);
  return (
    <>
      <Choices<Vehicle> label="Kaunsi gaadi" value={kind} onChange={setVehicle} options={[["car", "Car"], ["two_three_wheeler", "Scooter, e-rickshaw"]]} />
      <SearchForm label="Sheher, ilaaka ya PIN code" placeholder="Indore" value={shown} button="Station dhoondhiye" onSearch={setQ} />
      <LocateButton />
      <Status loading={loading} error={error} retry={retry} what="Charging station dhoondh rahe hain" />
      {data && (
        <section className="result">
          <p className="headline">{here ? "Aapke" : shown} {here ? "paas" : "ke paas"} {data.km} km mein {data.total} station</p>
          <ul className="places">
            {data.list.map((s) => (
              <li key={s.id}>
                <div>
                  <b>{s.operator}</b> <span className="hint">{s.distance_km.toFixed(1)} km door</span>
                  <p>{tidy(s)}</p>
                  <p className="hint">{[s.max_power_kw && `${s.max_power_kw} kW tak`, s.currents.join(" aur "), `${s.total_chargers} charger`, s.standards.map((x) => plugs[x] ?? x.replaceAll("_", " ")).join(", ")].filter(Boolean).join(", ")}</p>
                </div>
                <a className="btn quiet" target="_blank" rel="noopener" href={`https://www.google.com/maps/dir/?api=1&destination=${s.latitude},${s.longitude}`} aria-label={`${s.operator}, ${tidy(s)} ka rasta`}>Rasta</a>
              </li>
            ))}
          </ul>
          {data.total > data.list.length && <p className="hint">Sabse paas ke {data.list.length} dikhaye hain.</p>}
          <p className="hint">Ye sarkari list 26 October 2025 tak ki hai. Charger abhi khaali ya chalu hai ya nahi, ye isme nahi hota, isliye jaane se pehle operator ke app mein dekh lijiye. Data: Bureau of Energy Efficiency (BEE), Ministry of Power, Government of India, &quot;EV Public Charging Stations Data till 26th October 2025&quot;. Ye BEE ki official service nahi hai. Jagah ki khoj: © OpenStreetMap contributors.</p>
        </section>
      )}
    </>
  );
}
