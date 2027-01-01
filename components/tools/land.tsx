"use client";
import { useState } from "react";
import { usePlace, type Place } from "@/lib/place";
import { useParam } from "@/lib/use-lookup";
import { Facts } from "../ui";

/** Square feet in one bigha. Custom, not law: it changes between districts too, so the figure can be typed in. */
const bighas: [string, string, number][] = [
  ["up-e", "Uttar Pradesh, poorvi aur Lucknow (20 biswa)", 27225],
  ["up-w", "Uttar Pradesh, pashchimi (5 biswa)", 6806.25],
  ["up-m", "Uttar Pradesh, kuchh zile (1008 gaj)", 9075],
  ["br", "Bihar, Jharkhand", 27225],
  ["rj-p", "Rajasthan, pakka bigha", 27225],
  ["rj-k", "Rajasthan, kachcha bigha", 17424],
  ["pb", "Punjab, Haryana (4 kanal)", 21780],
  ["pb-k", "Punjab, Haryana, kachcha (1008 gaj)", 9075],
  ["mp", "Madhya Pradesh", 12000],
  ["gj", "Gujarat", 17424],
  ["hp", "Himachal Pradesh", 8712],
  ["uk", "Uttarakhand, pahadi", 6806.25],
  ["wb", "West Bengal", 14400],
  ["as", "Assam", 14400],
];
const fixed: Record<string, [string, number]> = {
  acre: ["Acre", 43560], hectare: ["Hectare", 107639.104167], gaj: ["Gaj (sq yard)", 9], sqft: ["Square feet", 1], sqm: ["Square meter", 10.7639104167],
  kanal: ["Kanal", 5445], marla: ["Marla (272.25 sq ft)", 272.25], guntha: ["Guntha", 1089], cent: ["Cent, decimal", 435.6],
};
/** The usual bigha where the visitor is. In Uttar Pradesh the small one is used roughly west of Bareilly. */
const usual: Record<string, string> = { BR: "br", JH: "br", RJ: "rj-p", PB: "pb", HR: "pb", MP: "mp", GJ: "gj", HP: "hp", UK: "uk", WB: "wb", AS: "as" };
const bighaAt = (p: Place | null) => (p?.state === "UP" && p.lon < 79.3 ? "up-w" : usual[p?.state ?? ""] ?? "up-e");
const show = (n: number) => n.toLocaleString("en-IN", { maximumFractionDigits: n >= 100 ? 2 : 4 });

export function LandTool() {
  const [q] = useParam("q", "1 bigha");
  const [, startAmount = "1", startUnit = "bigha"] = q.match(/^([\d.]+)\s*(\w+)/) ?? [];
  const [amount, setAmount] = useState(startAmount);
  const [unit, setUnit] = useState(startUnit in fixed ? startUnit : "bigha");
  const { place } = usePlace();
  const local = bighaAt(place);
  // A hand-picked bigha holds until the visitor changes their place.
  const [picked, setPicked] = useState({ at: "", region: "" });
  const region = picked.region && picked.at === local ? picked.region : local;
  const setRegion = (next: string) => setPicked({ at: local, region: next });
  const [own, setOwn] = useState("3025");
  const bigha = region === "own" ? (Number(own) || 0) * 9 : bighas.find(([k]) => k === region)![2];
  const units: Record<string, [string, number]> = { bigha: ["Bigha", bigha], ...fixed };
  const area = (Number(amount) || 0) * units[unit][1];
  // The unit most people would check against comes first.
  const main = unit === "acre" ? "bigha" : "acre";
  return (
    <>
      <div className="fields">
        <label>Kitni zameen<input inputMode="decimal" value={amount} maxLength={12} onChange={(e) => setAmount(e.target.value.replace(/[^\d.]/g, ""))} /></label>
        <label>Naap<select value={unit} onChange={(e) => setUnit(e.target.value)}>
          {Object.entries(units).map(([k, [name]]) => <option key={k} value={k}>{name}</option>)}
        </select></label>
      </div>
      <div className="fields">
        <label>Aapke yahan ka bigha<select value={region} onChange={(e) => setRegion(e.target.value)}>
          {bighas.map(([k, name]) => <option key={k} value={k}>{name}</option>)}
          <option value="own">Apna naap likhiye</option>
        </select></label>
        {region === "own" && <label>1 bigha mein kitne gaj<input inputMode="decimal" value={own} maxLength={8} onChange={(e) => setOwn(e.target.value.replace(/[^\d.]/g, ""))} /></label>}
      </div>
      {area > 0 && (
        <section className="result">
          <p className="big" aria-live="polite">{bigha > 0 || main !== "bigha" ? `${show(area / units[main][1])} ${main}` : "–"} <small>{show(Number(amount))} {units[unit][0].toLowerCase()}</small></p>
          <Facts rows={Object.entries(units).filter(([k]) => k !== unit && units[k][1] > 0).map(([, [name, size]]) => [name, show(area / size)])} />
          <p className="hint">Yahan 1 bigha = {show(bigha / 9)} gaj = {show(bigha)} sq ft maana hai. Bigha ka naap rajya ke saath zile mein bhi badalta hai. Kharidne, bechne ya registry se pehle patwari ya tehsil se apna naap pakka kijiye.</p>
        </section>
      )}
    </>
  );
}
