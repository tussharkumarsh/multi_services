import { cacheLife } from "next/cache";
import { getRates, perGram, rupees } from "./api";

/** Figures for the home page's "Aaj" board. Missing ones are left off. */
export async function liveFigures(): Promise<{ dollar?: string; gold?: string }> {
  "use cache";
  try {
    const r = await getRates();
    cacheLife("hours");
    return {
      dollar: rupees(1 / r.inr.usd),
      gold: rupees(perGram(r, "xau") * 10, 0),
    };
  } catch {
    cacheLife({ stale: 300, revalidate: 300, expire: 86400 });
    return {};
  }
}
