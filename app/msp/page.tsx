import { ServicePage, serviceMeta } from "@/components/service-page";
import { MspTool } from "@/components/tools/msp";

export const metadata = serviceMeta("msp");

export default function Page() {
  return <ServicePage slug="msp"><MspTool /></ServicePage>;
}
