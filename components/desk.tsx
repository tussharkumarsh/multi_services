"use client";
import Form from "next/form";
import { useState } from "react";
import { crops } from "@/lib/crops";
import { getService } from "@/lib/services";
import { Art } from "./art";
import { Rangoli } from "./rangoli";

type Job = { slug: string; tab: string; label: string; button: string; example?: string; tries?: string[]; pattern?: string; title?: string; numeric?: boolean; max?: number };

const jobs: Job[] = [
  { slug: "weather", tab: "Mausam", label: "Sheher ya gaon ka naam likhiye", button: "Mausam dekhiye", example: "Jaipur", tries: ["Delhi", "Mumbai", "Indore"] },
  { slug: "train-status", tab: "Train", label: "Train number likhiye", button: "Train dekhiye", example: "12919", tries: ["12919", "12951", "12301"], pattern: "\\d{5}", title: "5 ank ka train number", numeric: true, max: 5 },
  { slug: "pin-code", tab: "PIN code", label: "PIN code ya jagah ka naam likhiye", button: "PIN dekhiye", example: "110001", tries: ["110001", "Rohini"] },
  { slug: "ifsc-code", tab: "Bank IFSC", label: "Passbook par likha IFSC code", button: "Branch dekhiye", example: "HDFC0000001", tries: ["HDFC0000001", "SBIN0000691"], pattern: "[A-Za-z]{4}0[A-Za-z0-9]{6}", title: "11 akshar: 4 letters, phir 0, phir 6 letters ya numbers", max: 11 },
  { slug: "mandi-bhav", tab: "Mandi bhav", label: "Fasal, sabzi ya phal chuniye", button: "Bhav dekhiye" },
  { slug: "restaurants", tab: "Khana", label: "Kis sheher ya ilaake mein", button: "Restaurant dekhiye", example: "Indore", tries: ["Indore", "Lucknow", "Jaipur"] },
];

/** The most asked-for jobs, each with its own field, so nobody has to guess what to type.
    Choosing one recolours the banner and opens a new rangoli around its picture. */
export function Desk() {
  const [slug, setSlug] = useState(jobs[0].slug);
  const [text, setText] = useState("");
  const job = jobs.find((j) => j.slug === slug)!;
  return (
    <section className={`hero tone-${getService(slug).tone}`}>
      <Rangoli slug={slug} />
      <Form action={`/${slug}`} className="desk">
        <h1>Aaj kya kaam hai?</h1>
        <fieldset className="jobs">
          <legend className="gone">Kaam chuniye</legend>
          {jobs.map((j) => (
            <label key={j.slug} className={`tone-${getService(j.slug).tone}`}>
              <input type="radio" checked={j.slug === slug} onChange={() => { setSlug(j.slug); setText(""); }} />
              <span><Art slug={j.slug} />{j.tab}</span>
            </label>
          ))}
        </fieldset>
        <label className="ask" htmlFor="desk">{job.label}</label>
        <div className="search-row" key={slug}>
          {job.example
            ? <input id="desk" name="q" required value={text} onChange={(e) => setText(e.target.value)} placeholder={job.example} pattern={job.pattern} title={job.title}
                inputMode={job.numeric ? "numeric" : undefined} maxLength={job.max ?? 80} autoComplete="off" />
            : <select id="desk" name="q">{crops.map((c) => <option key={c.name} value={c.name}>{c.label}</option>)}</select>}
          <button className="btn">{job.button}</button>
        </div>
        <p className="tries">{job.tries ? <>Jaise {job.tries.map((t) => <button key={t} type="button" onClick={() => setText(t)}>{t}</button>)}</> : "Punjab, MP, Maharashtra, UP aur Karnataka ki mandiyan"}</p>
      </Form>
    </section>
  );
}
