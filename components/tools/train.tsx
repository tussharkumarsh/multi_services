"use client";
import { Fragment, useState } from "react";
import { dateText, timeText, UserError } from "@/lib/api";
import { useLookup, useParam } from "@/lib/use-lookup";
import { Icon } from "../art";
import { Choices, SearchForm, Status } from "../ui";

type Stop = {
  sequence: number; platform?: string; distance?: number; status?: string;
  stationCode?: string; stationName?: string; station?: { code: string; name: string };
  arrival?: string; departure?: string; arrivalDay?: number; departureDay?: number;
  scheduledArrival?: string; scheduledDeparture?: string; actualArrival?: string; actualDeparture?: string;
  delayArrival?: number; delayDeparture?: number;
};
type Info = { name: string; number: string; source: { name: string }; destination: { name: string }; runDays?: string[]; distance?: number };
type Train = {
  train: Info; status?: string; route: Stop[]; delayMinutes?: number; lastUpdatedAt?: string; isLive?: boolean; exceptions?: unknown[]; sample?: boolean;
  currentLocation?: { stationName: string; status: string; sequence?: number; distanceFromOriginKm?: number; delayMinutes?: number };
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

const clock = (t?: string) => (!t ? "" : t.includes("T") ? timeText(t) : timeText(`2000-01-01T${t.slice(0, 5)}:00+05:30`));
const span = (m: number) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} ghanta${m % 60 ? ` ${m % 60} min` : ""}`);
const nameOf = (s?: Stop) => s?.stationName ?? s?.station?.name ?? "";
const km = (n: number) => `${Math.round(n).toLocaleString("en-IN")} km`;

function Late({ min, guess }: { min?: number; guess?: boolean }) {
  if (min === undefined) return null;
  return <span className={`${min > 0 ? "pill late-by" : "pill"}${guess ? " guess" : ""}`}>{min > 0 ? `${span(min)} late` : "Samay par"}</span>;
}

/** Where the train is on its list of stops: `i` is the last stop it reached, `part` how far it is towards the next. */
function place({ route, currentLocation: c, status }: Train) {
  if (status === "not-started") return { i: -1, at: false, part: 0, gone: 0, ended: false };
  const seq = c?.sequence ?? route.find((s) => s.stationName === c?.stationName)?.sequence;
  let i = seq === undefined ? route.findLastIndex((s) => s.status && s.status !== "upcoming") : route.findLastIndex((s) => s.sequence <= seq);
  i = Math.max(i, 0);
  const ended = i === route.length - 1;
  const here = route[i].distance ?? 0;
  const gone = Math.max(c?.distanceFromOriginKm ?? here, here);
  const leg = (route[i + 1]?.distance ?? here) - here;
  const at = ended || (c?.status === "at-station" && route[i].sequence === seq);
  return { i, at, ended, gone, part: leg > 0 ? Math.min(Math.max((gone - here) / leg, 0), 1) : 0 };
}

/** The front of the train, coming down the line. */
const Engine = () => (
  <svg className="engine" viewBox="0 0 48 48" aria-hidden="true">
    <path d="M9 14a15 12 0 0 1 30 0v20a6 6 0 0 1-6 6H15a6 6 0 0 1-6-6z" fill="var(--art-c)" />
    <path d="M13 15a11 8 0 0 1 22 0v7H13z" fill="#fff" />
    <path d="M9 27h30v6H9z" fill="var(--art-b)" />
    <circle cx="16" cy="30" r="2.6" fill="#fff" /><circle cx="32" cy="30" r="2.6" fill="#fff" />
    <path d="M17 40l-4 6M31 40l4 6" stroke="var(--art-c)" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

function Now({ data, retry }: { data: Train; retry: () => void }) {
  const { train, route, currentLocation: c } = data;
  const { i, at, gone, ended } = place(data);
  const total = train.distance ?? route.at(-1)?.distance ?? 0;
  const share = ended ? 100 : total ? Math.min((gone / total) * 100, 100) : 0;
  const delay = (ended ? route[i].delayArrival : undefined) ?? c?.delayMinutes ?? data.delayMinutes;
  const next = route[i + 1];
  const spot = c?.stationName || nameOf(route[i]);
  return (
    <div className="now">
      {i < 0 ? <p className="where">Train abhi chali nahi hai</p> : <p className="where"><Late min={delay} /></p>}
      <p className="spot">
        {i < 0 ? <>{nameOf(route[0])} se {clock(route[0]?.actualDeparture ?? route[0]?.scheduledDeparture)} par chalegi</>
          : ended ? <>{nameOf(route[i])} pahunch gayi hai</>
          : at ? <>{spot} par khadi hai</>
          : c?.status === "departed" || spot === nameOf(route[i]) ? <>{spot} se nikal chuki hai</>
          : <>{spot} ke paas hai</>}
      </p>
      {i >= 0 && next && (
        <p>Agla station <b>{nameOf(next)}</b>, {clock(next.actualArrival ?? next.scheduledArrival)} tak
          {next.distance !== undefined && next.distance > gone && <>, {km(next.distance - gone)} door</>}{next.platform && <>, platform {next.platform}</>}</p>
      )}
      <div className="trip" style={{ "--share": `${share}%` } as React.CSSProperties}>
        <div className="runner"><Icon slug="train-status" /></div>
        <div className="rails">{route.map((s) => total > 0 && s.distance !== undefined && <i key={s.sequence} style={{ left: `${(s.distance / total) * 100}%` }} className={s.distance <= gone && i >= 0 ? "past" : undefined} />)}</div>
        <p><span>{train.source.name}</span>{i >= 0 && !ended && total > 0 && <b>{km(total - gone)} baaki</b>}<span>{train.destination.name}</span></p>
      </div>
      <p className="fresh">{data.lastUpdatedAt && <>{timeText(data.lastUpdatedAt)} ki jaankari</>} <button type="button" onClick={retry}>Taaza kijiye</button></p>
    </div>
  );
}

/** The real or expected time, with the timetable's time under it when they differ. */
const Time = ({ plan, real, past }: { plan?: string; real?: string; past?: boolean }) => {
  const [a, b] = [clock(plan), clock(real)];
  // A train that has passed without a recorded time must not show the timetable's time as if it were real.
  if (past && a && !b) return <span className="time unknown">Pata nahi</span>;
  return <span className="time">{b || a}{a && b && a !== b && <s><span className="gone">Tay samay </span>{a}</s>}</span>;
};

/** Every stop on one railway line, with the train standing at, or between, its stations. */
function Line({ data, live }: { data: Train; live: boolean }) {
  const [all, setAll] = useState(false);
  const { route } = data;
  const { i, at, part } = live ? place(data) : { i: -1, at: false, part: 0 };
  const hidden = all || i < 3 ? 0 : i - 1;
  const dateOf = (s: Stop) => s.actualArrival ?? s.scheduledArrival ?? s.actualDeparture ?? s.scheduledDeparture;
  const dayOf = (s: Stop) => s.arrivalDay ?? s.departureDay;
  return (
    <>
      <div className="line-head"><h2>Station</h2><span>Aana</span><span>Jaana</span></div>
      {hidden > 0 && <button type="button" className="earlier" onClick={() => setAll(true)}>Pichhle {hidden} station dikhaiye</button>}
      <ol className="line">
        {route.slice(hidden).map((s, k) => {
          const n = k + hidden;
          const day = dayOf(s), date = dateOf(s);
          const newDay = n > 0 && day !== undefined && day !== dayOf(route[n - 1]);
          const newDate = date && (k === 0 || date.slice(0, 10) !== dateOf(route[n - 1])?.slice(0, 10));
          const here = n === i && at;
          return (
            <Fragment key={s.sequence}>
              <li className={here ? "stop done here" : n <= i ? "stop done" : "stop"} aria-current={here ? "step" : undefined} style={{ "--i": Math.min(k, 12) } as React.CSSProperties}>
                <span className="mark">{here && <Engine />}</span>
                <div>
                  {live ? newDate && <small className="day">{dateText(date, { weekday: "long", day: "numeric", month: "long" })}</small> : newDay && <small className="day">Din {day}</small>}
                  <b>{nameOf(s)}</b> <small>{s.stationCode ?? s.station?.code}</small>
                </div>
                <Time plan={s.scheduledArrival ?? s.arrival} real={s.actualArrival} past={live && n <= i} />
                <Time plan={s.scheduledDeparture ?? s.departure} real={s.actualDeparture} past={live && n < i + (at ? 0 : 1)} />
                <p>{live && <Late min={s.delayArrival ?? s.delayDeparture} guess={n > i} />}{s.platform && <span>Platform {s.platform}</span>}{s.distance !== undefined && s.distance > 0 && <span className="far">{km(s.distance)}</span>}</p>
              </li>
              {live && n === i && !at && (
                <li className="between" style={{ "--part": part } as React.CSSProperties}><span className="mark"><Engine /></span><b>Train yahan hai</b></li>
              )}
            </Fragment>
          );
        })}
      </ol>
    </>
  );
}

export function TrainTool() {
  const [q, setQ] = useParam("q");
  const [view, setView] = useParam("view", "live");
  const live = view !== "schedule";
  const key = q ? `${live ? "live" : "schedule"}:${q}` : "";
  const { data, error, loading, retry } = useLookup(load, key);
  return (
    <>
      <Choices label="Kya dekhna hai" value={view} onChange={setView} options={[["live", "Live status"], ["schedule", "Time table"]]} />
      <SearchForm label="Train number" placeholder="12919" value={q} button="Dekhiye" onSearch={setQ} inputMode="numeric" maxLength={5} pattern="\d{5}" title="5 ank ka train number" />
      <Status loading={loading} error={error} retry={retry} what="Train ki jaankari la rahe hain" />
      {data && data.route.length > 0 && (
        <section className="result train tone-lilac" key={key}>
          {data.sample && <p className="notice">Ye namoona hai, aapki train ki live jaankari nahi. Asli jaankari live website par aati hai.</p>}
          {!!data.exceptions?.length && <p className="notice">Is train mein aaj badlav hai: cancel, raasta ya samay badla ho sakta hai. 139 par confirm kijiye.</p>}
          {live && data.isLive === false && data.status !== "not-started" && <p className="notice">Abhi train ki live jagah nahi mil rahi. Neeche ka samay anumaan hai.</p>}
          <p className="headline">{data.train.number} {data.train.name}</p>
          <p className="runs">{data.train.source.name} se {data.train.destination.name}{data.train.runDays?.length ? <>. Chalti hai: {data.train.runDays.length === 7 ? "roz" : data.train.runDays.map((d) => days[d] ?? d).join(", ")}</> : null}</p>
          {live && <Now data={data} retry={retry} />}
          <Line data={data} live={live} />
          <p className="hint">{live && "Aage ke stations ka samay anumaan hai. "}Ye private service ka data hai, Indian Railways ka nahi. Nikalne se pehle NTES ya 139 par confirm kijiye.</p>
        </section>
      )}
    </>
  );
}
