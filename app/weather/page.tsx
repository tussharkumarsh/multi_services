import { ServicePage, serviceMeta } from "@/components/service-page";
import { WeatherTool } from "@/components/tools/weather";

export const metadata = serviceMeta("weather");

export default function Page() {
  return <ServicePage slug="weather"><WeatherTool /></ServicePage>;
}
