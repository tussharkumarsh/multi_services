import { ServicePage, serviceMeta } from "@/components/service-page";
import { PanchangTool } from "@/components/tools/panchang";

export const metadata = serviceMeta("panchang");

export default function Page() {
  return <ServicePage slug="panchang"><PanchangTool /></ServicePage>;
}
