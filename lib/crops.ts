/** Mandi names of common crops with the words people use for them. */
export const crops: { name: string; label: string; words: string[] }[] = [
  { name: "Onion", label: "Pyaaz", words: ["pyaaz", "pyaz", "pyaj", "kanda", "onion", "प्याज"] },
  { name: "Potato", label: "Aloo", words: ["aloo", "alu", "potato", "आलू"] },
  { name: "Tomato", label: "Tamatar", words: ["tamatar", "tomato", "टमाटर"] },
  { name: "Wheat", label: "Gehun", words: ["gehun", "gehu", "wheat", "kanak", "गेहूं"] },
  { name: "Soyabean", label: "Soyabean", words: ["soyabean", "soybean", "soya", "सोयाबीन"] },
  { name: "Garlic", label: "Lahsun", words: ["lahsun", "lehsun", "garlic", "लहसुन"] },
  { name: "Ginger(Green)", label: "Adrak", words: ["adrak", "ginger", "अदरक"] },
  { name: "Green Chilli", label: "Hari mirch", words: ["mirch", "mirchi", "chilli", "मिर्च"] },
  { name: "Cauliflower", label: "Phool gobhi", words: ["gobhi", "gobi", "cauliflower", "गोभी"] },
  { name: "Cabbage", label: "Patta gobhi", words: ["cabbage", "पत्तागोभी"] },
  { name: "Brinjal", label: "Baingan", words: ["baingan", "brinjal", "बैंगन"] },
  { name: "Bhindi(Ladies Finger)", label: "Bhindi", words: ["bhindi", "okra", "भिंडी"] },
  { name: "Green Peas", label: "Hari matar", words: ["matar", "peas", "मटर"] },
  { name: "Carrot", label: "Gajar", words: ["gajar", "carrot", "गाजर"] },
  { name: "Lemon", label: "Nimbu", words: ["nimbu", "lemon", "नींबू"] },
  { name: "Banana", label: "Kela", words: ["kela", "banana", "केला"] },
  { name: "Apple", label: "Seb", words: ["seb", "apple", "सेब"] },
  { name: "Maize", label: "Makka", words: ["makka", "maize", "मक्का"] },
  { name: "Mustard", label: "Sarson", words: ["sarson", "mustard", "सरसों"] },
  { name: "Cotton", label: "Kapaas", words: ["kapaas", "kapas", "cotton", "कपास"] },
];
export const cropLabel = (name: string) => {
  const c = crops.find((x) => x.name === name);
  return c && !name.startsWith(c.label) ? `${c.label} (${name})` : name;
};

/** The only states the mandi source covers. */
export const mandiStates: Record<string, string> = { MH: "Maharashtra", UP: "Uttar Pradesh", PB: "Punjab", MP: "Madhya Pradesh", KA: "Karnataka" };
