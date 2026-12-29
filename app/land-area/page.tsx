import { ServicePage, serviceMeta } from "@/components/service-page";
import { LandTool } from "@/components/tools/land";

export const metadata = serviceMeta("land-area");

export default function Page() {
  return <ServicePage slug="land-area"><LandTool /></ServicePage>;
}
