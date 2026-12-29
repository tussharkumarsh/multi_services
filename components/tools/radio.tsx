"use client";
import { useRef, useState } from "react";
import { getJson, UserError } from "@/lib/api";
import { useLookup, useParam } from "@/lib/use-lookup";
import { Choices, Status } from "../ui";

type Station = { stationuuid: string; name: string; url_resolved: string; codec: string; bitrate: number; hls: number; state: string };
const langs: [string, string][] = [["hindi", "Hindi"], ["punjabi", "Punjabi"], ["tamil", "Tamil"], ["telugu", "Telugu"], ["malayalam", "Malayalam"],
  ["bengali", "Bengali"], ["marathi", "Marathi"], ["kannada", "Kannada"], ["english", "English"]];

async function load(lang: string, signal: AbortSignal) {
  const path = `/json/stations/search?countrycode=IN&language=${encodeURIComponent(lang)}&limit=60&hidebroken=true&is_https=true&order=clickcount&reverse=true`;
  const all = await getJson<Station[]>(`https://de1.api.radio-browser.info${path}`, signal, 8000)
    .catch(() => getJson<Station[]>(`https://all.api.radio-browser.info${path}`, signal));
  // HLS does not play in every browser without extra code, so those stations are left out.
  const seen = new Set<string>();
  const list = all.filter((s) => !s.hls && s.url_resolved.startsWith("https://") && !seen.has(s.name.trim()) && seen.add(s.name.trim()));
  if (!list.length) throw new UserError("Is bhasha ka koi station abhi nahi chal raha. Doosri bhasha chuniye.");
  return list.slice(0, 40);
}

export function RadioTool() {
  const [lang, setLang] = useParam("lang", "hindi");
  const { data, error, loading, retry } = useLookup(load, lang);
  const audio = useRef<HTMLAudioElement>(null);
  const [now, setNow] = useState<Station | null>(null);
  const [state, setState] = useState<"wait" | "on" | "off" | "bad">("off");
  const play = (s: Station) => {
    const a = audio.current!;
    if (now?.stationuuid === s.stationuuid && state !== "bad" && state !== "off") {
      a.pause();
      a.removeAttribute("src");
      setState("off");
      return;
    }
    setNow(s);
    setState("wait");
    a.src = s.url_resolved;
    a.play().catch((e: Error) => e.name !== "AbortError" && setState("bad"));
  };
  return (
    <>
      <Choices label="Bhasha" value={lang} onChange={setLang} options={langs} />
      <audio ref={audio} onPlaying={() => setState("on")} onError={(e) => e.currentTarget.getAttribute("src") && setState("bad")} />
      <p className="nowplaying" aria-live="polite">
        {!now || state === "off" ? "Station chuniye aur suniye." : state === "wait" ? `${now.name} jud raha hai` : state === "on" ? `Chal raha hai: ${now.name}` : `${now.name} abhi nahi chal raha. Doosra station chuniye.`}
      </p>
      <Status loading={loading} error={error} retry={retry} what="Stations la rahe hain" />
      {data && (
        <ul className="stations">
          {data.map((s) => {
            const mine = now?.stationuuid === s.stationuuid && (state === "on" || state === "wait");
            return (
              <li key={s.stationuuid}>
                <button type="button" aria-pressed={mine} onClick={() => play(s)}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">{mine ? <path d="M6 5h4v14H6zM14 5h4v14h-4z" /> : <path d="M7 4l13 8-13 8z" />}</svg>
                  <span>{s.name.trim()}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
