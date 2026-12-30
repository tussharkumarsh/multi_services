"use client";
import { useEffect } from "react";
import { dateText, timeText } from "@/lib/api";
import { getMatches, waiting, type Innings, type Match } from "@/lib/score";
import { useLookup, useParam } from "@/lib/use-lookup";
import { Choices, Status } from "../ui";

type Sport = "cricket" | "football" | "tennis";
const said: Record<string, string> = {
  live: "Live", interrupted: "Ruka hua", finished: "Khatam", postponed: "Taal diya gaya", cancelled: "Radd", abandoned: "Radd",
};
async function load(sport: string, signal: AbortSignal) {
  const matches = await getMatches(sport, signal);
  const groups = new Map<string, Match[]>();
  for (const m of matches)
    groups.set(m.competition, [...(groups.get(m.competition) ?? []), m]);
  return { groups: [...groups], live: matches.filter((m) => m.status === "live").length, at: new Date().toISOString() };
}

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
