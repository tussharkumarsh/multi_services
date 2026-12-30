import { getJson } from "./api";

type Next = { summary: { symbol_code: string }; details?: { precipitation_amount?: number } };
export type Step = {
  time: string;
  data: {
    instant: { details: { air_temperature: number; relative_humidity: number; wind_speed: number } };
    next_1_hours?: Next; next_6_hours?: Next; next_12_hours?: Next;
  };
};

const sky: [RegExp, string, string][] = [
  [/thunder/, "⛈️", "Aandhi-toofan"], [/sleet/, "🌨️", "Ole ya barfili baarish"], [/snow/, "❄️", "Barfbaari"],
  [/heavyrain/, "🌧️", "Tez baarish"], [/rain/, "🌦️", "Baarish"], [/fog/, "🌫️", "Kohra"],
  [/partlycloudy/, "⛅", "Halke baadal"], [/cloudy/, "☁️", "Baadal"], [/fair/, "🌤️", "Zyadatar saaf"], [/clearsky/, "☀️", "Saaf aasmaan"],
];
export const look = (code = "") => sky.find(([re]) => re.test(code)) ?? [/./, "", ""];
export const symbol = (s: Step) => (s.data.next_1_hours ?? s.data.next_6_hours ?? s.data.next_12_hours)?.summary.symbol_code;
export const temp = (s: Step) => s.data.instant.details.air_temperature;

/** Hourly forecast from MET Norway, starting now. */
export async function forecast(lat: number, lon: number, signal: AbortSignal) {
  const f = await getJson<{ properties: { timeseries: Step[] } }>(
    `https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${lat.toFixed(3)}&lon=${lon.toFixed(3)}`, signal);
  return f.properties.timeseries;
}
