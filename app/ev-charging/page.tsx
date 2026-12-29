import { ServicePage, serviceMeta } from "@/components/service-page";
import { EvTool } from "@/components/tools/ev";

export const metadata = serviceMeta("ev-charging");

export default function Page() {
  return <ServicePage slug="ev-charging"><EvTool /></ServicePage>;
}
