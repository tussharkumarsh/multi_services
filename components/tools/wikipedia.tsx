"use client";
import { getJson, UserError } from "@/lib/api";
import { useLookup, useParam } from "@/lib/use-lookup";
import { Choices, SearchForm, Status } from "../ui";

type Page = { title: string; extract?: string; thumbnail?: { source: string; width: number; height: number }; fullurl: string; index: number };

async function load(key: string, signal: AbortSignal) {
  const lang = key.slice(0, 2);
  const p = new URLSearchParams({
    action: "query", format: "json", origin: "*", generator: "search", gsrsearch: key.slice(3), gsrlimit: "5",
    prop: "extracts|pageimages|info", inprop: "url", exintro: "1", explaintext: "1", exlimit: "5", exchars: "600", piprop: "thumbnail", pithumbsize: "320",
  });
  const r = await getJson<{ query?: { pages: Record<string, Page> } }>(`https://${lang}.wikipedia.org/w/api.php?${p}`, signal);
  const pages = Object.values(r.query?.pages ?? {}).sort((a, b) => a.index - b.index);
  if (!pages.length) throw new UserError("Is par koi page nahi mila. Doosre shabd ya doosri bhasha mein dhoondhiye.");
  return pages;
}

export function WikipediaTool() {
  const [q, setQ] = useParam("q");
  const [lang, setLang] = useParam("lang", /[\u0900-\u097f]/.test(q) ? "hi" : "en");
  const { data, error, loading, retry } = useLookup(load, q ? `${lang === "hi" ? "hi" : "en"}:${q}` : "");
  const top = data?.[0];
  return (
    <>
      <Choices label="Bhasha" value={lang} onChange={setLang} options={[["en", "English"], ["hi", "Hindi"]]} />
      <SearchForm label="Vishay" placeholder="Taj Mahal ya ताज महल" value={q} button="Dhoondhiye" onSearch={setQ} />
      <Status loading={loading} error={error} retry={retry} />
      {top && (
        <section className="result" lang={lang}>
          <div className="wiki">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {top.thumbnail && <img src={top.thumbnail.source} width={top.thumbnail.width} height={top.thumbnail.height} alt="" />}
            <div>
              <p className="headline">{top.title}</p>
              <p>{top.extract}</p>
              <p><a href={top.fullurl} target="_blank" rel="noopener">Poora page Wikipedia par padhiye</a></p>
            </div>
          </div>
          {data.length > 1 && (
            <><h2>Isse jude pages</h2>
              <ul className="links">{data.slice(1).map((p) => <li key={p.title}><a href={p.fullurl} target="_blank" rel="noopener">{p.title}</a></li>)}</ul></>
          )}
        </section>
      )}
    </>
  );
}
