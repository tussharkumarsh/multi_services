"use client";
import { findPlace, getJson, UserError } from "@/lib/api";
import { usePlace } from "@/lib/place";
import { useLookup, useParam } from "@/lib/use-lookup";
import { LocateButton } from "../locate";
import { SearchForm, Status } from "../ui";

type Place = {
  id: string; name: string; kind_label: string | null; cuisines: string[]; diet: string | null; address: string | null; locality: string | null; city: string;
  phone: string | null; open_now: boolean | null; hours_today: string | null; menu_items: number | null; url: string; maps_url: string | null;
};
const foods = ["Biryani", "Dosa", "Chaat", "Thali", "Pizza", "Mithai", "Momos", "Chai"];

async function load(q: string, signal: AbortSignal) {
  const [food, where] = q.split("|");
  const at = await findPlace(where, signal);
  const ask = (metres: number) => {
    const p = new URLSearchParams({ lat: at.lat.toFixed(4), lon: at.lon.toFixed(4), radius_m: String(metres), limit: "30" });
    // Near the visitor the closest come first; for a whole town the best documented do.
    if (!where.startsWith("@")) p.set("sort", "rank");
    if (food) p.set("q", food);
    return getJson<{ results: Place[] }>(`https://indiarestros.com/api/v1/restaurants?${p}`, signal, 25000);
  };
  let r = await ask(5000);
  if (!r.results.length) r = await ask(20000);
  if (!r.results.length) throw new UserError(food ? `Yahan "${food}" wali koi jagah list mein nahi mili. Doosra naam likhiye ya khaane ka naam hata dijiye.` : "Is jagah ke paas koi restaurant list mein nahi mila. Paas ka sheher likhiye.");
  return r.results;
}

export function RestaurantsTool() {
  const [q, setQ] = useParam("q");
  const [food, setFood] = useParam("khana");
  const { place, ready } = usePlace();
  // A search in the address comes first, then the visitor's own place, which is kept out of the address bar.
  const mine = q ? null : place;
  const here = mine?.own;
  const shown = q || (ready ? (mine?.name ?? "New Delhi") : "");
  const where = mine ? `${here ? "@" : "~"}${mine.lat},${mine.lon}` : shown;
  const { data, error, loading, retry } = useLookup(load, where && `${food.replaceAll("|", " ")}|${where}`);
  return (
    <>
      <SearchForm label="Sheher, ilaaka ya PIN code" placeholder="Indore" value={shown} button="Restaurant dhoondhiye" onSearch={setQ} />
      <LocateButton />
      <form className="fields filter" key={food} onSubmit={(e) => { e.preventDefault(); setFood(String(new FormData(e.currentTarget).get("khana") ?? "").trim()); }}>
        <label>Kya khana hai? (zaroori nahi)<input name="khana" list="khana-list" defaultValue={food} maxLength={40} autoComplete="off" placeholder="Biryani" /></label>
        <datalist id="khana-list">{foods.map((f) => <option key={f} value={f} />)}</datalist>
        <button className="btn quiet">Dekhiye</button>
      </form>
      <Status loading={loading} error={error} retry={retry} what="Restaurant dhoondh rahe hain" />
      {data && (
        <section className="result">
          <p className="headline">{here ? "Aapke paas" : `${shown} ke paas`}{food && `, ${food}`}</p>
          <ul className="places">
            {data.map((r) => (
              <li key={r.id}>
                <div>
                  <b>{r.name}</b> {r.open_now !== null && <span className={r.open_now ? "open" : "hint"}>{r.open_now ? "Abhi khula" : "Abhi band"}</span>}
                  <p>{r.address ?? [r.locality, r.city].filter(Boolean).join(", ")}</p>
                  <p className="hint">{[r.kind_label, r.diet === "pure-veg" && "Shuddh shakahari", r.cuisines.slice(0, 4).join(", ").replaceAll("-", " "), r.hours_today && r.hours_today !== "closed" && `Aaj ${r.hours_today.replaceAll(" to ", " se ")}`].filter(Boolean).join(". ")}</p>
                  <p className="acts">
                    {r.phone && <a href={`tel:${r.phone}`}>Phone kijiye</a>}
                    {r.maps_url?.startsWith("https://") && <a href={r.maps_url} target="_blank" rel="noopener">Map</a>}
                    {r.url.startsWith("https://indiarestros.com/") && <a href={r.menu_items ? `${r.url}/menu` : r.url} target="_blank" rel="noopener">{r.menu_items ? "Menu aur daam" : "Poori jaankari"}</a>}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <p className="hint">Menu IndiaRestros ki website par khulta hai. Timing aur phone badal sakte hain, jaane se pehle phone kar lijiye.</p>
        </section>
      )}
    </>
  );
}
