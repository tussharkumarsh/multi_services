"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { detect, matchHref } from "@/lib/detect";

const examples = ["cricket score", "pyaaz ka bhav", "Jaipur mausam", "110001"];

const hints = ["12919 train kahan hai", "Jaipur mausam", "110001 pin code", "live cricket score", "5 bigha", "aloo ka bhav", "indore restaurant", "100 dollar", "sone ka bhaav"];
const still = "PIN, train number, IFSC, sheher ya sawaal";

/** Types sample searches into the empty box, one letter at a time. */
function useTypedHint() {
  const [hint, setHint] = useState(still);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0, n = 0;
    const t = setInterval(() => {
      if (document.hidden) return;
      if (document.documentElement.dataset.motion === "off") return setHint(still);
      n++;
      const word = hints[i];
      // Letters appear, the word rests, then the next one starts.
      if (n > word.length + 18) { n = 0; i = (i + 1) % hints.length; }
      else if (n <= word.length) setHint(word.slice(0, n));
    }, 90);
    return () => clearInterval(t);
  }, []);
  return hint;
}

export function SmartSearch() {
  const [text, setText] = useState("");
  const router = useRouter();
  const hint = useTypedHint();
  const matches = detect(text);
  return (
    <form
      className="smart"
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        if (matches[0]) router.push(matchHref(matches[0]));
      }}
    >
      <label htmlFor="smart">Kya jaanna hai? PIN, train number, IFSC, sheher ya sawaal likhiye</label>
      <div className="search-row">
        <input id="smart" value={text} onChange={(e) => setText(e.target.value)} maxLength={200} autoComplete="off"
          placeholder={hint} />
        <button className="btn">Dekhiye</button>
      </div>
      <div className="smart-out" aria-live="polite">
        {matches.length > 0
          ? matches.map((m) => <Link key={m.slug} href={matchHref(m)} prefetch={false}>{m.label}</Link>)
          : examples.map((x) => <button key={x} type="button" onClick={() => setText(x)}>{x}</button>)}
      </div>
    </form>
  );
}
