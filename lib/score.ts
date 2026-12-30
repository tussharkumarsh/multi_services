import { getJson } from "./api";

export type Innings = { runs: number; wickets: number; overs: string };
export type Match = {
  home: string; away: string; home_score: string | null; away_score: string | null; home_score_text?: string | null; away_score_text?: string | null;
  home_innings?: Innings[]; away_innings?: Innings[]; home_shootout_score?: number | null; away_shootout_score?: number | null;
  status: string; live_minute: number | string | null; time: string; competition: string; competition_popular: boolean; country: string; url: string;
  result_text?: string;
};

const order = ["live", "interrupted", "upcoming", "finished"];
const place = (m: Match) => (order.includes(m.status) ? order.indexOf(m.status) : 9);
const fame = (m: Match) => (/\bindia\b/i.test(`${m.home} ${m.away}`) ? 0 : m.competition_popular ? 1 : m.country === "India" ? 2 : 3);

/** A side that has not batted yet is sent as 0/0 after 0 overs. */
export const waiting = (list?: Innings[]) => list?.length === 1 && !list[0].runs && !list[0].wickets && !+list[0].overs;

/** Today's matches: live first, then the ones most people here follow. */
export async function getMatches(sport: string, signal: AbortSignal) {
  const r = await getJson<{ matches: Match[] }>(`https://sportscore.com/api/widget/matches/?sport=${sport}&limit=50`, signal);
  return r.matches.toSorted((a, b) => place(a) - place(b) || fame(a) - fame(b) || a.time.localeCompare(b.time));
}
