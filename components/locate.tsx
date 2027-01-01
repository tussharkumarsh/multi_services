"use client";
import { useEffect, useRef, useState } from "react";
import { UserError } from "@/lib/api";
import { chooseTyped, refreshPlace, stopAsking, useAsked, useLocate, usePlace } from "@/lib/place";

/** Makes the device's position the visitor's place, for every page. */
export function LocateButton() {
  const { note, busy, run } = useLocate();
  return <p className="locate"><button className="btn quiet" type="button" disabled={busy} onClick={run}>Mere paas dhoondhiye</button> <span role="status">{note}</span></p>;
}

/** The visitor's place in the header, and the one panel where it is changed. */
export function PlaceButton() {
  const { place } = usePlace();
  const { note, busy, run } = useLocate();
  const [typed, setTyped] = useState("");
  const panel = useRef<HTMLDivElement>(null);
  const close = () => panel.current?.hidePopover();
  useEffect(() => { refreshPlace(); }, []);

  const pick = async (form: HTMLFormElement) => {
    const q = String(new FormData(form).get("place") ?? "").trim();
    if (!q) return;
    setTyped("Dhoondh rahe hain");
    try {
      await chooseTyped(q);
      setTyped("");
      form.reset();
      close();
    } catch (e) {
      setTyped(e instanceof UserError ? e.message : "Dobara koshish kijiye");
    }
  };
  return (
    <>
      <button type="button" className="here" popoverTarget="place" aria-label={place ? `Aapki jagah: ${place.name}. Badliye` : "Apni jagah chuniye"}>
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1a6.5 6.5 0 0 0-6.5 6.5C3.5 12.5 10 19 10 19s6.5-6.5 6.5-11.5A6.5 6.5 0 0 0 10 1zm0 9a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" /></svg>
        <span>{place?.name ?? "Location"}</span>
      </button>
      <div id="place" className="place" popover="auto" ref={panel} role="dialog" aria-labelledby="place-title">
        <h2 id="place-title">Aapki jagah</h2>
        {place && <p><b>{place.name}</b>{place.stateName && place.stateName !== place.name && `, ${place.stateName}`}</p>}
        <p className="locate">
          <button className="btn" type="button" disabled={busy} onClick={async () => { if (await run()) close(); }}>Meri location lijiye</button>
          <span role="status">{note}</span>
        </p>
        <form onSubmit={(e) => { e.preventDefault(); pick(e.currentTarget); }}>
          <label htmlFor="place-q">Ya sheher, gaon ya PIN code likhiye</label>
          <span><input id="place-q" name="place" required maxLength={60} autoComplete="off" placeholder="Jaipur" /><button className="btn quiet">Rakhiye</button></span>
          <p className="hint" role="status">{typed}</p>
        </form>
      </div>
    </>
  );
}

/** Explains why the place is useful before the browser asks, because a refusal there is hard to undo. */
export function AskPlace() {
  const { place, ready } = usePlace();
  const asked = useAsked();
  const { note, busy, run } = useLocate();
  // After a refusal the card stays long enough to say what to do instead.
  if (!ready || place || (asked && !note)) return null;
  return (
    <section className="ask-place" aria-labelledby="ask-place">
      <div>
        <h2 id="ask-place">Apne sheher ka data dekhiye</h2>
        <p role="status">{note || "Mausam, mandi bhav aur paas ki jagah aapke ilaake ki dikhegi. Location hamare server par save nahi hoti."}</p>
      </div>
      <p className="acts">
        {!asked && <button className="btn" type="button" disabled={busy} onClick={run}>Location allow kijiye</button>}
        <button className="btn quiet" type="button" popoverTarget="place">Sheher khud likhiye</button>
        {!asked && <button className="later" type="button" onClick={stopAsking}>Abhi nahi</button>}
      </p>
    </section>
  );
}
