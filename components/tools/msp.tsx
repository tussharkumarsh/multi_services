"use client";
import { getJson, rupees } from "@/lib/api";
import { useLookup, useParam } from "@/lib/use-lookup";
import { Choices, Facts, Status } from "../ui";

type Crop = {
  crop_slug: string; crop_name: string; season: "kharif" | "rabi" | "commercial"; crop_year: number; marketing_season: string;
  fixed_price: number; previous_year_price: number | null; cost_a2_fl: number | null;
};
type Past = { crop_year: number; marketing_season: string; fixed_price: number | null };
type Priced = Past & { fixed_price: number };
const api = "https://msp-benchmarks-api.vercel.app/v1/msp";
const hindi: Record<string, string> = {
  bajra: "Bajra", barley: "Jau", maize: "Makka", "paddy-common": "Dhaan (common)", "paddy-grade-a": "Dhaan (grade A)", wheat: "Gehun",
  gram: "Chana", "rapeseed-mustard": "Sarson", groundnut: "Moongphali", sugarcane: "Ganna", "soyabean-yellow": "Soyabean", "lentil-masur": "Masoor", "sunflower-seed": "Surajmukhi", sesamum: "Til", jute: "Jute",
};
const names = (c: Crop) => (hindi[c.crop_slug] && hindi[c.crop_slug] !== c.crop_name ? `${hindi[c.crop_slug]} (${c.crop_name})` : c.crop_name);

async function load(_: string, signal: AbortSignal) {
  const all = (await getJson<{ data: Crop[] }>(`${api}/current`, signal)).data;
  // One discontinued variety still carries its last price from years ago.
  const newest = Math.max(...all.map((c) => c.crop_year));
  return all.filter((c) => c.crop_year >= newest - 1);
}
const loadPast = async (slug: string, signal: AbortSignal) =>
  (await getJson<{ data: { history: Past[] } }>(`${api}/crops/${slug}`, signal)).data.history
    // Years without an announced price come as null.
    .filter((p): p is Priced => p.fixed_price != null).toSorted((a, b) => b.crop_year - a.crop_year).slice(0, 10);

export function MspTool() {
  const [slug, setSlug] = useParam("q", "wheat");
  const { data, error, loading, retry } = useLookup(load, "all");
  const crop = data?.find((c) => c.crop_slug === slug) ?? data?.find((c) => c.crop_slug === "wheat");
  const past = useLookup(loadPast, crop?.crop_slug ?? "");
  const season = crop?.season ?? "rabi";
  const top = Math.max(...(past.data?.map((p) => p.fixed_price) ?? [1]));
  const rise = crop?.previous_year_price ? crop.fixed_price - crop.previous_year_price : 0;
  return (
    <>
      <Status loading={loading} error={error} retry={retry} what="MSP ki list la rahe hain" />
      {data && crop && (
        <>
          <Choices label="Season" value={season} onChange={(s) => setSlug(s === "rabi" ? "wheat" : data.find((c) => c.season === s)!.crop_slug)}
            options={[["rabi", "Rabi"], ["kharif", "Kharif"], ["commercial", "Ganna, jute, copra"]]} />
          <div className="fields"><label>Fasal<select value={crop.crop_slug} onChange={(e) => setSlug(e.target.value)}>
            {data.filter((c) => c.season === season).map((c) => <option key={c.crop_slug} value={c.crop_slug}>{names(c)}</option>)}
          </select></label></div>
          <section className="result" key={crop.crop_slug}>
            <p className="headline">{names(crop)}, {crop.marketing_season}</p>
            <p className="big">{rupees(crop.fixed_price, 0)} <small>quintal</small></p>
            <Facts rows={[
              ["Ek kilo", rupees(crop.fixed_price / 100)],
              ["Pichhle saal se", rise ? `${rupees(rise, 0)} zyada` : null],
              ["Kheti ki laagat", crop.cost_a2_fl ? `${rupees(crop.cost_a2_fl, 0)} quintal (A2+FL)` : null],
            ]} />
            {crop.crop_slug.startsWith("sugarcane") && <p className="hint">Ganne ka daam MSP nahi, FRP kehlata hai. Kai rajya apna alag daam bhi tay karte hain.</p>}
            <h2>Pichhle saal</h2>
            <Status loading={past.loading} error={past.error} retry={past.retry} />
            {past.data && (
              <ol className="bars">
                {past.data.map((p) => (
                  <li key={p.crop_year}><span>{p.marketing_season.replace(/^\D+/, "")}</span><i style={{ width: `${(p.fixed_price / top) * 100}%` }} /><b>{rupees(p.fixed_price, 0)}</b></li>
                ))}
              </ol>
            )}
          </section>
        </>
      )}
    </>
  );
}
