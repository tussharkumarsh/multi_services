import { UserError } from "./api";

export const sizeText = (bytes: number) => (bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`);

/** Decodes a photo the right way up. */
export async function openPhoto(file: Blob) {
  try {
    return await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    throw new UserError("Ye photo is browser mein nahi khuli. JPG ya PNG photo chuniye. iPhone ki HEIC photo ka screenshot le kar bhi chala sakte hain.");
  }
}

export function draw(img: ImageBitmap, w: number, h: number, crop?: { fill: boolean; at: number }) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const c = canvas.getContext("2d")!;
  c.fillStyle = "#fff";
  c.fillRect(0, 0, w, h);
  c.imageSmoothingQuality = "high";
  const scale = (crop?.fill ?? true ? Math.max : Math.min)(w / img.width, h / img.height);
  const dw = img.width * scale, dh = img.height * scale, at = crop?.at ?? 0.5;
  c.drawImage(img, crop?.fill ? (w - dw) * at : (w - dw) / 2, crop?.fill ? (h - dh) * at : (h - dh) / 2, dw, dh);
  return canvas;
}

export const jpeg = (canvas: HTMLCanvasElement, quality: number) =>
  new Promise<Blob>((ok, no) => canvas.toBlob((b) => (b ? ok(b) : no(new UserError("Photo nahi ban payi. Chhota naap chuniye."))), "image/jpeg", quality));

/** The best looking JPEG that is no bigger than `limit` bytes, or the smallest possible one. */
export async function jpegUnder(canvas: HTMLCanvasElement, limit: number) {
  let best = await jpeg(canvas, 0.95);
  if (best.size <= limit) return best;
  let lo = 0.05, hi = 0.95;
  best = await jpeg(canvas, lo);
  if (best.size > limit) return best;
  for (let i = 0; i < 7; i++) {
    const mid = (lo + hi) / 2;
    const b = await jpeg(canvas, mid);
    if (b.size <= limit) { best = b; lo = mid; } else hi = mid;
  }
  return best;
}

/** "1-3, 5" as zero-based page indexes, in the order written. */
export function pageList(text: string, count: number) {
  const out: number[] = [];
  for (const part of text.split(",").map((p) => p.trim()).filter(Boolean)) {
    const m = part.match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if (!m) throw new UserError(`"${part}" samajh nahi aaya. Pages aise likhiye: 1-3, 5`);
    const from = +m[1], to = +(m[2] ?? m[1]);
    if (from < 1 || to > count || from > to) throw new UserError(`"${part}" galat hai. Is PDF mein page 1 se ${count} tak hain.`);
    for (let p = from; p <= to; p++) out.push(p - 1);
  }
  if (!out.length) throw new UserError("Kaunse pages chahiye? Aise likhiye: 1-3, 5");
  return out;
}
