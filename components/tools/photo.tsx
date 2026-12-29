"use client";
import { useEffect, useState } from "react";
import { UserError } from "@/lib/api";
import { draw, jpegUnder, openPhoto, sizeText } from "@/lib/files";
import { Choices } from "../ui";

type Fit = "crop" | "whole";
const shapes: Record<string, [string, number, number]> = {
  same: ["Photo jaisi hai waisi", 0, 0],
  passport: ["Passport photo, 3.5 x 4.5 cm", 413, 531],
  exam: ["Exam form photo, 200 x 230", 200, 230],
  sign: ["Signature, 140 x 60", 140, 60],
  own: ["Apna naap", 0, 0],
};
type Out = { key: string; url?: string; size?: number; w?: number; h?: number; error?: string };

export function PhotoTool() {
  const [photo, setPhoto] = useState<{ id: number; name: string; size: number; img: ImageBitmap } | null>(null);
  const [problem, setProblem] = useState("");
  const [shape, setShape] = useState("same");
  const [own, setOwn] = useState({ w: "300", h: "400" });
  const [kb, setKb] = useState("50");
  const [fit, setFit] = useState<Fit>("crop");
  const [at, setAt] = useState(50);
  const [out, setOut] = useState<Out | null>(null);

  const pick = async (file?: File) => {
    if (!file) return;
    setProblem("");
    try {
      const img = await openPhoto(file);
      photo?.img.close();
      setPhoto({ id: Date.now(), name: file.name, size: file.size, img });
    } catch (e) {
      setProblem((e as Error).message);
    }
  };

  const limit = Number(kb) || 0;
  const w = shape === "own" ? Number(own.w) || 0 : shapes[shape][1];
  const h = shape === "own" ? Number(own.h) || 0 : shapes[shape][2];
  const bad = limit < 5 ? "KB 5 ya usse zyada likhiye." : shape === "own" && (w < 10 || h < 10 || w > 5000 || h > 5000) ? "Naap 10 se 5000 pixel ke beech likhiye." : "";
  const key = photo && !bad ? [photo.id, w, h, limit, fit, at].join() : "";

  useEffect(() => {
    if (!photo || !key) return;
    let live = true;
    const t = setTimeout(async () => {
      try {
        const { img } = photo;
        const max = limit * 1024;
        // At its own shape a big photo is first shrunk to what the size limit can hold without turning blocky.
        const s = Math.min(1, Math.sqrt((max * 8) / 0.7 / (img.width * img.height)), 5000 / Math.max(img.width, img.height));
        const canvas = w ? draw(img, w, h, { fill: fit === "crop", at: at / 100 }) : draw(img, Math.max(1, Math.round(img.width * s)), Math.max(1, Math.round(img.height * s)));
        const blob = await jpegUnder(canvas, max);
        if (!live) return;
        setOut({ key, url: URL.createObjectURL(blob), size: blob.size, w: canvas.width, h: canvas.height });
      } catch (e) {
        if (live) setOut({ key, error: e instanceof UserError ? e.message : "Photo nahi ban payi. Doosri photo chuniye." });
      }
    }, 200);
    return () => { live = false; clearTimeout(t); };
  }, [photo, key, w, h, limit, fit, at]);
  useEffect(() => () => { if (out?.url) URL.revokeObjectURL(out.url); }, [out]);

  const ready = out && out.key === key ? out : null;
  return (
    <>
      <label className="drop">
        <input type="file" accept="image/*" onChange={(e) => { pick(e.target.files?.[0]); e.target.value = ""; }} />
        <b>{photo ? "Doosri photo chuniye" : "Photo chuniye"}</b>
        <span>{photo ? `${photo.name}, ${sizeText(photo.size)}, ${photo.img.width} x ${photo.img.height}` : "JPG, PNG ya WebP. Photo aapke phone ya computer mein hi rehti hai, kahin bheji nahi jaati."}</span>
      </label>
      {problem && <p className="problem" role="alert">{problem}</p>}
      {photo && (
        <>
          <div className="fields filter">
            <label>Naap<select value={shape} onChange={(e) => setShape(e.target.value)}>
              {Object.entries(shapes).map(([k, [name]]) => <option key={k} value={k}>{name}</option>)}
            </select></label>
            {shape === "own" && <>
              <label>Chaudai (pixel)<input inputMode="numeric" maxLength={4} value={own.w} onChange={(e) => setOwn({ ...own, w: e.target.value.replace(/\D/g, "") })} /></label>
              <label>Unchai (pixel)<input inputMode="numeric" maxLength={4} value={own.h} onChange={(e) => setOwn({ ...own, h: e.target.value.replace(/\D/g, "") })} /></label>
            </>}
            <label>Zyada se zyada KB<input inputMode="numeric" maxLength={5} value={kb} onChange={(e) => setKb(e.target.value.replace(/\D/g, ""))} /></label>
          </div>
          {shape !== "same" && <Choices<Fit> label="Photo fit kaise ho" value={fit} onChange={setFit} options={[["crop", "Kinaare kaat kar"], ["whole", "Poori photo, safed kinaare"]]} />}
          {shape !== "same" && fit === "crop" && <label className="slide">Photo ko khiskaiye<input type="range" min={0} max={100} value={at} onChange={(e) => setAt(Number(e.target.value))} /></label>}
          {bad && <p className="problem">{bad}</p>}
          <div aria-live="polite">
            {!bad && !ready && <p className="loading">Photo bana rahe hain</p>}
            {ready?.error && <p className="problem">{ready.error}</p>}
          </div>
          {ready?.url && (
            <section className="qr after">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="shot" src={ready.url} alt="Nayi photo" />
              <p className="headline">{sizeText(ready.size!)} <small>{ready.w} x {ready.h} pixel, JPG</small></p>
              {ready.size! > limit * 1024 && <p className="problem">Is naap par {limit} KB mein nahi aa rahi. KB badhaiye ya naap chhota kijiye.</p>}
              <a className="btn" href={ready.url} download={`${photo.name.replace(/\.[^.]*$/, "") || "photo"}-${Math.ceil(ready.size! / 1024)}kb.jpg`}>Photo download kijiye</a>
              <p className="hint">Har form ka naap aur KB alag hota hai. Apne form ke instructions mein likha naap yahan bhariye.</p>
            </section>
          )}
        </>
      )}
    </>
  );
}
