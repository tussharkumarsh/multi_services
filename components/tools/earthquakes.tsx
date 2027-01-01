"use client";
import { dateText, getJson, timeText } from "@/lib/api";
import { kmBetween, usePlace } from "@/lib/place";
import { useLookup } from "@/lib/use-lookup";
import { Status } from "../ui";

type Quake = { id: string; properties: { mag: number; place: string | null; time: number; url: string }; geometry: { coordinates: number[] } };
async function load(_: string, signal: AbortSignal) {
  const start = new Date(Date.now() - 30 * 86400_000).toISOString().slice(0, 10);
  const r = await getJson<{ features: Quake[] }>(
    `https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&starttime=${start}&minlatitude=5&maxlatitude=38&minlongitude=66&maxlongitude=99&minmagnitude=3.5&orderby=time&limit=60`, signal);
  return r.features;
}
const level = (m: number) => (m >= 6 ? "strong" : m >= 5 ? "mid" : "light");

export function EarthquakesTool() {
  const { data, error, loading, retry } = useLookup(load, "in");
  const { place } = usePlace();
  return (
    <>
      <Status loading={loading} error={error} retry={retry} />
      {data?.length === 0 && <p>Pichhle 30 din mein 3.5 se bada koi bhukamp darj nahi hua.</p>}
      {data && data.length > 0 && (
        <section className="result">
          <p className="headline">30 din mein {data.length} bhukamp, 3.5 ya usse bade</p>
          <div className="scroll">
            <table>
              <thead><tr><th>Magnitude</th><th>Jagah</th><th>Samay (IST)</th>{place && <th className="num">{place.own ? "Aapse" : `${place.name} se`} door</th>}<th className="num">Gehrai</th></tr></thead>
              <tbody>
                {data.map((f) => {
                  const iso = new Date(f.properties.time).toISOString();
                  return (
                    <tr key={f.id}>
                      <td><span className={`mag ${level(f.properties.mag)}`}>{f.properties.mag.toFixed(1)}</span></td>
                      <th scope="row"><a href={f.properties.url} target="_blank" rel="noopener">{f.properties.place ?? "Jagah darj nahi"}</a></th>
                      <td>{dateText(iso, { day: "numeric", month: "short" })}, {timeText(iso)}</td>
                      {place && <td className="num">{Math.round(kmBetween(place.lat, place.lon, f.geometry.coordinates[1], f.geometry.coordinates[0])).toLocaleString("en-IN")} km</td>}
                      <td className="num">{Math.round(f.geometry.coordinates[2])} km</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="hint">Ye chetavni system nahi hai. Emergency mein 112 par call kijiye.</p>
        </section>
      )}
    </>
  );
}
