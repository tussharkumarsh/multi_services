import { ServicePage, serviceMeta } from "@/components/service-page";
import { HolidaysTool } from "@/components/tools/holidays";

export const metadata = serviceMeta("holidays");

export default function Page() {
  return <ServicePage slug="holidays"><HolidaysTool /></ServicePage>;
}
