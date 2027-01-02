"use client";
import Link from "next/link";
import { getJson, UserError } from "@/lib/api";
import { common, everyday, retired, type Common } from "@/lib/hsn";
import { useLookup, useParam } from "@/lib/use-lookup";
import { SearchForm, Status } from "../ui";

type Item = { code: string; description: string };
const api = "https://gst-hsn-sac-api.vercel.app/v1";
const isCode = (q: string) => /^\d{4,8}$/.test(q);

const ask = (kind: "hsn" | "sac", q: string, signal: AbortSignal) =>
  getJson<{ data: Item[] }>(`${api}/${kind}/search?q=${encodeURIComponent(q)}&limit=200`, signal)
    .then((r) => r.data.filter((x) => !retired.some((old) => x.code.startsWith(old))));

/** The source matches any run of letters, so "tea" also finds "steam". Only whole-word starts are kept. */
function whole(items: Item[], term: string) {
  const re = new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "i");
  return items.filter((x) => re.test(x.description));
}

async function load(q: string, signal: AbortSignal) {
  if (isCode(q)) {
    const all = await ask(q.startsWith("99") ? "sac" : "hsn", q, signal);
    const list = all.filter((x) => x.code.startsWith(q));
    if (!list.length && !common.some((c) => c.code.startsWith(q))) throw new UserError(`${q} is list mein nahi mila. Number check kijiye. Kuchh naye code isme nahi hain, unhe CBIC ki website par dekhiye.`);
    return { usual: common.filter((c) => c.code.startsWith(q)), list };
  }
  const usual = everyday(q);
  const term = usual[0]?.find ?? q;
  const [goods, services] = await Promise.all([ask("hsn", term, signal), ask("sac", term, signal)]).catch((e) => {
    // The everyday codes are still a good answer when the full list cannot be reached.
    if (usual.length) return [[], []];
    throw e;
  });
  const list = [...whole(goods, term), ...whole(services, term)];
  if (!usual.length && !list.length) throw new UserError(`"${q}" nahi mila. Ek hi shabd likhiye, jaise sabun, biscuit ya cement. English naam se bhi khoj kar dekhiye.`);
  return { usual, list };
}

const Codes = ({ rows }: { rows: { code: string; text: string }[] }) => (
  <table>
    <thead><tr><th>Code</th><th>Kya hai</th></tr></thead>
    <tbody>{rows.map((r) => <tr key={r.code + r.text}><th scope="row">{r.code}{r.code.startsWith("99") && <small> SAC</small>}</th><td>{r.text}</td></tr>)}</tbody>
  </table>
);
const plain = (c: Common) => ({ code: c.code, text: c.name });

export function HsnTool() {
  const [q, setQ] = useParam("q");
  const { data, error, loading, retry } = useLookup(load, q);
  const list = data?.list.slice(0, 60) ?? [];
  return (
    <>
      <SearchForm label="Cheez ya service ka naam, ya code" placeholder="sabun ya 3401" value={q} button="Code dekhiye" onSearch={setQ}
        clean={(s) => (/^[\d\s.]+$/.test(s) ? s.replace(/[\s.]/g, "") : s)} />
      <Status loading={loading} error={error} retry={retry} what="Code dhoondh rahe hain" />
      {data && (
        <section className="result">
          {data.usual.length > 0 && <><p className="headline">Aam taur par ye code</p><Codes rows={data.usual.map(plain)} /></>}
          {list.length > 0 && (
            <>
              <h2>Poori list mein {data.list.length} code</h2>
              <Codes rows={list.map((x) => ({ code: x.code, text: x.description }))} />
              {data.list.length > list.length && <p className="hint">Pehle {list.length} dikhaye hain. Naam thoda aur saaf likhiye.</p>}
              <p className="hint">Is list mein kuchh vivran adhoore hain, aur 2022 ke baad ke kuchh naye code nahi hain.</p>
            </>
          )}
        </section>
      )}
      {!q && <section className="result"><p className="headline">Aam cheezon aur services ke code</p><Codes rows={common.map(plain)} /></section>}
      <p className="hint">Bill ya return mein daalne se pehle code aur GST ki dar <a href="https://cbic-gst.gov.in/" target="_blank" rel="noopener">CBIC ki website</a> ya apne CA se pakka kijiye. Dar pata ho to <Link href="/calculator?q=gst" prefetch={false}>GST calculator</Link> se hisaab lagaiye.</p>
    </>
  );
}
