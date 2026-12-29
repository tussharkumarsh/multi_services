"use client";
import { useState } from "react";
import { dateText, getRates, perGram, rupees } from "@/lib/api";
import { useLookup } from "@/lib/use-lookup";
import { Choices, Status } from "../ui";

const load = (_: string, s: AbortSignal) => getRates(s);
const kinds = { "24": ["Sona 24K", "xau", 1], "22": ["Sona 22K", "xau", 22 / 24], "18": ["Sona 18K", "xau", 18 / 24], ag: ["Chandi", "xag", 1] } as const;
type Kind = keyof typeof kinds;
// Object keys like "24" sort numerically, so the display order is written out.
const order: Kind[] = ["24", "22", "18", "ag"];

export function GoldTool() {
  const [kind, setKind] = useState<Kind>("24");
  const [grams, setGrams] = useState("10");
  const { data, error, loading, retry } = useLookup(load, "rates");
  const price = (k: Kind) => (data ? perGram(data, kinds[k][1]) * kinds[k][2] : 0);
  return (
    <>
      <Choices label="Dhaatu" value={kind} onChange={setKind} options={order.map((k) => [k, kinds[k][0]])} />
      <div className="fields">
        <label>Wazan (gram)<input inputMode="decimal" value={grams} maxLength={9} onChange={(e) => setGrams(e.target.value.replace(/[^\d.]/g, ""))} /></label>
      </div>
      <Status loading={loading} error={error} retry={retry} what="Aaj ka bhaav la rahe hain" />
      {data && (
        <section className="result" aria-live="polite">
          <p className="big">{rupees(price(kind) * (Number(grams) || 0), 0)} <small>{Number(grams) || 0} gram {kinds[kind][0]}</small></p>
          <table>
            <thead><tr><th>Dhaatu</th><th className="num">1 gram</th><th className="num">10 gram</th></tr></thead>
            <tbody>
              {order.map((k) => (
                <tr key={k}><th scope="row">{kinds[k][0]}</th><td className="num">{rupees(price(k))}</td><td className="num">{rupees(price(k) * 10, 0)}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="hint">Ye {dateText(data.date)} ka international bhaav hai. Isme import duty, GST aur making charge nahi hai, isliye jeweller ka rate isse zyada hoga.</p>
        </section>
      )}
    </>
  );
}
