"use client";
import { useState } from "react";
import { dateText, getRates } from "@/lib/api";
import { currencies } from "@/lib/currencies";
import { useLookup, useParam } from "@/lib/use-lookup";
import { Status } from "../ui";

const load = (_: string, s: AbortSignal) => getRates(s);
const fmt = (n: number) => n.toLocaleString("en-IN", { maximumFractionDigits: n < 1 ? 5 : 2 });
const Options = () => currencies.map((c) => <option key={c.code} value={c.code}>{c.code.toUpperCase()}, {c.name}</option>);

export function CurrencyTool() {
  const [q] = useParam("q");
  const [, startAmount, startCode] = q.match(/^(\d+(?:\.\d+)?) ([a-z]{3})$/) ?? [];
  const [amount, setAmount] = useState(startAmount ?? "1");
  const [from, setFrom] = useState(currencies.some((c) => c.code === startCode) ? startCode : "usd");
  const [to, setTo] = useState(startCode === "inr" ? "usd" : "inr");
  const { data, error, loading, retry } = useLookup(load, "rates");
  const rate = data ? (data.inr[to] ?? 1) / (data.inr[from] ?? 1) : 0;
  const n = Number(amount);
  return (
    <>
      <div className="fields">
        <label>Amount<input inputMode="decimal" value={amount} maxLength={14} onChange={(e) => setAmount(e.target.value.replace(/[^\d.]/g, ""))} /></label>
        <label>Is currency se<select value={from} onChange={(e) => setFrom(e.target.value)}><Options /></select></label>
        <button type="button" className="btn quiet" onClick={() => { setFrom(to); setTo(from); }}>Ulta kijiye</button>
        <label>Is currency mein<select value={to} onChange={(e) => setTo(e.target.value)}><Options /></select></label>
      </div>
      <Status loading={loading} error={error} retry={retry} what="Aaj ke rate la rahe hain" />
      {data && (
        <section className="result" aria-live="polite">
          {Number.isFinite(n) && amount !== "" ? (
            <p className="big">{fmt(n * rate)} {to.toUpperCase()} <small>{fmt(n)} {from.toUpperCase()} ke badle</small></p>
          ) : <p>Upar amount likhiye.</p>}
          <p className="hint">1 {from.toUpperCase()} = {fmt(rate)} {to.toUpperCase()}. Rate {dateText(data.date)} ka hai. Bank aur card ka rate alag hota hai.</p>
        </section>
      )}
    </>
  );
}
