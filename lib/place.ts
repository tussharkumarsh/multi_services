"use client";
import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import { getJson, UserError } from "./api";

/** The visitor's place. It is kept in this browser only. `own` means the device found it, not that it was typed. */
export type Place = { name: string; district: string; state: string; stateName: string; lat: number; lon: number; own: boolean };

const KEY = "place";
const ASKED = "placeAsk";
const watchers = new Set<() => void>();
const tell = () => watchers.forEach((f) => f());
const watch = (f: () => void) => {
  watchers.add(f);
  // Another tab may change it too.
  window.addEventListener("storage", f);
  return () => { watchers.delete(f); window.removeEventListener("storage", f); };
};
const get = (key: string) => { try { return localStorage.getItem(key) ?? ""; } catch { return ""; } };
const put = (key: string, value: string) => { try { localStorage.setItem(key, value); } catch {} };

/** Before places were shared by all pages, the home page kept "name|lat|lon" under "city". */
const readRaw = () => get(KEY) || get("city");
function parse(raw: string): Place | null {
  if (!raw) return null;
  try {
    const p = raw.startsWith("{") ? (JSON.parse(raw) as Place) : null;
    const [name, lat, lon] = raw.split("|");
    const place = p ?? { name, district: "", state: "", stateName: "", lat: +lat, lon: +lon, own: false };
    return place.name && Number.isFinite(place.lat) && Number.isFinite(place.lon) ? place : null;
  } catch { return null; }
}
const save = (p: Place) => { put(KEY, JSON.stringify(p)); tell(); };

/** `ready` is false until the browser's saved place has been read, so pages do not load a default first. */
export function usePlace() {
  const raw = useSyncExternalStore<string | null>(watch, readRaw, () => null);
  const place = useMemo(() => parse(raw ?? ""), [raw]);
  return { place, ready: raw !== null };
}

/** True once the visitor has said no to the question, so it is not asked on every page. */
export const useAsked = () => useSyncExternalStore(watch, () => get(ASKED) === "no", () => true);
export const stopAsking = () => { put(ASKED, "no"); tell(); };

/** Which part of the address holds a place. A newly chosen place replaces it. */
const params: Record<string, string> = { "/weather": "q", "/restaurants": "q", "/ev-charging": "q", "/nearby": "q", "/sunrise": "q", "/mandi-bhav": "state", "/holidays": "state" };
function choose(p: Place) {
  save(p);
  const url = new URL(window.location.href);
  const name = params[url.pathname];
  if (!name || !url.searchParams.has(name)) return;
  url.searchParams.delete(name);
  window.history.replaceState(null, "", url.pathname + url.search);
}

type Address = Partial<Record<"city" | "town" | "village" | "municipality" | "county" | "state_district" | "state" | "postcode" | "country_code" | "ISO3166-2-lvl4", string>>;
type Found = { name?: string; lat: string; lon: string; address?: Address };
const osm = "https://nominatim.openstreetmap.org";
const plain = (s = "") => s.replace(/\s+(Municipal Corporation|Municipal Council|Municipality|Nagar Nigam|Subdistrict|District|Tehsil|Taluka?)$/i, "");
/** Where the map and the holiday list use different codes for a state. */
const renamed: Record<string, string> = { CT: "CG", TG: "TS", UT: "UK", OR: "OD" };
function describe(a: Address) {
  const code = (a["ISO3166-2-lvl4"] ?? "").replace(/^IN-/, "");
  const district = plain(a.state_district);
  return {
    name: plain(a.city ?? a.town ?? a.village ?? a.municipality) || district || plain(a.county) || a.state || "Aapki jagah",
    district, state: renamed[code] ?? code, stateName: a.state ?? "",
  };
}

async function nameOf(lat: number, lon: number) {
  const r = await getJson<Found>(`${osm}/reverse?lat=${lat.toFixed(3)}&lon=${lon.toFixed(3)}&format=jsonv2&zoom=10&accept-language=en`);
  if (r.address?.country_code !== "in") throw new UserError("Ye jagah Bharat ke bahar hai. Apne sheher ka naam likh kar chuniye.");
  return describe(r.address);
}

/** Finds a typed city, village or PIN code and makes it the visitor's place. */
export async function chooseTyped(q: string) {
  const [p] = await getJson<Found[]>(`${osm}/search?q=${encodeURIComponent(q)}&format=jsonv2&countrycodes=in&limit=1&addressdetails=1&accept-language=en`);
  if (!p) throw new UserError("Ye jagah nahi mili. Spelling check kijiye ya paas ka sheher likhiye.");
  const d = describe(p.address ?? {});
  choose({ ...d, name: p.name && !/^\d+$/.test(p.name) ? plain(p.name) : d.name, lat: +p.lat, lon: +p.lon, own: false });
}

const position = () => new Promise<GeolocationPosition>((ok, no) => {
  if (!navigator.geolocation) return no(new UserError("Is browser mein location nahi milti. Sheher ka naam likh kar chuniye."));
  navigator.geolocation.getCurrentPosition(ok, no, { timeout: 15000, maximumAge: 300000 });
});

export function kmBetween(aLat: number, aLon: number, bLat: number, bLon: number) {
  const rad = Math.PI / 180;
  const h = Math.sin(((bLat - aLat) * rad) / 2) ** 2 + Math.cos(aLat * rad) * Math.cos(bLat * rad) * Math.sin(((bLon - aLon) * rad) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

async function locate(): Promise<Place> {
  const { coords } = await position();
  const lat = +coords.latitude.toFixed(4), lon = +coords.longitude.toFixed(4);
  const old = parse(readRaw());
  // Nearby, the name has not changed, so there is no need to ask for it again.
  if (old?.own && old.state && kmBetween(old.lat, old.lon, lat, lon) < 2) return { ...old, lat, lon };
  const names = await nameOf(lat, lon).catch((e) => {
    if (e instanceof UserError && e.message.startsWith("Ye jagah Bharat")) throw e;
    // The position is useful even when its name could not be fetched.
    return describe({});
  });
  return { ...names, lat, lon, own: true };
}

/** For buttons: asks the browser for the position and makes it the visitor's place. */
export function useLocate() {
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const run = useCallback(async () => {
    setBusy(true);
    setNote("Aapki jagah pata kar rahe hain");
    try {
      choose(await locate());
      setNote("");
      return true;
    } catch (e) {
      const denied = (e as GeolocationPositionError).code === 1;
      setNote(e instanceof UserError ? e.message : denied
        ? "Location band hai. Browser ki settings mein allow kijiye, ya sheher ka naam likh kar chuniye."
        : "Location nahi mili. Dobara koshish kijiye, ya sheher ka naam likh kar chuniye.");
      if (denied) stopAsking();
      return false;
    } finally { setBusy(false); }
  }, []);
  return { note, busy, run };
}

/** On each visit: follows the device if the visitor allowed that before. Never opens the browser's question. */
export async function refreshPlace() {
  const before = readRaw();
  const old = parse(before);
  let next: Place;
  try {
    if (old && !old.own) {
      if (old.state) return;
      next = { ...old, ...(await nameOf(old.lat, old.lon)), name: old.name };
    } else {
      if (!old && get(ASKED) === "no") return;
      if ((await navigator.permissions.query({ name: "geolocation" })).state !== "granted") return;
      next = await locate();
      // A device's reading wanders a little even when it is not moving.
      if (old?.state && kmBetween(old.lat, old.lon, next.lat, next.lon) < 0.3) return;
    }
  } catch { return; }
  // The visitor may have picked a place in the meantime.
  if (readRaw() === before) save(next);
}
