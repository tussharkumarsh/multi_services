import { crops } from "./crops";
import { currencies } from "./currencies";

/** `also` is an extra part of the address, such as the kind of place wanted. */
export type Match = { slug: string; q: string; label: string; also?: string };

const go = (slug: string, q: string, label: string): Match => ({ slug, q, label });

const mspSlug: Record<string, string> = {
  Wheat: "wheat", Maize: "maize", Mustard: "rapeseed-mustard", Soyabean: "soyabean-yellow", Cotton: "cotton-medium-staple",
};

const near: [RegExp, string, string][] = [
  [/\b(hospitals?|aspatal)\b|अस्पताल/, "hospital", "hospital"],
  [/\b(medical( stores?)?|pharmacy|chemist|dawa(i|khana)?)\b|दवा/, "medical", "medical store"],
  [/\batms?\b|एटीएम/, "atm", "ATM"],
  [/\b(petrol( pumps?)?|diesel|cng)\b|पेट्रोल/, "petrol", "petrol pump"],
  [/\b(police( stations?)?|thana)\b|पुलिस|थाना/, "police", "police station"],
];

/** Works out which service the visitor wants from whatever they typed. Best guess first. */
export function detect(input: string): Match[] {
  const text = input.trim().replace(/\s+/g, " ");
  if (!text) return [];
  const compact = text.replace(/\s/g, "").toUpperCase();
  const lower = text.toLowerCase();

  if (/^[1-9]\d{5}$/.test(compact)) return [go("pin-code", compact, `PIN code ${compact} dekhiye`)];
  if (/^\d{5}$/.test(compact)) return [go("train-status", compact, `Train ${compact} ka status dekhiye`)];
  if (/^[A-Z]{4}0[A-Z0-9]{6}$/.test(compact)) return [go("ifsc-code", compact, `${compact} ki bank branch dekhiye`)];
  if (/^https?:\/\/\S+$/i.test(text)) return [go("qr-code", text, "Is link ka QR code banaiye")];

  const money = lower.match(/^(\d+(?:\.\d+)?)\s*([a-z$€£]+)/);
  if (money) {
    const cur = currencies.find((c) => c.code === money[2] || c.words.includes(money[2]));
    if (cur) return [go("currency", `${money[1]} ${cur.code}`, `${money[1]} ${cur.code.toUpperCase()} ko rupaye mein badliye`)];
  }

  const train = lower.match(/^(?:train\s*)?(\d{5})\b/);
  if (train) return [go("train-status", train[1], `Train ${train[1]} ka status dekhiye`)];
  const code = lower.match(/^(?:pin(?: ?code)?\s*)?([1-9]\d{5})\b/);
  if (code) return [go("pin-code", code[1], `PIN code ${code[1]} dekhiye`)];

  const has = (re: RegExp) => re.test(lower);
  const strip = (re: RegExp) => text.replace(re, " ").replace(/\b(ka|ki|ke|in|of|the|aaj|today)\b/gi, " ").replace(/\s+/g, " ").trim();

  if (has(/\b(gold|sona|sone|silver|chandi)\b|सोना|चांदी/)) return [go("gold-silver-rate", "", "Sone aur chandi ka bhaav dekhiye")];
  if (has(/\b(score|cricket|ipl|match)\b|क्रिकेट|स्कोर/)) return [go("live-score", "", "Live cricket score dekhiye")];
  if (has(/\b(football|tennis)\b/)) return [go("live-score", "", "Live score dekhiye")];
  const crop = crops.find((c) => c.words.some((w) => lower.split(" ").includes(w)));
  if (has(/\bmsp\b|samarthan mul|समर्थन/)) return [go("msp", (crop && mspSlug[crop.name]) ?? "", "Faslon ka MSP dekhiye")];
  if (has(/\b(panchang(am)?|tithi|nakshatra|rahu ?ka+l|muhu?rat|choghadiya|ekadashi)\b|पंचांग|तिथि|राहु/)) return [go("panchang", "", "Panchang dekhiye")];
  const sun = /\b(sur[yj]a?(o|u)?day|sur[yj]a?st|sun ?(rise|set))\b|सूर्योदय|सूर्यास्त/gi;
  if (sun.test(lower)) {
    const place = strip(new RegExp(`${sun.source}|\\b(aur|and|time|timing|samay|kab|hoga|mein|me|kal)\\b|[,?]`, "gi"));
    return [go("sunrise", place, `${place ? `${place} mein` : "Aaj"} suryoday aur suryast dekhiye`)];
  }
  if (has(/\b(aaj|today).*(itihaa?s|history)\b|^(itihaa?s|history)$|\b(on this day|this day in history|aaj ke din)\b|^(आज का )?इतिहास$/)) return [go("on-this-day", "", "Aaj ka itihaas dekhiye")];
  if (has(/\b(itihaa?s|history)\b|इतिहास/)) return [go("wikipedia", text, `Wikipedia par ${text}`)];
  const tax = /\b(hsn|sac)( codes?)?\b|एचएसएन/gi;
  if (tax.test(lower)) {
    const item = strip(tax);
    return [go("hsn-code", item, item ? `${item} ka HSN code dekhiye` : "HSN code dekhiye")];
  }
  const fund = /\b(mutual|funds?|nav)\b|म्यूचुअल/gi;
  if (fund.test(lower)) {
    const name = strip(fund);
    return [go("mutual-fund", name, name ? `${name} fund ka NAV dekhiye` : "Mutual fund ka NAV dekhiye")];
  }
  const kind = near.find(([re]) => has(re));
  if (kind && !has(/\b(rate|price|daam|bhaa?v)\b/)) {
    const place = strip(new RegExp(`${kind[0].source}|\\b(near(est| me| by)?|mere|paas|aas|sbi|hdfc|icici|pnb|axis|mein|me)\\b|-`, "gi"));
    return [{ ...go("nearby", place, `${place ? `${place} ke` : "Apne paas ke"} ${kind[2]} dekhiye`), also: `kya=${kind[1]}` }];
  }
  if (has(/\bpdf\b/)) return [go("pdf-tools", "", "PDF jodiye ya alag kijiye")];
  if (has(/\b(photo|resize|signature|passport size)\b|\d\s*kb\b|फोटो/)) return [go("photo-resize", "", "Photo ka size badliye")];
  if (has(/\b(emi|loan)\b|लोन/)) return [go("calculator", "emi", "Loan ki EMI nikaaliye")];
  if (has(/\bsip\b/)) return [go("calculator", "sip", "SIP ka hisaab dekhiye")];
  if (has(/\bgst\b/)) return [go("calculator", "gst", "GST ka hisaab dekhiye")];
  const land = lower.match(/^(\d+(?:\.\d+)?)?\s*(bigha|acre|hectare|gaj|kanal|marla|guntha|cent|sqft)\b/);
  if (land) return [go("land-area", `${land[1] ?? 1} ${land[2]}`, `${land[1] ?? 1} ${land[2]} ko doosre naap mein dekhiye`)];
  if (has(/\bza?mee?n\b|ज़मीन|जमीन|बीघा/)) return [go("land-area", "", "Zameen ka naap dekhiye")];
  const eat = /\b(restaurants?|dhab[ae]|cafes?|hotels?|khaa?na)\b/gi;
  if (eat.test(lower)) {
    const place = strip(eat);
    return [go("restaurants", place, place ? `${place} ke restaurant dekhiye` : "Restaurant dekhiye")];
  }
  if (has(/\bquiz\b|क्विज/)) return [go("quiz", "", "Quiz kheliye")];
  const ev = /\b(ev|charging|chargers?|stations?)\b/gi;
  if (has(/\bev\b|\bcharg(ing|er)/)) {
    const place = strip(ev);
    return [go("ev-charging", place, place ? `${place} ke EV charging station dekhiye` : "EV charging station dekhiye")];
  }
  if (has(/\b(mandi|bhaa?v|daam|rate)\b|मंडी|भाव/)) return [go("mandi-bhav", crop?.name ?? "", crop ? `${crop.label} ka mandi bhav dekhiye` : "Mandi bhav dekhiye")];
  if (has(/\b(holidays?|chh?utt?i(yan)?)\b|छुट्ट/)) return [go("holidays", "", "Sarkari chhuttiyan dekhiye")];
  if (has(/\b(earthquakes?|bhu[k]?amp)\b|भूकंप/)) return [go("earthquakes", "", "Taaza bhukamp dekhiye")];
  if (has(/\b(radio|fm)\b|रेडियो/)) return [go("radio", "", "Live radio suniye")];
  const wx = /\b(weather|mausam|temperature)\b|मौसम/gi;
  if (wx.test(lower)) {
    const place = strip(wx);
    return [go("weather", place, place ? `${place} ka mausam dekhiye` : "Mausam dekhiye")];
  }
  const pin = /\b(pin ?code|pin|post office)\b/gi;
  if (pin.test(lower)) {
    const place = strip(pin);
    return [go("pin-code", place, place ? `${place} ka PIN code dekhiye` : "PIN code dekhiye")];
  }

  const words = text.split(" ").length;
  const latin = /^[a-z' -]+$/i.test(text);
  const out: Match[] = [];
  if (crop && words === 1) out.push(go("mandi-bhav", crop.name, `${crop.label} ka mandi bhav`));
  if (words <= 3) out.push(go("weather", text, `${text} ka mausam`), go("pin-code", text, `${text} ka PIN code`));
  if (words === 1 && latin) out.push(go("dictionary", lower, `"${text}" ka matlab`));
  if (words <= 6) out.push(go("wikipedia", text, `Wikipedia par ${text}`));
  out.push(go("translate", text, `"${text.length > 24 ? text.slice(0, 24) + "…" : text}" ko translate kijiye`));
  return out;
}

export const matchHref = (m: Match) => {
  const query = [m.q && `q=${encodeURIComponent(m.q)}`, m.also].filter(Boolean).join("&");
  return `/${m.slug}${query && `?${query}`}`;
};
