/** For each service: the title people see in Google, and answers to what they usually ask. */
export const help: Record<string, { title: string; asks: [string, string][] }> = {
  "train-status": { title: "Train live status: train abhi kahan hai, kitni late hai", asks: [
    ["Train number kahan milega?", "Ticket par train ke naam ke saath 5 ank ka number likha hota hai, jaise 12919. Wahi number yahan daaliye."],
    ["Kya ye Indian Railways ki website hai?", "Nahi. Jaankari RailRadar naam ki private service se aati hai. Station nikalne se pehle NTES app ya 139 par ek baar confirm kar lijiye."],
  ] },
  "pin-code": { title: "PIN code search: PIN se post office, jagah se PIN code", asks: [
    ["Apne gaon ya mohalle ka PIN code kaise dhoondhein?", "Jagah ka naam likhiye. Us naam ke saare post office unke PIN code, district aur state ke saath dikhenge."],
    ["PIN code ke 6 ank ka kya matlab hai?", "Pehla ank zone batata hai, pehle teen ank milkar sorting district, aur aakhri teen ank us district ka post office."],
  ] },
  "ifsc-code": { title: "IFSC code se bank branch, pata aur MICR dekhiye", asks: [
    ["IFSC code kahan likha hota hai?", "Cheque book ke har cheque par aur passbook ke pehle page par. Ye 11 akshar ka hota hai: 4 letters, phir 0, phir 6 letters ya numbers."],
    ["MICR code kya hota hai?", "Cheque par neeche chhapa 9 ank ka code, jisse bank cheque ki branch pehchaante hain. IFSC online paisa bhejne ke kaam aata hai."],
  ] },
  weather: { title: "Aaj ka mausam: apne sheher ya gaon ka taapmaan aur baarish", asks: [
    ["Kitne din aage ka mausam dikhta hai?", "Agle 12 ghante ka har ghante ka haal, aur lagbhag agle ek hafte ka roz ka kam aur zyada taapmaan."],
    ["Mausam ki jaankari kahan se aati hai?", "Norway ke sarkari mausam vibhag MET Norway se. Toofan ya baadh ki chetavani ke liye IMD ki website dekhiye."],
  ] },
  currency: { title: "Currency converter: aaj ka dollar, dirham, euro rate", asks: [
    ["Rate kitni baar badalta hai?", "Din mein ek baar. Kis tareekh ka rate hai, ye jawab ke neeche likha rehta hai."],
    ["Bank ka rate alag kyun hota hai?", "Bank, card company aur money changer apna margin aur fees jodte hain, isliye asli len-den mein rate thoda alag milta hai."],
  ] },
  "gold-silver-rate": { title: "Sone aur chandi ka bhaav aaj: 24K, 22K, 18K gold rate", asks: [
    ["Jeweller ka rate isse zyada kyun hota hai?", "Yahan international bhaav hai. Jeweller ke daam mein import duty, GST aur making charge bhi jude hote hain."],
    ["24, 22 aur 18 carat mein kya fark hai?", "24 carat lagbhag shuddh sona hota hai. 22 carat mein karib 91.6% aur 18 carat mein 75% sona hota hai, baaki doosri dhaatu."],
  ] },
  holidays: { title: "Sarkari chhuttiyon ki list: har rajya ke public holidays", asks: [
    ["Restricted holiday kya hoti hai?", "Vaikalpik chhutti. Us din daftar khule rehte hain, aur karmchari list mein se kuchh chhuttiyan apni pasand se le sakte hain."],
    ["Kya tareekh badal sakti hai?", "Haan. Eid jaise tyohaar chaand par nirbhar hote hain, isliye unki tareekh aakhri dinon mein badal sakti hai."],
  ] },
  translate: { title: "Translate: English se Hindi, Punjabi, Tamil, Bengali aur wapas", asks: [
    ["Ek baar mein kitna text translate hota hai?", "450 akshar tak. Lamba text ho to use tukdon mein baant kar translate kijiye."],
    ["Kya niji jaankari likhna theek hai?", "Nahi. Text translate karne ke liye MyMemory service ko jaata hai, isliye password, account number ya niji baatein mat likhiye."],
  ] },
  dictionary: { title: "English dictionary: word ka matlab, uchcharan aur example", asks: [
    ["Kya word ka uchcharan sun sakte hain?", "Haan. Word dhoondhne ke baad Suniye button dabaiye, aapka phone ya computer use bol kar sunayega."],
    ["Hindi mein matlab kaise milega?", "Ye English se English dictionary hai. Hindi matlab ke liye Translate service mein word likhiye."],
  ] },
  wikipedia: { title: "Wikipedia search: Hindi aur English mein chhoti jaankari", asks: [
    ["Kya jaankari Hindi mein milti hai?", "Haan, bhasha mein Hindi chuniye. Har vishay ka Hindi page nahi hota, tab English chun kar dekhiye."],
    ["Kya Wikipedia par bharosa kar sakte hain?", "Shuruaati jaankari ke liye achchha hai, lekin use koi bhi badal sakta hai. Zaroori baat uske diye source se bhi milaiye."],
  ] },
  radio: { title: "Live radio online: Hindi, Punjabi, Tamil, Telugu FM suniye", asks: [
    ["Koi station nahi chal raha to kya karein?", "Station kabhi-kabhi khud band hote hain. Doosra station chuniye, ya thodi der baad wahi dobara chalaiye."],
    ["Radio mein kitna data lagta hai?", "Station ki quality ke hisaab se ek ghante mein lagbhag 30 se 60 MB."],
  ] },
  earthquakes: { title: "Taaza bhukamp: Bharat aur aas-paas aaj aaye earthquake", asks: [
    ["Kaun se bhukamp yahan dikhte hain?", "Pichhle 30 din mein Bharat aur aas-paas aaye 3.5 ya usse bade bhukamp. Chhote jhatke is list mein nahi hote."],
    ["Bharat ki sarkari jaankari kahan milegi?", "National Center for Seismology (seismo.gov.in) par. Yahan ka data America ki sarkari sanstha USGS se aata hai."],
  ] },
  "qr-code": { title: "QR code maker: link, text ya WiFi ka free QR code", asks: [
    ["Kya ye QR code kabhi band ho jaata hai?", "Nahi. Link ya text seedha QR ke andar hota hai, isliye wo tab tak chalta hai jab tak aapka link chalta hai."],
    ["WiFi ka QR code kaise kaam karta hai?", "WiFi ka naam aur password daaliye. Mehmaan phone ke camera se scan karke bina password likhe jud sakte hain."],
  ] },
  "ev-charging": { title: "EV charging station near me: car, scooter aur e-rickshaw", asks: [
    ["Mere sabse paas ka charging station kaise dekhein?", "Mere paas dhoondhiye dabaiye aur location allow kijiye. Station doori ke hisaab se dikhenge, aur Rasta dabane par map khulega."],
    ["Kya list bilkul taaza hai?", "List 26 October 2025 tak ke sarkari data ki hai. Naye station isme nahi honge, aur kuchh band bhi ho sakte hain."],
  ] },
  "mandi-bhav": { title: "Mandi bhav aaj ka: pyaaz, aloo, tamatar, gehun ke daam", asks: [
    ["Kin rajyon ka mandi bhav milta hai?", "Abhi Punjab, Madhya Pradesh, Maharashtra, Uttar Pradesh aur Karnataka ki mandiyon ka."],
    ["Quintal ke daam se kilo ka daam kaise nikaalein?", "1 quintal mein 100 kilo hote hain, isliye 100 se bhaag dijiye. ₹1,800 quintal matlab ₹18 kilo. Ye thok bhaav hai, dukaan par daam zyada hota hai."],
  ] },
  msp: { title: "MSP list: gehun, dhaan, sarson ka nyuntam samarthan mulya", asks: [
    ["MSP kya hota hai?", "Nyuntam samarthan mulya, yaani wo daam jis par sarkar chuni hui fasal khareedti hai. Kendra sarkar ise har season ke liye tay karti hai."],
    ["Kheti ki laagat mein A2+FL kya hai?", "A2 mein beej, khaad, mazdoori jaise asli kharche aate hain. FL ghar ke logon ki apni mehnat ki keemat hai."],
  ] },
  "live-score": { title: "Live cricket score aaj ka, football aur tennis score", asks: [
    ["Score kitni der mein badalta hai?", "Page khula rahe to har minute apne aap. Page dobara kholne ki zaroorat nahi."],
    ["Match ki poori jaankari kahan milegi?", "Kisi bhi match par dabaiye, uska poora scorecard SportScore ki website par khulega."],
  ] },
  quiz: { title: "GK quiz online: 10 sawaal, science, khel, itihaas aur filmein", asks: [
    ["Quiz kis bhasha mein hai?", "Sawaal aur jawab English mein hain. Vishay aur level aap khud chun sakte hain."],
    ["Kya har baar naye sawaal aate hain?", "Haan, har quiz mein sawaal alag se chune jaate hain, isliye dobara khel sakte hain."],
  ] },
  calculator: { title: "EMI calculator, SIP calculator aur GST calculator", asks: [
    ["Loan ki EMI kaise kam hoti hai?", "Zyada saal chunne par EMI kam hoti hai, lekin kul byaj badh jaata hai. Alag-alag saal daal kar dono ka fark dekhiye."],
    ["GST juda hua daam ho to asli daam kaise nikaalein?", "GST chuniye, phir GST juda hua hai chuniye. Asli daam, tax aur CGST, SGST ka hissa alag-alag dikh jaayega."],
  ] },
  "photo-resize": { title: "Photo resize: form ke liye photo aur sign 20 KB, 50 KB mein", asks: [
    ["Photo ko 50 KB ya 20 KB mein kaise karein?", "Photo chuniye aur Zyada se zyada KB mein apna number likhiye. Photo apne aap usse chhoti ban jaati hai, phir download kijiye."],
    ["Kya meri photo kahin upload hoti hai?", "Nahi. Photo aapke phone ya computer mein hi badalti hai, kisi server par nahi jaati."],
  ] },
  "pdf-tools": { title: "PDF merge aur split: PDF jodiye, photo se PDF banaiye", asks: [
    ["Photo ko PDF mein kaise badlein?", "PDF jodna chuniye aur photo daaliye. Ek ya kai photo se ek PDF ban jaayegi, aur kram upar neeche karke badal sakte hain."],
    ["Password wali PDF kyun nahi khulti?", "Password lagi file ko tool padh nahi sakta. Pehle use password ke saath khol kar bina password ke save kijiye."],
  ] },
  "land-area": { title: "Bigha se acre, gaj, hectare, kanal: zameen ka naap badliye", asks: [
    ["1 acre mein kitne bigha hote hain?", "Ye rajya par nirbhar hai. Himachal mein 5 bigha ka 1 acre hota hai, jabki poorvi Uttar Pradesh mein 1 acre lagbhag 1.6 bigha ka."],
    ["1 acre mein kitne gaj aur kanal hote hain?", "1 acre mein 4,840 gaj, 43,560 square feet ya 8 kanal hote hain. 1 kanal mein 20 marla hote hain."],
  ] },
  panchang: { title: "Aaj ka panchang: tithi, nakshatra, rahu kaal aur shubh muhurat", asks: [
    ["Rahu kaal kya hota hai?", "Din ka lagbhag dedh ghante ka hissa jisme naya shubh kaam shuru karna theek nahi maana jaata. Ye suryoday aur suryast se nikalta hai, isliye har din aur har sheher mein alag hota hai."],
    ["Do panchang mein tithi ka samay alag kyun hota hai?", "Sheher aur ginti ke tareeke se thoda fark aata hai. Tyohaar ka din bhi kabhi-kabhi alag maana jaata hai, isliye apne pandit ya mandir se pakka kar lijiye."],
  ] },
  sunrise: { title: "Aaj suryoday aur suryast ka samay: apne sheher ka sunrise, sunset", asks: [
    ["Doosre sheher mein suryoday ka samay alag kyun hota hai?", "Dharti poorab ki taraf ghoomti hai, isliye poorab ke sheher mein sooraj pehle nikalta hai. Guwahati mein Ahmedabad se ek ghante se bhi zyada pehle subah hoti hai, jabki ghadi poore desh mein ek hi chalti hai."],
    ["Saal ka sabse lamba aur sabse chhota din kab hota hai?", "Bharat mein sabse lamba din 21 June ke aas-paas aur sabse chhota din 22 December ke aas-paas hota hai."],
  ] },
  "on-this-day": { title: "Aaj ka itihaas: aaj ke din kya hua tha, janm aur nidhan", asks: [
    ["Kya apne janmdin ki tareekh dekh sakte hain?", "Haan. Tareekh badal kar koi bhi din chuniye, phir Janm dabaiye. Us din paida hue mashhoor logon ki list dikhegi."],
    ["Kya ye jaankari school project mein likh sakte hain?", "Haan, par pehle diye gaye link se poora page padh kar pakka kar lijiye. Wikipedia ko koi bhi badal sakta hai."],
  ] },
  "mutual-fund": { title: "Mutual fund NAV aaj ka: 1, 3 aur 5 saal ka return dekhiye", asks: [
    ["NAV kya hota hai?", "Fund ki ek unit ka daam. Ye din mein ek baar, bazaar band hone ke baad tay hota hai, isliye aaj ka NAV aksar raat ko ya agle din aata hai."],
    ["Direct aur Regular plan mein kya fark hai?", "Direct plan seedha company se liya jaata hai aur uska kharcha kam hota hai. Regular plan agent ke zariye hota hai aur uska commission fund ke kharche mein juda hota hai."],
  ] },
  "hsn-code": { title: "HSN code list: GST bill ke liye HSN aur SAC code khojiye", asks: [
    ["Bill par kitne ank ka HSN code likhna hota hai?", "Pichhle saal ka turnover ₹5 crore tak ho to 4 ank, usse zyada ho to 6 ank. Apne mamle mein CA se pakka kar lijiye."],
    ["HSN aur SAC mein kya fark hai?", "HSN code maal ke liye hota hai, jaise sabun ya mobile. SAC code service ke liye hota hai, jaise restaurant ya courier, aur 99 se shuru hota hai."],
  ] },
  nearby: { title: "Mere paas hospital, medical store, ATM, petrol pump: near me", asks: [
    ["Apne sabse paas ka hospital kaise dekhein?", "Hospital chuniye, Mere paas dhoondhiye dabaiye aur location allow kijiye. Sabse paas wala upar dikhega. Emergency mein pehle 112 ya 108 par call kijiye."],
    ["Koi jagah list mein kyun nahi hai?", "Jaankari OpenStreetMap se aati hai, jise log milkar banate hain. Jo jagah wahan darj nahi hai wo yahan nahi dikhegi."],
  ] },
  restaurants: { title: "Restaurant near me: aas-paas ke dhabe, cafe, phone aur timing", asks: [
    ["Menu aur daam kahan dikhenge?", "Jin restaurant ka menu maujood hai, unke saath Menu aur daam ka link hota hai. Wo IndiaRestros ki website par khulta hai."],
    ["Kya timing hamesha sahi hoti hai?", "Zaroori nahi. Tyohaar ya chhutti par timing badal jaati hai, isliye jaane se pehle phone kar lijiye."],
  ] },
};
