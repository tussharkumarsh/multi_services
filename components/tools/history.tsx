"use client";
import { useState } from "react";
import { dateText, getJson } from "@/lib/api";
import type { Past } from "@/lib/past";
import { useLookup, useParam } from "@/lib/use-lookup";
import { DayPicker, useDay } from "../day-picker";
import { Choices, Status } from "../ui";

const load = (day: string, signal: AbortSignal) => getJson<Past[]>(`/api/history/${day}`, signal, 25000);

const tabs: [string, string, (p: Past) => unknown][] = [
  ["bharat", "Bharat", (p) => p.india],
  ["duniya", "Poori duniya", (p) => p.kind === "event"],
  ["janm", "Janm", (p) => p.kind === "birth"],
  ["nidhan", "Nidhan", (p) => p.kind === "death"],
];
const word = { event: "", birth: "Janm", death: "Nidhan" };

function Ago({ year, from }: { year: number; from: number }) {
  const n = from - year;
  return <b>{year > 0 ? year : `${-year} BC`}{year > 0 && n > 0 && <small>{n} saal pehle</small>}</b>;
}

function List({ items, from, label }: { items: Past[]; from: number; label: boolean }) {
  const [count, setCount] = useState(30);
  return (
    <>
      <ul className="past">
        {items.slice(0, count).map((p) => (
          <li key={p.kind + p.year + p.text}>
            <Ago year={p.year} from={from} />
            <div>
              {label && word[p.kind] && <p className="hint">{word[p.kind]}</p>}
              <p lang="en">{p.text}</p>
              <p className="more" lang="en">{p.links.map((l) => <a key={l.url} href={l.url} target="_blank" rel="noopener">{l.title}</a>)}</p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {p.img && <img src={p.img} alt="" loading="lazy" width="72" height="72" />}
          </li>
        ))}
      </ul>
      {items.length > count && <button type="button" className="btn quiet" onClick={() => setCount(count + 30)}>Aur dikhaiye ({items.length - count} baaki)</button>}
    </>
  );
}

export function HistoryTool() {
  const [day, setDay] = useDay();
  const [tab, setTab] = useParam("kya", "bharat");
  const { data, error, loading, retry } = useLookup(load, day.slice(5));
  const [key, name, keep] = tabs.find(([k]) => k === tab) ?? tabs[0];
  const items = data?.filter(keep) ?? [];
  return (
    <>
      <DayPicker day={day} onChange={setDay} />
      <Choices label="Kya dekhna hai" value={key} options={tabs.map(([k, text]): [string, string] => [k, text])} onChange={setTab} />
      <Status loading={loading} error={error} retry={retry} what="Itihaas ke panne palat rahe hain" />
      {data && (
        <section className="result" aria-live="polite">
          <p className="headline">{dateText(day, { day: "numeric", month: "long" })} ko kya hua tha: {name}</p>
          {items.length > 0
            ? <List key={day + key} items={items} from={+day.slice(0, 4)} label={key === "bharat"} />
            : <p>Is din Bharat se judi koi baat Wikipedia ki is list mein nahi hai. Poori duniya chun kar dekhiye.</p>}
          <p className="hint">Jaankari English mein hai, kyunki Hindi Wikipedia par ye list nahi milti. Text <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a> ke tahat Wikipedia ke lekhakon ka hai. Padhai ya project mein likhne se pehle poora page zaroor dekhiye.</p>
        </section>
      )}
    </>
  );
}
