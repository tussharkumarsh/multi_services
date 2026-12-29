"use client";
import { useEffect, useState } from "react";
import { useParam } from "@/lib/use-lookup";
import { Choices } from "../ui";

const esc = (s: string) => s.replace(/([\\;,:"])/g, "\\$1");

export function QrTool() {
  const [q] = useParam("q");
  const [kind, setKind] = useState<"text" | "wifi">("text");
  const [text, setText] = useState(q);
  const [ssid, setSsid] = useState("");
  const [pass, setPass] = useState("");
  const [img, setImg] = useState({ for: "", src: "" });
  const value = kind === "text" ? text.trim() : ssid ? `WIFI:T:${pass ? "WPA" : "nopass"};S:${esc(ssid)};P:${esc(pass)};;` : "";
  useEffect(() => {
    if (!value) return;
    let live = true;
    import("qrcode").then((m) => m.toDataURL(value, { width: 720, margin: 3 })).then(
      (src) => live && setImg({ for: value, src }),
      () => live && setImg({ for: value, src: "" }),
    );
    return () => { live = false; };
  }, [value]);
  const ready = value && img.for === value;
  return (
    <>
      <Choices label="Kiska QR code" value={kind} onChange={setKind} options={[["text", "Link ya text"], ["wifi", "WiFi"]]} />
      <div className="fields">
        {kind === "text"
          ? <label className="wide">Link ya text<input value={text} maxLength={1000} onChange={(e) => setText(e.target.value)} placeholder="https://" /></label>
          : <>
              <label>WiFi ka naam<input value={ssid} maxLength={32} onChange={(e) => setSsid(e.target.value)} autoComplete="off" /></label>
              <label>Password<input value={pass} maxLength={63} onChange={(e) => setPass(e.target.value)} autoComplete="off" /></label>
            </>}
      </div>
      <p className="hint">QR code aapke hi phone ya computer par banta hai. Text kahin bheja nahi jaata.</p>
      {ready && img.src && (
        <section className="result qr">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img.src} width={260} height={260} alt="Aapka QR code" />
          <a className="btn" href={img.src} download="qr-code.png">PNG download kijiye</a>
        </section>
      )}
      {ready && !img.src && <p className="problem">Text bahut lamba hai. Thoda chhota kijiye.</p>}
    </>
  );
}
