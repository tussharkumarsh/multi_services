import { ServicePage, serviceMeta } from "@/components/service-page";
import { NearbyTool } from "@/components/tools/nearby";

export const metadata = serviceMeta("nearby");

export default function Page() {
  return <ServicePage slug="nearby"><NearbyTool /></ServicePage>;
}
