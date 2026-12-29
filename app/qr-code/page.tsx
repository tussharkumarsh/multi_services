import { ServicePage, serviceMeta } from "@/components/service-page";
import { QrTool } from "@/components/tools/qr";

export const metadata = serviceMeta("qr-code");

export default function Page() {
  return <ServicePage slug="qr-code"><QrTool /></ServicePage>;
}
