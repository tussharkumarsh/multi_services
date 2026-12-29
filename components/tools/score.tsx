"use client";
import { useEffect } from "react";
import { dateText, getJson, timeText } from "@/lib/api";
import { useLookup, useParam } from "@/lib/use-lookup";
import { Choices, Status } from "../ui";

type Innings = { runs: number; wickets: number; overs: string };
type Match = {
  home: string; away: string; home_score: string | null; away_score: string | null; home_score_text?: string | null; away_score_text?: string | null;
  home_innings?: Innings[]; away_innings?: Innings[]; home_shootout_score?: number | null; away_shootout_score?: number | null;
  status: string; live_minute: number | string | null; time: string; competition: string; competition_popular: boolean; country: string; url: string;
  result_text?: string;
};
type Sport = "cricket" | "football" | "tennis";
const order = ["live", "interrupted", "upcoming", "finished"];
const said: Record<string, string> = {
  live: "Live", interrupted: "Ruka hua", finished: "Khatam", postponed: "Taal diya gaya", cancelled: "Radd", abandoned: "Radd",
};
const place = (m: Match) => (order.includes(m.status) ? order.indexOf(m.status) : 9);
const fame = (m: Match) => (/\bindia\b/i.test(`${m.home} ${m.away}`) ? 0 : m.competition_popular ? 1 : m.country === "India" ? 2 : 3);

async function load(sport: string, signal: AbortSignal) {
  const r = await getJson<{ matches: Match[]; updated?: string }>(`https://sportscore.com/api/widget/matches/?sport=${sport}&limit=50`, signal);
  const groups = new Map<string, Match[]>();
  for (const m of r.matches.toSorted((a, b) => place(a) - place(b) || fame(a) - fame(b) || a.time.localeCompare(b.time)))
    groups.set(m.competition, [...(groups.get(m.competition) ?? []), m]);
  return { groups: [...groups], live: r.matches.filter((m) => m.status === "live").length, at: new Date().toISOString() };
}

/** A side that has not batted yet is sent as 0/0 after 0 overs. */
const waiting = (list?: Innings[]) => list?.length === 1 && !list[0].runs && !list[0].wickets && !+list[0].overs;
const overs = (list?: Innings[]) => (list?.length && !waiting(list) ? `${list.at(-1)!.overs} over` : "");

export function ScoreTool() {
  const [picked, setSport] = useParam("sport", "cricket");
  const sport: Sport = picked === "football" || picked === "tennis" ? picked : "cricket";
  const { data, error, loading, retry, refresh } = useLookup(load, sport);
  useEffect(() => {
    const t = setInterval(() => document.hidden || refresh(), 60000);
    return () => clearInterval(t);
  }, [refresh]);
  return (
    <>
      <Choices<Sport> label="Khel" value={sport} onChange={setSport} options={[["cricket", "Cricket"], ["football", "Football"], ["tennis", "Tennis"]]} />
      <Status loading={loading} error={error} retry={retry} what="Score la rahe hain" />
      {data && (
        <section className="result">
          <p className="headline">{data.live ? `${data.live} match live` : "Abhi koi match live nahi"} <small>{timeText(data.at)} tak</small></p>
          {data.groups.length === 0 && <p>Is khel ka aaj koi match nahi hai. Doosra khel chuniye.</p>}
          {data.groups.map(([name, list]) => (
            <div key={name}>
              <h2>{name}</h2>
              <ul className="matches">{list.map((m) => <Card key={m.url + m.time} m={m} />)}</ul>
            </div>
          ))}
        </section>
      )}
    </>
  );
}

function Card({ m }: { m: Match }) {
  const began = m.status === "live" || m.status === "finished" || m.status === "interrupted";
  const side = (name: string, score?: string | null, extra?: string, shootout?: number | null) => (
    <span className="side"><span>{name}</span>{began && <b>{score ?? "–"}{shootout != null && ` (${shootout})`}{extra && <small> {extra}</small>}</b>}</span>
  );
  return (
    <li>
      <a href={`https://sportscore.com${m.url}`} target="_blank" rel="noopener nofollow">
        <span className={`state ${m.status}`}>
          {m.status === "upcoming" ? `${dateText(m.time, { day: "numeric", month: "short" })}, ${timeText(m.time)}` : (said[m.status] ?? "Jaankari nahi")}
          {m.status === "live" && m.live_minute ? (m.live_minute === "HT" ? ", half time" : /^[\d+]+$/.test(String(m.live_minute)) ? ` ${m.live_minute}'` : ` ${m.live_minute}`) : ""}
        </span>
        {side(m.home, waiting(m.home_innings) ? null : (m.home_score_text ?? m.home_score), overs(m.home_innings), m.home_shootout_score)}
        {side(m.away, waiting(m.away_innings) ? null : (m.away_score_text ?? m.away_score), overs(m.away_innings), m.away_shootout_score)}
        {m.status === "finished" && m.result_text && <span className="hint">{m.result_text}</span>}
      </a>
    </li>
  );
}
