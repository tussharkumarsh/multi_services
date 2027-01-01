"use client";
import Link from "next/link";
import { dateText, getJson, rupees, UserError } from "@/lib/api";
import { useLookup, useParam } from "@/lib/use-lookup";
import { Facts, SearchForm, Status } from "../ui";

type Scheme = { schemeCode: number; schemeName: string };
type Fund = { name: string; house: string; category: string; now: { date: string; nav: number }; before: { nav: number } | null; growth: { years: number; yearly: number }[] };

// Payouts lower the NAV of these plans, so growth worked out from it would be wrong.
const paysOut = (name: string) => /idcw|dividend|bonus|payout/i.test(name);

async function search(q: string, signal: AbortSignal) {
  const found = await getJson<Scheme[]>(`/api/fund?q=${encodeURIComponent(q)}`, signal, 25000);
  if (!found.length) throw new UserError(`"${q}" naam ka fund nahi mila. Sirf company aur fund ka naam likhiye, jaise SBI Small Cap.`);
  return { total: found.length, list: found.toSorted((a, b) => +paysOut(a.schemeName) - +paysOut(b.schemeName)).slice(0, 40) };
}
async function loadFund(code: string, signal: AbortSignal) {
  const f = await getJson<Fund>(`/api/fund/${encodeURIComponent(code)}`, signal, 25000);
  return { ...f, old: Date.now() - Date.parse(f.now.date) > 15 * 86400_000 };
}
const percent = (n: number) => `${n > 0 ? "+" : ""}${(n * 100).toFixed(2)}%`;

export function FundTool() {
  const [q] = useParam("q");
  const [code, setCode] = useParam("fund");
  const list = useLookup(search, code ? "" : q);
  const { data: f, error, loading, retry } = useLookup(loadFund, code);
  const open = (next: string) => window.history.pushState(null, "", `?q=${encodeURIComponent(next)}`);
  return (
    <>
      <SearchForm label="Fund ka naam" placeholder="SBI Small Cap" value={q} button="Fund dhoondhiye" onSearch={open} hint="Company aur fund ka naam English mein likhiye." />
      <Status loading={list.loading || loading} error={list.error ?? error} retry={list.error ? list.retry : retry} what={code ? "NAV la rahe hain" : "Fund dhoondh rahe hain"} />
      {list.data && (
        <section className="result">
          <p className="headline">{list.data.total} fund mile, apna chuniye</p>
          <ul className="funds">
            {list.data.list.map((s) => <li key={s.schemeCode}><button type="button" onClick={() => setCode(String(s.schemeCode))}>{s.schemeName}</button></li>)}
          </ul>
          {list.data.total > list.data.list.length && <p className="hint">Pehle {list.data.list.length} dikhaye hain. Naam thoda aur poora likhiye.</p>}
        </section>
      )}
      {f && (
        <section className="result">
          <p className="headline">{f.name}</p>
          <p className="big">{rupees(f.now.nav)} <small>ek unit ka NAV, {dateText(f.now.date)}</small></p>
          {f.old && <p className="hint">Ye NAV purana hai. Ho sakta hai ye fund band ho gaya ho ya kisi doosre fund mein mil gaya ho.</p>}
          <Facts rows={[
            ["Pichhle din se", f.before && `${percent(f.now.nav / f.before.nav - 1)} (${rupees(f.now.nav - f.before.nav).replace("₹-", "-₹")})`],
            ...(paysOut(f.name) ? [] : f.growth.map((g): [string, string] => [g.years === 1 ? "1 saal mein" : `${g.years} saal, har saal ausat`, percent(g.yearly)])),
            ["Kism", f.category], ["Company", f.house],
          ]} />
          {paysOut(f.name) && <p className="hint">Is plan mein paisa beech-beech mein baanta jaata hai, isliye sirf NAV se iski kamai nahi nikalti.</p>}
          <p className="hint">Pehle ki kamai aage ki guarantee nahi hai, aur ye nivesh ki salah nahi hai. Hisaab lagane ke liye <Link href="/calculator?q=sip" prefetch={false}>SIP calculator</Link> dekhiye.</p>
          {q && <button type="button" className="btn quiet" onClick={() => open(q)}>Baaki fund dekhiye</button>}
        </section>
      )}
    </>
  );
}
