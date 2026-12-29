"use client";
import { getJson, UserError } from "@/lib/api";
import { useLookup, useParam } from "@/lib/use-lookup";
import { SearchForm, Status } from "../ui";

type Entry = {
  partOfSpeech: string;
  pronunciations: { text: string }[];
  senses: { definition: string; examples: string[]; synonyms: string[] }[];
  synonyms?: string[];
};
async function load(q: string, signal: AbortSignal) {
  const r = await getJson<{ entries: Entry[]; source: { url: string } }>(`https://freedictionaryapi.com/api/v1/entries/en/${encodeURIComponent(q)}`, signal);
  if (!r.entries?.length) throw new UserError(`"${q}" dictionary mein nahi mila. Spelling check kijiye.`);
  return r;
}

export function DictionaryTool() {
  const [q, setQ] = useParam("q");
  const { data, error, loading, retry } = useLookup(load, q);
  const say = () => {
    const u = new SpeechSynthesisUtterance(q);
    u.lang = "en-IN";
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  };
  return (
    <>
      <SearchForm label="English word" placeholder="persistent" value={q} button="Matlab dekhiye" onSearch={setQ} clean={(s) => s.toLowerCase()} maxLength={40} />
      <Status loading={loading} error={error} retry={retry} />
      {data && (
        <section className="result">
          <p className="headline">{q} {data.entries[0].pronunciations[0] && <small>{data.entries[0].pronunciations[0].text}</small>}</p>
          <button type="button" className="btn quiet" onClick={say}>Suniye</button>
          {data.entries.slice(0, 4).map((e, i) => {
            const same = [...new Set([...(e.synonyms ?? []), ...e.senses.flatMap((s) => s.synonyms)])].slice(0, 8);
            return (
              <div key={i}>
                <h2>{e.partOfSpeech}</h2>
                <ol className="senses">
                  {e.senses.slice(0, 4).map((s, j) => (
                    <li key={j}>{s.definition}{s.examples[0] && <span className="hint">{s.examples[0]}</span>}</li>
                  ))}
                </ol>
                {same.length > 0 && <p>Milte-julte: {same.join(", ")}</p>}
              </div>
            );
          })}
          <p className="hint"><a href={data.source.url} target="_blank" rel="noopener">Wiktionary</a> se, CC BY-SA 4.0.</p>
        </section>
      )}
    </>
  );
}
