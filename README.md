# Suvidha

Roz ke kaam ki services ek website par, free public APIs se. Next.js 16, TypeScript.

## Chalaiye

```bash
npm install
npm run dev
```

http://localhost:3000 kholiye. Train status ke liye `.env.example` ko `.env.local` naam se copy karke RailRadar key daliye. Key na ho to train page ek saved namoona dikhata hai (live website par nahi). Baaki services bina key ke chalti hain.

## Services aur unke sources

| Page | Source | Dhyan dijiye |
|---|---|---|
| `/train-status` | RailRadar | Key chahiye. Free plan mein mahine ke 500 requests |
| `/pin-code` | api.postalpincode.in | |
| `/ifsc-code` | Razorpay IFSC | |
| `/weather` | MET Norway, OpenStreetMap Nominatim | Dono ka naam page par dikhana zaroori hai. Nominatim par autocomplete mana hai |
| `/currency`, `/gold-silver-rate` | fawazahmed0 currency-api | Rate din mein ek baar badalta hai |
| `/holidays` | India Public Holidays API | Server ke through, CDN par ek din cache |
| `/translate` | MyMemory | Roz ki free limit hai. Commercial use se pehle unse likhit anumati lijiye |
| `/dictionary` | freedictionaryapi.com (Wiktionary) | CC BY-SA |
| `/wikipedia` | Wikipedia | CC BY-SA |
| `/radio` | Radio Browser | |
| `/earthquakes` | USGS | |
| `/live-score` | SportScore | Free, lekin page par "Powered by SportScore" ka link dikhana zaroori hai. Ek IP se din mein 10,000 requests |
| `/mandi-bhav` | Mandi Price API (Agmarknet) | Sirf 5 rajya. Server ke through, CDN par 3 ghante cache. Page par unka credit zaroori hai |
| `/msp` | MSP Benchmarks API (CACP, CCEA) | |
| `/ev-charging` | EV Charging Stations API (BEE), Nominatim | List 26 October 2025 tak ki. BEE ka credit page par zaroori hai |
| `/quiz` | Open Trivia Database | CC BY-SA. Ek IP se 5 second mein ek request |
| `/restaurants` | IndiaRestros, Nominatim | Unke menu, rating aur photo aksar Zomato, Google jaisi sites se aate hain, isliye hum unhe nahi dikhate, sirf link dete hain |
| `/nearby` | OpenStreetMap Overpass, Nominatim | Credit page par zaroori hai. Muft server hai, isliye browser se seedha aur kam se kam requests |
| `/mutual-fund` | MFapi.in | Khoj aur NAV dono `/api/fund` ke through, kyunki unka CORS header kabhi-kabhi nahi aata. NAV CDN par 3 ghante cache |
| `/hsn-code` | India GST HSN & SAC API | Ek IP se 15 minute mein 100 requests. 2022 ke baad ke kuchh code nahi hain, isliye aam cheezon ki apni list `lib/hsn.ts` mein hai |
| `/panchang` | `@ishubhamx/panchangam-js` (MIT) | Koi API nahi, hisaab browser mein. Library sirf isi page par khulti hai |
| `/sunrise` | `astronomy-engine` (MIT), Nominatim | Hisaab browser mein. Suryoday ka niyam Panchang wale page jaisa hi hai |
| `/on-this-day` | Wikipedia On this day feed (CC BY-SA) | `/api/history` ke through, kyunki feed 1 MB se badi hai. CDN par 1 din cache. Hindi mein ye feed khaali hai |
| `/calculator`, `/land-area` | Koi API nahi | Bigha ke naap `components/tools/land.tsx` mein |
| `/photo-resize`, `/pdf-tools` | Koi API nahi | File browser mein hi rehti hai. PDF ke liye `@cantoo/pdf-lib` |
| `/qr-code` | Browser mein hi banta hai | Koi API nahi |

## Nayi service jodna

1. `lib/services.ts` mein entry daliye (`tone` ke saath) aur slug ko kisi `groups` mein jodiye. Uska chitra `components/art.tsx` mein banaiye.
2. `components/tools/` mein tool banaiye. `useLookup` aur `useParam` loading, error aur URL sambhalte hain.
3. `app/<slug>/page.tsx` banaiye, kisi purane page ki tarah.
4. Home ke search box se kholna ho to `lib/detect.ts` mein rule daliye.

## Page ka dhaancha

- Har page ke upar search aur "Sabhi services" menu hai (`components/smart-search.tsx`, `components/menu.tsx`).
- Home: `desk.tsx` (turant kaam), `today.tsx` (aaj ka mausam, score, sona, dollar, pyaaz, chhutti) aur `board.tsx` (saari services, chhaantne ke button ke saath). Aaj wale board par SportScore, MET Norway aur Mandi Price API ka naam rehna zaroori hai.
- Service page: `service-page.tsx`. Jin tools ka jawab fields ke bagal mein dikhana ho, unka slug `beside` list mein daliye.

## Visitor ki jagah

`lib/place.ts` poori site ki ek jagah sambhalta hai: header ka button, permission wala card aur "Mere paas dhoondhiye" sab isi ko badalte hain. Jagah sirf browser ke localStorage mein rehti hai.

- Browser ka permission popup sirf button dabane par khulta hai. Permission mil chuki ho to har visit par location apne aap taaza hoti hai; khud likha sheher nahi badalta.
- Kram: address bar ki khoj, phir visitor ki jagah, phir default (New Delhi, Maharashtra, Kendra sarkar).
- Naye tool mein `usePlace()` lijiye, slug ko `service-page.tsx` ki `local` list mein daliye, aur jagah address bar mein ho to `lib/place.ts` ke `params` mein bhi.

## Visitor ginti

Vercel Analytics (`components/visits.tsx`). Address ke `?` ke baad ka hissa, yaani logon ki search, bheja nahi jaata. Ginti Vercel dashboard ke Analytics page par dikhti hai.

## SEO

- Har service ka Google title aur do sawaal-jawab `lib/help.ts` mein hain. Nayi service jodne par wahan bhi entry daliye.
- `lib/site.ts` title, description, canonical address aur share card banata hai. Sitemap, robots aur manifest `app/` mein hain.
- Share ki photo `public/og` mein hai. Naam, rang ya chitra badalne par `node scripts/og.mjs` se dobara banaiye.

## Fonts

`app/fonts` mein Anek Latin aur Anek Devanagari (SIL Open Font License) ki chhoti copies hain, taaki page jaldi khule. Devanagari file mein sirf service ke naamon ke akshar hain. Naya Hindi naam jodne par use [Google Fonts ki original file](https://github.com/google/fonts/tree/main/ofl/anekdevanagari) se dobara banaiye:

```bash
pip install fonttools brotli
fonttools varLib.instancer "AnekDevanagari[wdth,wght].ttf" wght=500:800 wdth=100 -o d.ttf
pyftsubset d.ttf --text="<saare Hindi naam> अ" --layout-features="*" --flavor=woff2 --output-file=app/fonts/anek-devanagari-labels.woff2
```
