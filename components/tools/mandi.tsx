"use client";
import { useState } from "react";
import { dateText, getJson, rupees, UserError } from "@/lib/api";
import { cropLabel, crops, mandiStates } from "@/lib/crops";
import { usePlace } from "@/lib/place";
import { useLookup, useParam } from "@/lib/use-lookup";
import { Status } from "../ui";

type Row = { market: string; district: string; variety: string; date: string; min: number; max: number; modal: number };
const states = Object.values(mandiStates);
const wait = "Mandi ke daam la rahe hain. Pehli baar mein ek minute tak lag sakta hai";

const loadList = (state: string, signal: AbortSignal) =>
  getJson<string[]>(`/api/mandi?state=${encodeURIComponent(state)}`, signal, 85000);

async function loadPrices(q: string, signal: AbortSignal) {
  const [state, commodity] = q.split("|");
  const r = await getJson<{ full: boolean; rows: Row[] }>(`/api/mandi?${new URLSearchParams({ state, commodity })}`, signal, 85000);
  if (!r.rows.length) throw new UserError("Is hafte is fasal ka daam kisi mandi se nahi aaya. Doosri fasal ya rajya chuniye.");
  return r;
}

const middle = (n: number[]) => n.toSorted((a, b) => a - b)[Math.floor(n.length / 2)];

export function MandiTool() {
  const [chosen, setState] = useParam("state");
  const { place, ready } = usePlace();
  const own = place ? mandiStates[place.state] : undefined;
  const state = chosen || (ready ? (own ?? "Maharashtra") : "");
  const [wanted, setWanted] = useParam("q", "Onion");
  const [find, setFind] = useState("");
  const list = useLookup(loadList, state);
  // Not every state trades every crop.
  const common = crops.filter((c) => list.data?.includes(c.name)).map((c) => c.name);
  const commodity = !list.data ? "" : list.data.includes(wanted) ? wanted : (common[0] ?? list.data[0] ?? "");
  const { data, error, loading, retry } = useLookup(loadPrices, commodity && `${state}|${commodity}`);
  const newest = data?.rows[0].date;
  const today = data?.rows.filter((r) => r.date === newest) ?? [];
  const mid = today.length ? middle(today.map((r) => r.modal)) : 0;
  // The visitor's own district comes first.
  const near = (r: Row) => state === own && Boolean(place?.district) && r.district.toLowerCase() === place!.district.toLowerCase();
  const nearby = data?.rows.some(near);
  const rows = data?.rows.filter((r) => `${r.market} ${r.district}`.toLowerCase().includes(find.trim().toLowerCase())).toSorted((a, b) => +near(b) - +near(a)) ?? [];
  return (
    <>
      <div className="fields">
        <label>Rajya<select value={state} onChange={(e) => setState(e.target.value)}>
          {states.map((s) => <option key={s}>{s}</option>)}
        </select></label>
        <label>Fasal, sabzi ya phal<select value={commodity} disabled={!list.data} onChange={(e) => setWanted(e.target.value)}>
          {!list.data && <option value="">List la rahe hain</option>}
          {common.length > 0 && <optgroup label="Zyada dekhe jaane wale">{common.map((c) => <option key={c} value={c}>{cropLabel(c)}</option>)}</optgroup>}
          <optgroup label="Baaki sab">{list.data?.filter((c) => !common.includes(c)).map((c) => <option key={c}>{c}</option>)}</optgroup>
        </select></label>
      </div>
      {!chosen && place?.stateName && !own && <p className="hint">{place.stateName} ki mandiyon ka data abhi nahi milta, isliye Maharashtra ke daam dikha rahe hain. Upar se doosra rajya chun sakte hain.</p>}
      <Status loading={list.loading || loading} error={list.error ?? error} retry={list.error ? list.retry : retry} what={wait} />
      {data && newest && (
        <section className="result">
          <p className="headline">{cropLabel(commodity)}, {state}</p>
          <p className="big">{rupees(mid / 100)} <small>kilo, {rupees(mid, 0)} quintal</small></p>
          <p className="hint">{dateText(newest)} ko {today.length} daam ke beech ka daam. Ye mandi ka thok bhaav hai, dukaan par daam zyada hota hai.</p>
          {data.rows.length > 10 && (
            <div className="fields filter"><label>Apni mandi ya zila dhoondhiye<input value={find} onChange={(e) => setFind(e.target.value)} autoComplete="off" /></label></div>
          )}
          {nearby && <p className="hint">Aapke zile {place!.district} ki mandiyan sabse upar hain.</p>}
          {rows.length === 0 && <p>Is naam ki mandi list mein nahi hai.</p>}
          {rows.length > 0 && (
            <div className="scroll">
              <table>
                <thead><tr><th>Mandi</th><th className="num">Quintal ka daam</th><th className="num">Kam se zyada</th><th>Kism</th><th>Tareekh</th></tr></thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.market + r.variety}>
                      <th scope="row">{r.market} <small>{r.district}</small></th>
                      <td className="num"><b>{rupees(r.modal, 0)}</b></td>
                      <td className="num">{rupees(r.min, 0)} – {rupees(r.max, 0)}</td>
                      <td>{r.variety}</td>
                      <td>{dateText(r.date, { day: "numeric", month: "short" })}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {!data.full && <p className="hint">Is fasal ke daam bahut mandiyon se aate hain. List mein sirf sabse nayi 200 entries hain, isliye kuch mandiyan chhoot sakti hain.</p>}
        </section>
      )}
    </>
  );
}
