"use client";
import { useState } from "react";
import { rupees } from "@/lib/api";
import { useParam } from "@/lib/use-lookup";
import { Choices, Facts } from "../ui";

type Kind = "emi" | "sip" | "gst";
const digits = (s: string) => s.replace(/[^\d.]/g, "").replace(/(\..*)\./g, "$1");
const num = (s: string) => Number(s) || 0;

/** 2500000 becomes "25 lakh". */
const words = (n: number) => {
  const say = (v: number, unit: string) => `${v.toLocaleString("en-IN", { maximumFractionDigits: 2 })} ${unit}`;
  return n >= 1e7 ? say(n / 1e7, "crore") : n >= 1e5 ? say(n / 1e5, "lakh") : n >= 1000 ? say(n / 1000, "hazaar") : "";
};

function Field(p: { label: string; value: string; onChange: (v: string) => void; money?: boolean; max: number; problem?: string }) {
  const over = num(p.value) > p.max;
  return (
    <label>{p.label}
      <input inputMode="decimal" value={p.value} maxLength={13} aria-invalid={over} onChange={(e) => p.onChange(digits(e.target.value))} />
      <span className="hint">{over ? `${p.max.toLocaleString("en-IN")} se kam likhiye` : p.money ? words(num(p.value)) || " " : " "}</span>
    </label>
  );
}

export function CalculatorTool() {
  const [q, setKind] = useParam("q", "emi");
  const kind: Kind = q === "sip" || q === "gst" ? q : "emi";
  return (
    <>
      <Choices<Kind> label="Kya nikaalna hai" value={kind} onChange={setKind} options={[["emi", "Loan EMI"], ["sip", "SIP"], ["gst", "GST"]]} />
      {kind === "emi" ? <Emi /> : kind === "sip" ? <Sip /> : <Gst />}
    </>
  );
}

function Split({ a, b, names }: { a: number; b: number; names: [string, string] }) {
  const share = Math.round((a / (a + b || 1)) * 100);
  return (
    <div className="split">
      <div aria-hidden="true"><i style={{ width: `${share}%` }} /></div>
      <p><span>{names[0]} {share}%</span><span>{names[1]} {100 - share}%</span></p>
    </div>
  );
}

function Emi() {
  const [amount, setAmount] = useState("1000000");
  const [rate, setRate] = useState("9");
  const [years, setYears] = useState("15");
  const P = num(amount), i = num(rate) / 1200, n = Math.round(num(years) * 12);
  const ok = P > 0 && n > 0 && P <= 1e10 && num(rate) <= 60 && num(years) <= 40;
  const emi = !ok ? 0 : i ? (P * i) / (1 - (1 + i) ** -n) : P / n;
  const total = emi * n;
  const left = (month: number) => (i ? P * (1 + i) ** month - (emi * ((1 + i) ** month - 1)) / i : P - emi * month);
  const rows = ok ? Array.from({ length: Math.ceil(n / 12) }, (_, y) => {
    const from = y * 12, to = Math.min(n, from + 12);
    const paid = left(from) - left(to);
    return { year: y + 1, paid, interest: emi * (to - from) - paid, left: Math.max(0, left(to)) };
  }) : [];
  return (
    <>
      <div className="fields">
        <Field label="Loan ki rakam (₹)" value={amount} onChange={setAmount} money max={1e10} />
        <Field label="Byaj dar (% saalana)" value={rate} onChange={setRate} max={60} />
        <Field label="Kitne saal" value={years} onChange={setYears} max={40} />
      </div>
      {ok && (
        <section className="result">
          <p className="big" aria-live="polite">{rupees(emi, 0)} <small>har mahine</small></p>
          <Split a={P} b={total - P} names={["Asli rakam", "Byaj"]} />
          <Facts rows={[["Kul byaj", rupees(total - P, 0)], ["Kul bhugtaan", rupees(total, 0)], ["Kishtein", `${n}`]]} />
          <h2>Saal dar saal</h2>
          <div className="scroll"><table>
            <thead><tr><th>Saal</th><th className="num">Asli chuka</th><th className="num">Byaj</th><th className="num">Baaki loan</th></tr></thead>
            <tbody>{rows.map((r) => <tr key={r.year}><th scope="row">{r.year}</th><td className="num">{rupees(r.paid, 0)}</td><td className="num">{rupees(r.interest, 0)}</td><td className="num">{rupees(r.left, 0)}</td></tr>)}</tbody>
          </table></div>
          <p className="hint">Bank ki processing fee, insurance aur badalti byaj dar isme nahi hai, isliye bank ki EMI thodi alag ho sakti hai.</p>
        </section>
      )}
    </>
  );
}

function Sip() {
  const [amount, setAmount] = useState("5000");
  const [rate, setRate] = useState("12");
  const [years, setYears] = useState("10");
  const P = num(amount), i = num(rate) / 1200, n = Math.round(num(years) * 12);
  const ok = P > 0 && n > 0 && P <= 1e8 && num(rate) <= 40 && num(years) <= 50;
  // Paid at the start of each month, as fund calculators do.
  const worth = (m: number) => (i ? (P * ((1 + i) ** m - 1) * (1 + i)) / i : P * m);
  const marks = [...new Set([1, 3, 5, 10, 15, 20, 25, 30, 40, 50].map((y) => y * 12).filter((m) => m < n).concat(n))];
  return (
    <>
      <div className="fields">
        <Field label="Har mahine (₹)" value={amount} onChange={setAmount} money max={1e8} />
        <Field label="Andaazan return (% saalana)" value={rate} onChange={setRate} max={40} />
        <Field label="Kitne saal" value={years} onChange={setYears} max={50} />
      </div>
      {ok && (
        <section className="result">
          <p className="big" aria-live="polite">{rupees(worth(n), 0)} <small>{words(worth(n)) && `yaani ${words(worth(n))}`}</small></p>
          <Split a={P * n} b={worth(n) - P * n} names={["Aapka paisa", "Andaazan munaafa"]} />
          <Facts rows={[["Aapne lagaya", rupees(P * n, 0)], ["Andaazan munaafa", rupees(worth(n) - P * n, 0)]]} />
          <h2>Kab kitna</h2>
          <table>
            <thead><tr><th>Samay</th><th className="num">Lagaya</th><th className="num">Kul rakam</th></tr></thead>
            <tbody>{marks.map((m) => <tr key={m}><th scope="row">{+(m / 12).toFixed(1)} saal</th><td className="num">{rupees(P * m, 0)}</td><td className="num">{rupees(worth(m), 0)}</td></tr>)}</tbody>
          </table>
          <p className="hint">Ye sirf hisaab hai, salah nahi. Mutual fund ka return pakka nahi hota, kam ya zyada ho sakta hai aur nuksaan bhi ho sakta hai.</p>
        </section>
      )}
    </>
  );
}

function Gst() {
  const [amount, setAmount] = useState("1000");
  const [rate, setRate] = useState("18");
  const [own, setOwn] = useState("");
  const [way, setWay] = useState<"add" | "in">("add");
  const pct = rate === "own" ? num(own) : num(rate);
  const A = num(amount);
  const base = way === "add" ? A : A / (1 + pct / 100);
  const tax = (base * pct) / 100;
  return (
    <>
      <Choices label="Aapka daam" value={way} onChange={setWay} options={[["add", "Bina GST ka hai"], ["in", "GST juda hua hai"]]} />
      <Choices label="GST dar" value={rate} onChange={setRate} options={[["5", "5%"], ["18", "18%"], ["40", "40%"], ["3", "3% (sona, chandi)"], ["own", "Doosri dar"]]} />
      <div className="fields">
        <Field label="Daam (₹)" value={amount} onChange={setAmount} money max={1e11} />
        {rate === "own" && <Field label="GST dar (%)" value={own} onChange={setOwn} max={100} />}
      </div>
      {A > 0 && A <= 1e11 && pct <= 100 && (
        <section className="result">
          <p className="big" aria-live="polite">{rupees(way === "add" ? base + tax : base)} <small>{way === "add" ? "GST ke saath" : "GST ke bina"}</small></p>
          <Facts rows={[["Bina GST", rupees(base)], [`GST ${pct}%`, rupees(tax)], ["GST ke saath", rupees(base + tax)], ["Ek hi rajya mein", `CGST ${rupees(tax / 2)} + SGST ${rupees(tax / 2)}`], ["Doosre rajya mein", `IGST ${rupees(tax)}`]]} />
          <p className="hint">Kis cheez par kaunsi dar lagti hai, ye <a href="https://cbic-gst.gov.in/" target="_blank" rel="noopener">CBIC ki website</a> par dekhiye.</p>
        </section>
      )}
    </>
  );
}
