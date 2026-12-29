import { cacheLife } from "next/cache";
import { getRates, perGram, rupees } from "./api";

/** Figures shown on the home board. Missing ones are simply left off. */
export async function liveFigures(): Promise<Record<string, string>> {
  "use cache";
  try {
    const r = await getRates();
    cacheLife("hours");
    return {
      currency: `$1 = ${rupees(1 / r.inr.usd)}`,
      "gold-silver-rate": `${rupees(perGram(r, "xau") * 10, 0)} ka 10 gram, 24K`,
    };
  } catch {
    cacheLife({ stale: 300, revalidate: 300, expire: 86400 });
    return {};
  }
}
