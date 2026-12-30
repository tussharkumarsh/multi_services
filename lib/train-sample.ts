/** One real answer from RailRadar, saved on 30 December 2026. Shown, with a clear note, where there is no key:
    on a developer's computer and on preview links. The live website never uses it. */
const stops = `1|SBC|KSR Bengaluru|0|2||29 19:20||29 19:24
2|BNC|Bengaluru Cantt|4.3|2|29 19:31|29 19:32|29 19:33|29 19:40
8|YNK|Yelahanka Jn|26.9|1|29 20:00|29 20:02|29 20:00|
18|HUP|Hindupur|110.4|2|29 21:06|29 21:08|29 21:20|29 21:24
22|PKD|Penukonda|147.9|1|29 21:34|29 21:35|29 21:47|29 21:52
24|SSPN|Sai P Nilayam|168.1|2|29 21:54|29 21:55|29 22:06|
27|DMM|Dharmavaram Jn|201.6|1|29 22:40|29 22:45|29 22:38|29 22:50
31|ATP|Anantapur|235|1|29 23:13|29 23:15|29 23:09|29 23:49
40|GTL|Guntakal Jn|302.4|1|30 00:25|30 00:30|30 01:08|30 01:33
46|AD|Adoni|354.7|3|30 01:13|30 01:15|30 02:07|30 02:13
51|MALM|Manthralayam Road|395.5|2|30 02:03|30 02:05|30 02:32|30 02:39
55|RC|Raichur|424.4|2|30 02:43|30 02:45|30 03:01|30 03:06
63|YG|Yadgir|493.1|2|30 03:38|30 03:40|30 03:53|30 04:01
68|WADI|Wadi Jn|532.3|4|30 04:40|30 04:45|30 04:53|30 05:00
72|KLBG|Kalaburagi|568.9|3|30 05:17|30 05:20|30 05:47|30 05:54
86|SUR|Solapur Jn|682|4|30 07:10|30 07:15|30 07:45|30 08:02
96|KWV|Kurduvadi Jn|760.9|2|30 08:18|30 08:20|30 09:02|30 09:16
108|DD|Daund Jn|869.1|3|30 10:00|30 10:05|30 10:47|
117|ANG|Ahilyanagar|953.2|2|30 11:27|30 11:30|30 12:13|
126|BAP|Belapur|1020.6|1|30 12:38|30 12:40|30 13:10|30 13:12
131|KPG|Kopargaon|1064.9|1|30 13:37|30 13:40|30 14:02|30 14:05
135|MMR|Manmad Jn|1107.1|2|30 14:50|30 14:55|30 15:04|30 15:09
154|JL|Jalgaon Jn|1267.3|3|30 16:40|30 16:42|30 17:13|30 17:15
157|BSL|Bhusaval Jn|1291.3|6|30 17:10|30 17:15|30 17:39|30 17:44
163|BAU|Burhanpur|1345.9|2|30 18:03|30 18:05|30 18:39|30 18:41
173|KNW|Khandwa Jn|1414.9|4|30 19:17|30 19:20|30 19:38|30 19:41
198|ET|Itarsi Jn|1598.4|1|30 21:20|30 21:25|30 22:24|30 22:29
210|BPL|Bhopal Jn|1690.3|3|30 23:00|30 23:05|31 00:20|31 00:25
230|BINA|Bina Jn|1828.9|5|31 01:08|31 01:10|31 02:26|31 02:28
249|VGLJ|Veerangana Lakshmibai Jhansi|1982.2||31 02:50|31 02:58|31 04:12|31 04:20
261|GWL|Gwalior Jn|2079.8|2|31 04:05|31 04:07|31 05:29|31 05:31
275|AGC|Agra Cantt Jn|2197.9|3|31 05:35|31 05:40|31 07:01|31 07:06
283|MTJ|Mathura Jn|2251.6|2|31 06:20|31 06:25|31 07:48|31 07:53
302|NZM|Hazrat Nizamuddin Jn|2385.5|2|31 08:33|31 08:35|31 10:01|31 10:03
306|NDLS|New Delhi|2392.8|7|31 09:00||31 10:19|`;

const at = (t: string) => (t ? `2026-12-${t.replace(" ", "T")}:00+05:30` : undefined);
const gap = (plan?: string, real?: string) => (plan && real ? Math.round((Date.parse(real) - Date.parse(plan)) / 60000) : undefined);
const train = {
  number: "12627", name: "Karnataka Express", source: { name: "KSR Bengaluru" }, destination: { name: "New Delhi" },
  distance: 2392.8, runDays: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
};

export function sample(live: boolean) {
  const route = stops.split("\n").map((line) => {
    const [seq, stationCode, stationName, km, platform, a, d, realA, realD] = line.split("|");
    const base = { sequence: +seq, distance: +km, platform: platform || undefined };
    const day = (t: string) => (t ? +t.slice(0, 2) - 28 : undefined);
    if (!live) return { ...base, station: { code: stationCode, name: stationName }, arrival: a.slice(3) || undefined, arrivalDay: day(a), departure: d.slice(3) || undefined, departureDay: day(d) };
    const [scheduledArrival, scheduledDeparture, actualArrival, actualDeparture] = [a, d, realA, realD].map(at);
    return {
      ...base, stationCode, stationName, status: +seq <= 117 ? "departed" : "upcoming", scheduledArrival, scheduledDeparture, actualArrival, actualDeparture,
      delayArrival: gap(scheduledArrival, actualArrival), delayDeparture: gap(scheduledDeparture, actualDeparture),
    };
  });
  if (!live) return { sample: true, train, route };
  return {
    sample: true, train, route, status: "running", isLive: true, lastUpdatedAt: "2026-12-30T12:32:00+05:30", delayMinutes: 46, exceptions: [],
    currentLocation: { stationName: "Ahilyanagar", sequence: 117, status: "departed", distanceFromOriginKm: 976, delayMinutes: 46 },
  };
}
