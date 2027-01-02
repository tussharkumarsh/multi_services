import { ServicePage, serviceMeta } from "@/components/service-page";
import { HsnTool } from "@/components/tools/hsn";

export const metadata = serviceMeta("hsn-code");

export default function Page() {
  return <ServicePage slug="hsn-code"><HsnTool /></ServicePage>;
}
