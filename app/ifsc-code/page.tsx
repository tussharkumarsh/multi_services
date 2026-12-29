import { ServicePage, serviceMeta } from "@/components/service-page";
import { IfscTool } from "@/components/tools/ifsc";

export const metadata = serviceMeta("ifsc-code");

export default function Page() {
  return <ServicePage slug="ifsc-code"><IfscTool /></ServicePage>;
}
