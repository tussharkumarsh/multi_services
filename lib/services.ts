export type Service = {
  slug: string;
  hi: string;
  name: string;
  /** One line on the home board: what you type and what you get. */
  what: string;
  /** Page description, also used for search engines. */
  about: string;
  source: { name: string; url: string };
};

export const services: Service[] = [
  {
    slug: "train-status",
    hi: "ट्रेन",
    name: "Train status",
    what: "Train number se live status aur time table",
    about: "Train number daliye aur dekhiye train abhi kahan hai, kitni late hai aur poora time table.",
    source: { name: "RailRadar", url: "https://railradar.in/docs" },
  },
  {
    slug: "pin-code",
    hi: "पिन कोड",
    name: "PIN code",
    what: "PIN se post office, ya jagah se PIN",
    about: "PIN code se post office, district aur state jaaniye, ya jagah ke naam se uska PIN code.",
    source: { name: "Postal PIN Code API", url: "https://www.postalpincode.in/Api-Details" },
  },
  {
    slug: "ifsc-code",
    hi: "बैंक शाखा",
    name: "IFSC code",
    what: "Bank branch ka pata, MICR, NEFT aur UPI",
    about: "IFSC code se bank branch ka naam, pata, MICR aur NEFT, RTGS, IMPS, UPI ki jaankari.",
    source: { name: "Razorpay IFSC", url: "https://github.com/razorpay/ifsc" },
  },
  {
    slug: "weather",
    hi: "मौसम",
    name: "Weather",
    what: "Apne sheher ka aaj aur agle dino ka mausam",
    about: "Bharat ke kisi bhi sheher ya gaon ka abhi ka taapmaan, agle ghante aur agle dino ka mausam.",
    source: { name: "MET Norway", url: "https://api.met.no/" },
  },
  {
    slug: "currency",
    hi: "मुद्रा",
    name: "Currency converter",
    what: "Dollar, dirham, euro se rupaye",
    about: "Dollar, dirham, euro, pound aur doosri currency ko rupaye mein badliye. Rate roz update hota hai.",
    source: { name: "Currency API", url: "https://github.com/fawazahmed0/exchange-api" },
  },
  {
    slug: "gold-silver-rate",
    hi: "सोना चांदी",
    name: "Gold and silver rate",
    what: "24, 22 aur 18 carat ka bhaav, wazan ke hisaab se",
    about: "Sone aur chandi ka international bhaav rupaye mein. Wazan aur carat chuniye, keemat turant dekhiye.",
    source: { name: "Currency API", url: "https://github.com/fawazahmed0/exchange-api" },
  },
  {
    slug: "holidays",
    hi: "छुट्टियां",
    name: "Public holidays",
    what: "Kendra aur rajya sarkar ki chhuttiyan",
    about: "Kendra aur har rajya ki sarkari chhuttiyon ki list, tareekh aur din ke saath.",
    source: { name: "India Public Holidays API", url: "https://calendar-api-web.vercel.app/docs" },
  },
  {
    slug: "translate",
    hi: "अनुवाद",
    name: "Translate",
    what: "English aur Bharatiya bhashaon ke beech",
    about: "English, Hindi, Punjabi, Tamil, Bengali aur doosri bhashaon ke beech chhote vaakya translate kijiye.",
    source: { name: "MyMemory", url: "https://mymemory.translated.net/doc/spec.php" },
  },
  {
    slug: "dictionary",
    hi: "शब्दकोश",
    name: "English dictionary",
    what: "Word ka matlab, uchcharan aur example",
    about: "English word ka matlab, uchcharan, example aur milte-julte shabd.",
    source: { name: "Free Dictionary API, Wiktionary", url: "https://freedictionaryapi.com/" },
  },
  {
    slug: "wikipedia",
    hi: "जानकारी",
    name: "Wikipedia search",
    what: "Kisi bhi vishay par, Hindi ya English mein",
    about: "Kisi bhi vyakti, jagah ya vishay ke baare mein Hindi ya English mein chhoti jaankari.",
    source: { name: "Wikipedia, CC BY-SA 4.0", url: "https://www.wikipedia.org/" },
  },
  {
    slug: "radio",
    hi: "रेडियो",
    name: "Live radio",
    what: "Hindi, Punjabi, Tamil aur aur bhi stations",
    about: "Bharat ke live radio stations suniye: Hindi, Punjabi, Tamil, Telugu, Bengali aur aur bhi.",
    source: { name: "Radio Browser", url: "https://www.radio-browser.info/" },
  },
  {
    slug: "earthquakes",
    hi: "भूकंप",
    name: "Earthquakes",
    what: "Bharat aur aas-paas ke taaza bhukamp",
    about: "Pichhle 30 din mein Bharat aur aas-paas aaye bhukamp, magnitude aur samay ke saath.",
    source: { name: "USGS", url: "https://earthquake.usgs.gov/fdsnws/event/1/" },
  },
  {
    slug: "qr-code",
    hi: "क्यूआर",
    name: "QR code maker",
    what: "Link, text ya WiFi ka QR code",
    about: "Link, text ya WiFi password ka QR code banaiye aur PNG mein download kijiye.",
    source: { name: "node-qrcode", url: "https://github.com/soldair/node-qrcode" },
  },
];

export const getService = (slug: string) => {
  const s = services.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown service: ${slug}`);
  return s;
};
