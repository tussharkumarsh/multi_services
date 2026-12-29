"use client";
import { useState } from "react";

/** Asks the browser for the visitor's position and hands it over as "@lat,lon". */
export function LocateButton({ onFound }: { onFound: (at: string) => void }) {
  const [note, setNote] = useState("");
  const locate = () => {
    setNote("Aapki jagah pata kar rahe hain");
    navigator.geolocation.getCurrentPosition(
      (p) => { setNote(""); onFound(`@${p.coords.latitude},${p.coords.longitude}`); },
      () => setNote("Location nahi mili. Browser mein location allow kijiye, ya sheher ka naam likhiye."),
      { timeout: 15000, maximumAge: 300000 },
    );
  };
  return <p className="locate"><button className="btn quiet" type="button" onClick={locate}>Mere paas dhoondhiye</button> <span role="status">{note}</span></p>;
}
