import { ServicePage, serviceMeta } from "@/components/service-page";
import { SunTool } from "@/components/tools/sun";

export const metadata = serviceMeta("sunrise");

export default function Page() {
  return <ServicePage slug="sunrise"><SunTool /></ServicePage>;
}
