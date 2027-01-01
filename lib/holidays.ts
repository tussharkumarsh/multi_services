import { getJson, UserError } from "./api";

export type Day = { name: string; date: string; type: string; source?: string };
export const states: Record<string, string> = {
  AN: "Andaman and Nicobar", AP: "Andhra Pradesh", AR: "Arunachal Pradesh", AS: "Assam", BR: "Bihar", CH: "Chandigarh", CG: "Chhattisgarh",
  DL: "Delhi", GA: "Goa", GJ: "Gujarat", HR: "Haryana", HP: "Himachal Pradesh", JK: "Jammu and Kashmir", JH: "Jharkhand", KA: "Karnataka",
  KL: "Kerala", LA: "Ladakh", LD: "Lakshadweep", MP: "Madhya Pradesh", MH: "Maharashtra", MN: "Manipur", ML: "Meghalaya", MZ: "Mizoram",
  NL: "Nagaland", OD: "Odisha", PY: "Puducherry", PB: "Punjab", RJ: "Rajasthan", SK: "Sikkim", TN: "Tamil Nadu", TS: "Telangana",
  TR: "Tripura", UP: "Uttar Pradesh", UK: "Uttarakhand", WB: "West Bengal",
};

/** One year's holidays, earliest first. */
export async function holidays(region: string, year: string | number, signal: AbortSignal) {
  const r = await getJson<{ data: Day[] }>(`/api/holidays?region=${region}&year=${year}`, signal, 85000);
  if (!r.data?.length) throw new UserError("Is saal ki list abhi uplabdh nahi hai. Doosra saal ya Kendra sarkar chuniye.");
  return r.data.toSorted((a, b) => a.date.localeCompare(b.date));
}

/** For a state nobody picked by hand: states publish late, so the central list stands in until theirs is out. */
export async function holidaysOrCentral(region: string, year: string | number, signal: AbortSignal) {
  if (region !== "central") {
    try { return { days: await holidays(region, year, signal), region }; } catch { signal.throwIfAborted(); }
  }
  return { days: await holidays("central", year, signal), region: "central" };
}
