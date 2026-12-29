"use client";
import { timeText, UserError } from "@/lib/api";
import { useLookup, useParam } from "@/lib/use-lookup";
import { Choices, Facts, SearchForm, Status } from "../ui";

type Stop = {
  sequence: number; platform?: string; distance?: number; status?: string;
  stationCode?: string; stationName?: string; station?: { code: string; name: string };
  arrival?: string; departure?: string;
  scheduledArrival?: string; scheduledDeparture?: string; actualArrival?: string; actualDeparture?: string;
  delayArrival?: number; delayDeparture?: number;
};
type Info = { name: string; number: string; source: { name: string }; destination: { name: string }; runDays?: string[] };
type Train = {
  train: Info; status?: string; route: Stop[]; delayMinutes?: number; lastUpdatedAt?: string;
  currentLocation?: { stationName: string; status: string; delayMinutes?: number };
};
const days: Record<string, string> = { mon: "Som", tue: "Mangal", wed: "Budh", thu: "Guru", fri: "Shukra", sat: "Shani", sun: "Ravi" };

async function load(key: string, signal: AbortSignal): Promise<Train> {
  const [view, number] = key.split(":");
  let res: Response;
  try {
    res = await fetch(`/api/train/${encodeURIComponent(number)}?view=${view}`, { signal });
  } catch {
    throw new UserError("Server se jawab nahi mila. Internet check karke dobara koshish kijiye.");
  }
  if (res.ok) return res.json();
  const { error } = await res.json().catch(() => ({ error: "" }));
  if (error === "NO_KEY") throw new UserError("Train service abhi chalu nahi hui hai. Tab tak enquiry.indianrail.gov.in par dekhiye.");
  if (res.status === 400) throw new UserError("Train number 5 ank ka hota hai, jaise 12919.");
  if (res.status === 404) throw new UserError(`${number} number ki train nahi mili. Number check kijiye.`);
  if (res.status === 422) throw new UserError("Ye train aaj nahi chal rahi. Time table dekhiye.");
  if (res.status === 429) throw new UserError("Train service ki free limit abhi poori ho gayi hai. Baad mein koshish kijiye.");
  throw new UserError("Train ki jaankari abhi nahi mil rahi. Thodi der baad koshish kijiye.");
}

const clock = (t?: string) => (!t ? "" : t.includes("T") ? timeText(t) : t.slice(0, 5));
const late = (m?: number) => (m === undefined ? "" : m > 0 ? `${m} min late` : "Samay par");

export function TrainTool() {
  const [q, setQ] = useParam("q");
  const [view, setView] = useParam("view", "live");
  const { data, error, loading, retry } = useLookup(load, q ? `${view === "schedule" ? "schedule" : "live"}:${q}` : "");
  const live = view !== "schedule";
  const waiting = data?.status === "not-started";
  const delay = data?.currentLocation?.delayMinutes ?? data?.delayMinutes;
  return (
    <>
      <Choices label="Kya dekhna hai" value={view} onChange={setView} options={[["live", "Live status"], ["schedule", "Time table"]]} />
      <SearchForm label="Train number" placeholder="12919" value={q} button="Dekhiye" onSearch={setQ} inputMode="numeric" maxLength={5} pattern="\d{5}" title="5 ank ka train number" />
      <Status loading={loading} error={error} retry={retry} what="Train ki jaankari la rahe hain" />
      {data && (
        <section className="result">
          <p className="headline">{data.train.number} {data.train.name}</p>
          <p>{data.train.source.name} se {data.train.destination.name}</p>
          {live && waiting && <p className="headline">Train abhi chali nahi hai. Chalne ka samay: {clock(data.route[0]?.actualDeparture ?? data.route[0]?.scheduledDeparture)}, {data.route[0]?.stationName}</p>}
          {live && !waiting && data.currentLocation && <p className="big">{data.currentLocation.stationName} <small className={(delay ?? 0) > 0 ? "late" : "ontime"}>{late(delay)}</small></p>}
          <Facts rows={[
            ["Chalne ke din", data.train.runDays?.length === 7 ? "Roz" : data.train.runDays?.map((d) => days[d] ?? d).join(", ")],
            ["Update", live && data.lastUpdatedAt ? timeText(data.lastUpdatedAt) : null],
          ]} />
          <div className="scroll">
            <table>
              <thead><tr><th>Station</th><th>Aagman</th><th>Prasthan</th>{live && <th>Deri</th>}<th>Platform</th></tr></thead>
              <tbody>
                {data.route.map((s) => (
                  <tr key={s.sequence} className={live && s.stationName === data.currentLocation?.stationName ? "here" : undefined}>
                    <th scope="row">{s.stationName ?? s.station?.name} <small>{s.stationCode ?? s.station?.code}</small></th>
                    <td>{clock(s.actualArrival ?? s.scheduledArrival ?? s.arrival)}</td>
                    <td>{clock(s.actualDeparture ?? s.scheduledDeparture ?? s.departure)}</td>
                    {live && <td>{late(s.delayArrival ?? s.delayDeparture)}</td>}
                    <td>{s.platform}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="hint">{live && "Aage ke stations ka samay anumaan hai. "}Ye private service ka data hai, Indian Railways ka nahi. Nikalne se pehle NTES ya 139 par confirm kijiye.</p>
        </section>
      )}
    </>
  );
}
