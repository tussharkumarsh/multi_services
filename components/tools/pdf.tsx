"use client";
import { useEffect, useRef, useState } from "react";
import { UserError } from "@/lib/api";
import { draw, jpeg, openPhoto, pageList, sizeText } from "@/lib/files";
import { Choices } from "../ui";

type Mode = "join" | "split";
type Item = { id: number; file: File };
type Out = { name: string; url: string; size: number };

const lib = () => import("@cantoo/pdf-lib");
async function openPdf(file: File) {
  const { PDFDocument } = await lib();
  try {
    return await PDFDocument.load(await file.arrayBuffer());
  } catch (e) {
    throw new UserError(/encrypt|password/i.test(String(e)) ? `${file.name} par password laga hai. Pehle password hata kar save kijiye.` : `${file.name} nahi khuli. Shayad file kharab hai ya PDF nahi hai.`);
  }
}
const made = (name: string, bytes: Uint8Array): Out => {
  const blob = new Blob([bytes as Uint8Array<ArrayBuffer>], { type: "application/pdf" });
  return { name, url: URL.createObjectURL(blob), size: blob.size };
};

async function join(items: Item[]) {
  const { PDFDocument } = await lib();
  const doc = await PDFDocument.create();
  for (const { file } of items) {
    if (file.type.startsWith("image/")) {
      const img = await openPhoto(file);
      const s = Math.min(1, 2000 / Math.max(img.width, img.height));
      const pic = await doc.embedJpg(await (await jpeg(draw(img, Math.round(img.width * s), Math.round(img.height * s)), 0.85)).arrayBuffer());
      img.close();
      // One A4 page for each photo, turned to suit it.
      const [w, h] = pic.width > pic.height ? [841.89, 595.28] : [595.28, 841.89];
      const fit = Math.min((w - 40) / pic.width, (h - 40) / pic.height);
      const page = doc.addPage([w, h]);
      page.drawImage(pic, { x: (w - pic.width * fit) / 2, y: (h - pic.height * fit) / 2, width: pic.width * fit, height: pic.height * fit });
    } else {
      const src = await openPdf(file);
      (await doc.copyPages(src, src.getPageIndices())).forEach((p) => doc.addPage(p));
    }
  }
  return [made("judi-hui.pdf", await doc.save())];
}

async function take(file: File, text: string, each: boolean) {
  const { PDFDocument } = await lib();
  const src = await openPdf(file);
  const pages = pageList(text, src.getPageCount());
  if (each && pages.length > 60) throw new UserError("Ek baar mein 60 pages tak alag kijiye.");
  const base = file.name.replace(/\.pdf$/i, "");
  const build = async (list: number[], name: string) => {
    const doc = await PDFDocument.create();
    (await doc.copyPages(src, list)).forEach((p) => doc.addPage(p));
    return made(name, await doc.save());
  };
  if (!each) return [await build(pages, `${base}-pages.pdf`)];
  const out: Out[] = [];
  for (const p of pages) out.push(await build([p], `${base}-page-${p + 1}.pdf`));
  return out;
}

export function PdfTool() {
  const [mode, setMode] = useState<Mode>("join");
  const [items, setItems] = useState<Item[]>([]);
  const [one, setOne] = useState<{ file: File; count: number } | null>(null);
  const [pages, setPages] = useState("");
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");
  const [out, setOut] = useState<Out[]>([]);
  const nextId = useRef(0);
  useEffect(() => () => out.forEach((o) => URL.revokeObjectURL(o.url)), [out]);

  const run = async (work: () => Promise<Out[] | void>) => {
    setBusy(true);
    setProblem("");
    setOut([]);
    try {
      setOut((await work()) ?? []);
    } catch (e) {
      setProblem(e instanceof UserError ? e.message : "PDF nahi ban payi. File bahut badi ho sakti hai, kam pages ke saath koshish kijiye.");
    }
    setBusy(false);
  };
  const change = (next: Item[]) => { setItems(next); setOut([]); setProblem(""); };
  const move = (i: number, by: number) => {
    const next = [...items];
    [next[i], next[i + by]] = [next[i + by], next[i]];
    change(next);
  };
  return (
    <>
      <Choices<Mode> label="Kya karna hai" value={mode} onChange={(m) => { setMode(m); setOut([]); setProblem(""); }} options={[["join", "PDF jodna"], ["split", "Pages alag karna"]]} />
      {mode === "join" ? (
        <>
          <label className="drop">
            <input type="file" multiple accept="application/pdf,image/*" disabled={busy}
              onChange={(e) => { change([...items, ...[...(e.target.files ?? [])].map((file) => ({ id: nextId.current++, file }))]); e.target.value = ""; }} />
            <b>{items.length ? "Aur file jodiye" : "PDF ya photo chuniye"}</b>
            <span>Ek saath kai file chun sakte hain. File aapke phone ya computer mein hi rehti hai.</span>
          </label>
          {items.length > 0 && (
            <ol className="files">
              {items.map(({ id, file }, i) => (
                <li key={id}>
                  <span>{i + 1}. {file.name} <small>{sizeText(file.size)}</small></span>
                  <button type="button" disabled={busy || i === 0} onClick={() => move(i, -1)} aria-label={`${file.name} upar`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 15l7-7 7 7" /></svg></button>
                  <button type="button" disabled={busy || i === items.length - 1} onClick={() => move(i, 1)} aria-label={`${file.name} neeche`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7" /></svg></button>
                  <button type="button" disabled={busy} onClick={() => change(items.filter((x) => x.id !== id))} aria-label={`${file.name} hataiye`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
                </li>
              ))}
            </ol>
          )}
          {items.length > 0 && <button className="btn" type="button" disabled={busy} onClick={() => run(() => join(items))}>{items.length > 1 ? "Jod kar ek PDF banaiye" : "PDF banaiye"}</button>}
        </>
      ) : (
        <>
          <label className="drop">
            <input type="file" accept="application/pdf" disabled={busy} onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file) run(async () => {
                setOne(null);
                const count = (await openPdf(file)).getPageCount();
                setOne({ file, count });
                setPages(count > 1 ? `1-${count}` : "1");
              });
            }} />
            <b>{one ? "Doosri PDF chuniye" : "PDF chuniye"}</b>
            <span>{one ? `${one.file.name}, ${one.count} pages` : "File aapke phone ya computer mein hi rehti hai."}</span>
          </label>
          {one && (
            <>
              <div className="fields filter"><label>Kaunse pages<input value={pages} maxLength={200} onChange={(e) => setPages(e.target.value)} placeholder="1-3, 5" /></label></div>
              <p className="row">
                <button className="btn" type="button" disabled={busy} onClick={() => run(() => take(one.file, pages, false))}>Ye pages ek PDF mein</button>
                <button className="btn quiet" type="button" disabled={busy} onClick={() => run(() => take(one.file, pages, true))}>Har page ki alag PDF</button>
              </p>
            </>
          )}
        </>
      )}
      <div aria-live="polite">
        {busy && <p className="loading">Kaam chal raha hai</p>}
        {problem && <p className="problem">{problem}</p>}
      </div>
      {out.length > 0 && (
        <section className="result">
          <p className="headline">{out.length > 1 ? `${out.length} PDF taiyaar hain` : "PDF taiyaar hai"}</p>
          {out.length === 1
            ? <a className="btn" href={out[0].url} download={out[0].name}>Download kijiye ({sizeText(out[0].size)})</a>
            : <ul className="links">{out.map((o) => <li key={o.url}><a href={o.url} download={o.name}>{o.name}</a> <span className="hint">{sizeText(o.size)}</span></li>)}</ul>}
        </section>
      )}
    </>
  );
}
