"use client";
import { useState } from "react";
import { getJson, UserError } from "@/lib/api";
import { useLookup, useParam } from "@/lib/use-lookup";
import { Status } from "../ui";

const langs: [string, string][] = [
  ["en", "English"], ["hi", "Hindi"], ["pa", "Punjabi"], ["bn", "Bengali"], ["mr", "Marathi"], ["gu", "Gujarati"],
  ["ta", "Tamil"], ["te", "Telugu"], ["kn", "Kannada"], ["ml", "Malayalam"], ["ur", "Urdu"], ["ne", "Nepali"],
];
type Reply = { responseData: { translatedText: string }; responseStatus: number | string; quotaFinished?: boolean };

async function load(key: string, signal: AbortSignal) {
  const { from, to, text } = JSON.parse(key) as Record<string, string>;
  const r = await getJson<Reply>(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${from}|${to}`, signal);
  if (r.quotaFinished || Number(r.responseStatus) === 429) throw new UserError("Aaj ki free translate limit poori ho gayi. Kal phir koshish kijiye.");
  if (Number(r.responseStatus) !== 200) throw new UserError("Is text ka translation nahi mila. Chhota vaakya likh kar dekhiye.");
  return r.responseData.translatedText;
}

export function TranslateTool() {
  const [q, setQ] = useParam("q");
  const indic = /[\u0900-\u097f]/.test(q);
  const [from, setFrom] = useState(indic ? "hi" : "en");
  const [to, setTo] = useState(indic ? "en" : "hi");
  const [copied, setCopied] = useState("");
  const { data, error, loading, retry } = useLookup(load, q && from !== to ? JSON.stringify({ from, to, text: q }) : "");
  const Options = langs.map(([k, v]) => <option key={k} value={k}>{v}</option>);
  return (
    <>
      <form className="search" key={q} onSubmit={(e) => {
        e.preventDefault();
        const t = String(new FormData(e.currentTarget).get("t")).trim();
        if (t) setQ(t);
      }}>
        <div className="fields">
          <label>Is bhasha se<select value={from} onChange={(e) => setFrom(e.target.value)}>{Options}</select></label>
          <button type="button" className="btn quiet" onClick={() => { setFrom(to); setTo(from); }}>Ulta kijiye</button>
          <label>Is bhasha mein<select value={to} onChange={(e) => setTo(e.target.value)}>{Options}</select></label>
        </div>
        <label htmlFor="t">Text</label>
        <textarea id="t" name="t" rows={3} maxLength={450} required defaultValue={q} placeholder="Good morning, aap kaise hain" />
        <button className="btn">Translate kijiye</button>
        <p className="hint">Ek baar mein 450 akshar tak. Password ya niji jaankari na likhiye.</p>
      </form>
      {from === to && <p className="problem">Dono bhashayein ek hi hain. Ek badal dijiye.</p>}
      <Status loading={loading} error={error} retry={retry} what="Translate ho raha hai" />
      {data && (
        <section className="result">
          <p className="headline" lang={to}>{data}</p>
          <button type="button" className="btn quiet" onClick={() => navigator.clipboard.writeText(data).then(() => setCopied(data))}>
            {copied === data ? "Copy ho gaya" : "Copy kijiye"}
          </button>
        </section>
      )}
    </>
  );
}
