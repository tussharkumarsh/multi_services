export type Service = {
  slug: string;
  /** Colour family of its tile and page banner; see the .tone-* rules. */
  tone: "lilac" | "marigold" | "leaf" | "coral" | "sky";
  hi: string;
  name: string;
  /** One line on the home board: what you type and what you get. */
  what: string;
  /** Page description, also used for search engines. */
  about: string;
  /** Left out for tools that work entirely in the browser. */
  source?: { name: string; url: string };
};

export const services: Service[] = [
  {
    slug: "train-status",
    tone: "lilac",
    hi: "ट्रेन",
    name: "Train status",
    what: "Train number se live status aur time table",
    about: "Train number daliye aur dekhiye train abhi kahan hai, kitni late hai aur poora time table.",
    source: { name: "RailRadar", url: "https://railradar.in/docs" },
  },
  {
    slug: "pin-code",
    tone: "marigold",
    hi: "पिन कोड",
    name: "PIN code",
    what: "PIN se post office, ya jagah se PIN",
    about: "PIN code se post office, district aur state jaaniye, ya jagah ke naam se uska PIN code.",
    source: { name: "Postal PIN Code API", url: "https://www.postalpincode.in/Api-Details" },
  },
  {
    slug: "ifsc-code",
    tone: "lilac",
    hi: "बैंक शाखा",
    name: "IFSC code",
    what: "Bank branch ka pata, MICR, NEFT aur UPI",
    about: "IFSC code se bank branch ka naam, pata, MICR aur NEFT, RTGS, IMPS, UPI ki jaankari.",
    source: { name: "Razorpay IFSC", url: "https://github.com/razorpay/ifsc" },
  },
  {
    slug: "weather",
    tone: "sky",
    hi: "मौसम",
    name: "Weather",
    what: "Apne sheher ka aaj aur agle dino ka mausam",
    about: "Bharat ke kisi bhi sheher ya gaon ka abhi ka taapmaan, agle ghante aur agle dino ka mausam.",
    source: { name: "MET Norway", url: "https://api.met.no/" },
  },
  {
    slug: "currency",
    tone: "leaf",
    hi: "मुद्रा",
    name: "Currency converter",
    what: "Dollar, dirham, euro se rupaye",
    about: "Dollar, dirham, euro, pound aur doosri currency ko rupaye mein badliye. Rate roz update hota hai.",
    source: { name: "Currency API", url: "https://github.com/fawazahmed0/exchange-api" },
  },
  {
    slug: "gold-silver-rate",
    tone: "marigold",
    hi: "सोना चांदी",
    name: "Gold and silver rate",
    what: "24, 22 aur 18 carat ka bhaav, wazan ke hisaab se",
    about: "Sone aur chandi ka international bhaav rupaye mein. Wazan aur carat chuniye, keemat turant dekhiye.",
    source: { name: "Currency API", url: "https://github.com/fawazahmed0/exchange-api" },
  },
  {
    slug: "holidays",
    tone: "lilac",
    hi: "छुट्टियां",
    name: "Public holidays",
    what: "Kendra aur rajya sarkar ki chhuttiyan",
    about: "Kendra aur har rajya ki sarkari chhuttiyon ki list, tareekh aur din ke saath.",
    source: { name: "India Public Holidays API", url: "https://calendar-api-web.vercel.app/docs" },
  },
  {
    slug: "translate",
    tone: "coral",
    hi: "अनुवाद",
    name: "Translate",
    what: "English aur Bharatiya bhashaon ke beech",
    about: "English, Hindi, Punjabi, Tamil, Bengali aur doosri bhashaon ke beech chhote vaakya translate kijiye.",
    source: { name: "MyMemory", url: "https://mymemory.translated.net/doc/spec.php" },
  },
  {
    slug: "dictionary",
    tone: "sky",
    hi: "शब्दकोश",
    name: "English dictionary",
    what: "Word ka matlab, uchcharan aur example",
    about: "English word ka matlab, uchcharan, example aur milte-julte shabd.",
    source: { name: "Free Dictionary API, Wiktionary", url: "https://freedictionaryapi.com/" },
  },
  {
    slug: "wikipedia",
    tone: "lilac",
    hi: "जानकारी",
    name: "Wikipedia search",
    what: "Kisi bhi vishay par, Hindi ya English mein",
    about: "Kisi bhi vyakti, jagah ya vishay ke baare mein Hindi ya English mein chhoti jaankari.",
    source: { name: "Wikipedia, CC BY-SA 4.0", url: "https://www.wikipedia.org/" },
  },
  {
    slug: "radio",
    tone: "marigold",
    hi: "रेडियो",
    name: "Live radio",
    what: "Hindi, Punjabi, Tamil aur aur bhi stations",
    about: "Bharat ke live radio stations suniye: Hindi, Punjabi, Tamil, Telugu, Bengali aur aur bhi.",
    source: { name: "Radio Browser", url: "https://www.radio-browser.info/" },
  },
  {
    slug: "earthquakes",
    tone: "leaf",
    hi: "भूकंप",
    name: "Earthquakes",
    what: "Bharat aur aas-paas ke taaza bhukamp",
    about: "Pichhle 30 din mein Bharat aur aas-paas aaye bhukamp, magnitude aur samay ke saath.",
    source: { name: "USGS", url: "https://earthquake.usgs.gov/fdsnws/event/1/" },
  },
  {
    slug: "qr-code",
    tone: "sky",
    hi: "क्यूआर",
    name: "QR code maker",
    what: "Link, text ya WiFi ka QR code",
    about: "Link, text ya WiFi password ka QR code banaiye aur PNG mein download kijiye.",
    source: { name: "node-qrcode", url: "https://github.com/soldair/node-qrcode" },
  },
  {
    slug: "ev-charging",
    tone: "leaf",
    hi: "ईवी चार्जिंग",
    name: "EV charging",
    what: "Aas-paas ke charging station",
    about: "Apne sheher ya apni jagah ke paas gaadi, scooter aur e-rickshaw ke public charging station dhoondhiye.",
    source: { name: "Bureau of Energy Efficiency ka data, EV Charging Stations API se", url: "https://ev-charging-stations-api.vercel.app/docs" },
  },
  {
    slug: "mandi-bhav",
    tone: "leaf",
    hi: "मंडी भाव",
    name: "Mandi bhav",
    what: "Sabzi, phal aur anaaj ka mandi ka daam",
    about: "Punjab, Madhya Pradesh, Maharashtra, Uttar Pradesh aur Karnataka ki mandiyon ke taaza daam.",
    source: { name: "Data from Mandi Price API by Shrinivas Nemagoudar (Agmarknet, data.gov.in)", url: "https://mandi-api.vercel.app" },
  },
  {
    slug: "msp",
    tone: "marigold",
    hi: "समर्थन मूल्य",
    name: "MSP",
    what: "Fasal ka sarkari daam, saal dar saal",
    about: "Gehun, dhaan, sarson, daal aur doosri faslon ka sarkari nyuntam samarthan mulya (MSP) aur pichhle saalon ka daam.",
    source: { name: "CACP aur CCEA ka data, MSP Benchmarks API se", url: "https://msp-benchmarks-api.vercel.app/docs" },
  },
  {
    slug: "live-score",
    tone: "leaf",
    hi: "लाइव स्कोर",
    name: "Live score",
    what: "Cricket, football aur tennis ke match",
    about: "Aaj ke cricket, football aur tennis match ka live score. Score har minute apne aap badalta hai.",
    source: { name: "Powered by SportScore", url: "https://sportscore.com/" },
  },
  {
    slug: "quiz",
    tone: "coral",
    hi: "क्विज़",
    name: "Quiz",
    what: "10 sawaal, apna score dekhiye",
    about: "General knowledge, science, khel, itihaas aur filmon par 10 sawaal ki quiz. Sawaal English mein hain.",
    source: { name: "Open Trivia Database, CC BY-SA 4.0", url: "https://opentdb.com/" },
  },
  {
    slug: "calculator",
    tone: "sky",
    hi: "हिसाब",
    name: "EMI, SIP, GST",
    what: "Loan ki kisht, bachat aur tax ka hisaab",
    about: "Loan ki EMI aur kul byaj, SIP se banne wali rakam, aur kisi bhi daam par GST turant nikaaliye.",
  },
  {
    slug: "photo-resize",
    tone: "coral",
    hi: "फोटो",
    name: "Photo resize",
    what: "Sarkari form ke liye photo aur sign, sahi KB mein",
    about: "Photo ya signature ko form ke naap aur KB mein badliye. Photo aapke phone ya computer se bahar nahi jaati.",
  },
  {
    slug: "pdf-tools",
    tone: "marigold",
    hi: "पीडीएफ",
    name: "PDF tools",
    what: "PDF jodiye ya pages alag kijiye",
    about: "Kai PDF aur photo jod kar ek PDF banaiye, ya PDF se zaroori pages alag kijiye. File aapke phone ya computer se bahar nahi jaati.",
  },
  {
    slug: "land-area",
    tone: "sky",
    hi: "ज़मीन का नाप",
    name: "Zameen ka naap",
    what: "Bigha, acre, gaj, kanal, hectare",
    about: "Bigha, acre, hectare, gaj, kanal, marla aur guntha ko ek doosre mein badliye. Bigha aapke rajya ke hisaab se.",
  },
  {
    slug: "restaurants",
    tone: "coral",
    hi: "खाना",
    name: "Restaurants",
    what: "Aas-paas ke restaurant, dhabe aur cafe",
    about: "Kisi bhi sheher ya ilaake ke restaurant, dhabe aur cafe dhoondhiye: pata, phone, timing aur menu ka link.",
    source: { name: "IndiaRestros, © OpenStreetMap contributors", url: "https://indiarestros.com/sources" },
  },
  {
    slug: "panchang",
    tone: "marigold",
    hi: "पंचांग",
    name: "Panchang",
    what: "Aaj ki tithi, nakshatra, rahu kaal aur tyohaar",
    about: "Apne sheher ke hisaab se aaj ya kisi bhi din ki tithi, nakshatra, rahu kaal, shubh muhurat, suryoday aur tyohaar dekhiye.",
    source: { name: "panchangam-js, hisaab aapke browser mein", url: "https://github.com/ishubhamx/panchangam-js" },
  },
  {
    slug: "mutual-fund",
    tone: "leaf",
    hi: "म्यूचुअल फंड",
    name: "Mutual fund NAV",
    what: "Fund ka taaza NAV aur 1, 3, 5 saal ki kamai",
    about: "Kisi bhi mutual fund ka taaza NAV dekhiye. Pichhle din se badlaav aur 1, 3, 5 saal ki saalana kamai bhi.",
    source: { name: "MFapi.in", url: "https://www.mfapi.in/" },
  },
  {
    slug: "nearby",
    tone: "coral",
    hi: "मेरे पास",
    name: "Mere paas",
    what: "Hospital, medical store, ATM, petrol pump",
    about: "Apne aas-paas ke hospital, medical store, ATM, petrol pump aur police station dhoondhiye, doori aur raste ke saath.",
    source: { name: "© OpenStreetMap contributors", url: "https://www.openstreetmap.org/copyright" },
  },
];

export const getService = (slug: string) => {
  const s = services.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown service: ${slug}`);
  return s;
};

/** Home page order. */
export const groups = [
  { title: "Safar aur jagah", slugs: ["train-status", "nearby", "ev-charging", "pin-code"] },
  { title: "Khel aur manoranjan", slugs: ["live-score", "quiz", "radio"] },
  { title: "Photo aur PDF", slugs: ["photo-resize", "pdf-tools", "qr-code"] },
  { title: "Kheti aur zameen", slugs: ["mandi-bhav", "msp", "land-area"] },
  { title: "Paisa aur bank", slugs: ["gold-silver-rate", "calculator", "mutual-fund", "currency", "ifsc-code"] },
  { title: "Bhasha aur jaankari", slugs: ["translate", "wikipedia", "dictionary"] },
  { title: "Har din", slugs: ["weather", "panchang", "restaurants", "holidays", "earthquakes"] },
];
