"use client";
import { findPlace, getJson, UserError } from "@/lib/api";
import { kmBetween, usePlace } from "@/lib/place";
import { useLookup, useParam } from "@/lib/use-lookup";
import { LocateButton } from "../locate";
import { Choices, SearchForm, Status } from "../ui";

type Found = { type: string; id: number; lat?: number; lon?: number; center?: { lat: number; lon: number }; tags?: Record<string, string> };
type Kind = "hospital" | "medical" | "atm" | "petrol" | "police";
const kinds: Record<Kind, { name: string; find: string[] }> = {
  hospital: { name: "Hospital", find: ["[amenity=hospital]"] },
  medical: { name: "Medical store", find: ["[amenity=pharmacy]"] },
  atm: { name: "ATM", find: ["[amenity=atm]", "[amenity=bank][atm=yes]"] },
  petrol: { name: "Petrol pump", find: ["[amenity=fuel]"] },
  police: { name: "Police", find: ["[amenity=police]"] },
};

async function load(q: string, signal: AbortSignal) {
  const [kind, where] = q.split("|") as [Kind, string];
  const at = await findPlace(where, signal);
  const near = async (km: number) => {
    const around = `(around:${km * 1000},${at.lat.toFixed(4)},${at.lon.toFixed(4)})`;
    const query = `[out:json][timeout:20];(${kinds[kind].find.map((f) => `nwr${f}${around};`).join("")});out center tags 400;`;
    const r = await getJson<{ elements: Found[]; remark?: string }>(`https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`, signal, 25000);
    // The map server reports running out of time inside an otherwise normal answer.
    if (r.remark && !r.elements.length) throw new UserError("Map ki service abhi vyast hai. Thodi der baad koshish kijiye.");
    return r.elements;
  };
  // Cities have plenty close by; villages need a wider look.
  let km = 3;
  let all = await near(km);
  if (all.length < 5) all = await near((km = 20));
  const list = all.flatMap((e) => {
    const lat = e.lat ?? e.center?.lat, lon = e.lon ?? e.center?.lon, t = e.tags ?? {};
    if (lat === undefined || lon === undefined) return [];
    return [{
      id: e.type + e.id, lat, lon, km: kmBetween(at.lat, at.lon, lat, lon),
      name: t["name:en"] ?? t.name ?? t.operator ?? t.brand ?? kinds[kind].name,
      address: t["addr:full"] ?? [t["addr:street"], t["addr:suburb"], t["addr:city"]].filter(Boolean).join(", "),
      phone: (t.phone ?? t["contact:phone"] ?? "").split(/[;,/]/)[0].replace(/[^\d+]/g, ""),
      allDay: t.opening_hours === "24/7", emergency: kind === "hospital" && t.emergency === "yes",
    }];
  }).toSorted((a, b) => a.km - b.km);
  if (!list.length) throw new UserError(`20 km ke andar map par koi ${kinds[kind].name} darj nahi hai. Paas ka bada sheher likh kar dekhiye.`);
  return { km, total: list.length, list: list.slice(0, 30) };
}

export function NearbyTool() {
  const [q, setQ] = useParam("q");
  const [wanted, setKind] = useParam("kya", "hospital");
  const kind = wanted in kinds ? (wanted as Kind) : "hospital";
  const { place, ready } = usePlace();
  // A search in the address comes first, then the visitor's own place, which is kept out of the address bar.
  const mine = q ? null : place;
  const here = mine?.own;
  const shown = q || (ready ? (mine?.name ?? "New Delhi") : "");
  const where = mine ? `${here ? "@" : "~"}${mine.lat},${mine.lon}` : shown.replaceAll("|", " ");
  const { data, error, loading, retry } = useLookup(load, where && `${kind}|${where}`);
  return (
    <>
      <Choices<Kind> label="Kya dhoondhna hai" value={kind} onChange={setKind} options={Object.entries(kinds).map(([k, v]) => [k as Kind, v.name])} />
      <SearchForm label="Sheher, ilaaka ya PIN code" placeholder="Indore" value={shown} button="Dhoondhiye" onSearch={setQ} />
      <LocateButton />
      {(kind === "hospital" || kind === "police") && <p className="hint">Emergency mein <a href="tel:112">112</a> par call kijiye. Ambulance ke liye <a href="tel:108">108</a>.</p>}
      <Status loading={loading} error={error} retry={retry} what={`${kinds[kind].name} dhoondh rahe hain`} />
      {data && (
        <section className="result">
          <p className="headline">{here ? "Aapke paas" : `${shown} ke paas`} {data.km} km mein {data.total} {kinds[kind].name}</p>
          <ul className="places">
            {data.list.map((p) => (
              <li key={p.id}>
                <div>
                  <b>{p.name}</b> <span className="hint">{p.km < 1 ? `${Math.round(p.km * 100) * 10} meter` : `${p.km.toFixed(1)} km`} door</span>
                  {p.address && <p>{p.address}</p>}
                  {(p.allDay || p.emergency) && <p className="hint">{[p.allDay && "24 ghante khula", p.emergency && "Emergency hai"].filter(Boolean).join(", ")}</p>}
                  {p.phone.length >= 8 && <p className="acts"><a href={`tel:${p.phone}`}>Phone kijiye</a></p>}
                </div>
                <a className="btn quiet" target="_blank" rel="noopener" href={`https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lon}`} aria-label={`${p.name} ka rasta`}>Rasta</a>
              </li>
            ))}
          </ul>
          {data.total > data.list.length && <p className="hint">Sabse paas ke {data.list.length} dikhaye hain.</p>}
          <p className="hint">Doori seedhi line mein hai, sadak se zyada hogi. Map logon ne milkar banaya hai, isliye kuchh jagah chhoot sakti hain ya band ho chuki hongi. © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a></p>
        </section>
      )}
    </>
  );
}
