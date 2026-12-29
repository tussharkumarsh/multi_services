import { ServicePage, serviceMeta } from "@/components/service-page";
import { EarthquakesTool } from "@/components/tools/earthquakes";

export const metadata = serviceMeta("earthquakes");

export default function Page() {
  return <ServicePage slug="earthquakes"><EarthquakesTool /></ServicePage>;
}
