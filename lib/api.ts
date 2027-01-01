/** An error whose message is safe to show to the visitor. */
export class UserError extends Error {}

export async function getJson<T>(url: string, signal?: AbortSignal, ms = 15000): Promise<T> {
  const timeout = AbortSignal.timeout(ms);
  let res: Response;
  try {
    res = await fetch(url, { signal: signal ? AbortSignal.any([signal, timeout]) : timeout });
  } catch {
    throw new UserError("Jaankari dene wali service se jawab nahi mila. Internet check karke dobara koshish kijiye.");
  }
  if (res.status === 404) throw new UserError("Is naam ya number ka koi record nahi mila. Spelling check kijiye.");
  if (res.status === 429) throw new UserError("Abhi bahut zyada requests aa gayi hain. Ek minute baad koshish kijiye.");
  if (!res.ok) throw new UserError("Jaankari dene wali service abhi band hai. Thodi der baad koshish kijiye.");
  return res.json() as Promise<T>;
}

const FX = [
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/inr.min.json",
  "https://latest.currency-api.pages.dev/v1/currencies/inr.min.json",
];
export type Rates = { date: string; inr: Record<string, number> };

/** Units of each currency (and gold/silver ounces) that one rupee buys. */
export async function getRates(signal?: AbortSignal): Promise<Rates> {
  try {
    return await getJson<Rates>(FX[0], signal, 8000);
  } catch {
    return getJson<Rates>(FX[1], signal, 8000);
  }
}

export const GRAMS_PER_OUNCE = 31.1034768;
export const perGram = (r: Rates, metal: "xau" | "xag") => 1 / r.inr[metal] / GRAMS_PER_OUNCE;

export const rupees = (n: number, digits = 2) =>
  "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: digits, maximumFractionDigits: digits });

export const dateText = (iso: string, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "long", year: "numeric" }) =>
  new Date(iso.length === 10 ? iso + "T00:00:00+05:30" : iso).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", ...opts });

export const timeText = (iso: string) =>
  new Date(iso).toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit" });

/** Finds a place in India. "@lat,lon" is the visitor's own position and "~lat,lon" the town they chose; both are used as they are. */
export async function findPlace(where: string, signal: AbortSignal) {
  const own = where.match(/^[@~](-?[\d.]+),(-?[\d.]+)$/);
  if (own) return { lat: +own[1], lon: +own[2] };
  const [p] = await getJson<{ lat: string; lon: string }[]>(
    `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(where)}&format=jsonv2&countrycodes=in&limit=1`, signal);
  if (!p) throw new UserError(`"${where}" naam ki jagah Bharat mein nahi mili. Spelling check kijiye ya paas ka sheher likhiye.`);
  return { lat: +p.lat, lon: +p.lon };
}
