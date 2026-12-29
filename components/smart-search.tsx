"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { detect, matchHref } from "@/lib/detect";

const examples = ["110001", "100 dollar", "Jaipur mausam", "HDFC0000001"];

export function SmartSearch() {
  const [text, setText] = useState("");
  const router = useRouter();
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
      <label htmlFor="smart">Kya jaanna hai?</label>
      <div className="search-row">
        <input id="smart" value={text} onChange={(e) => setText(e.target.value)} maxLength={200} autoComplete="off"
          placeholder="PIN, train number, IFSC, sheher ya sawaal" />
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
