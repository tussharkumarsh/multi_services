import { ServicePage, serviceMeta } from "@/components/service-page";
import { PinTool } from "@/components/tools/pin";

export const metadata = serviceMeta("pin-code");

export default function Page() {
  return <ServicePage slug="pin-code"><PinTool /></ServicePage>;
}
