import { ServicePage, serviceMeta } from "@/components/service-page";
import { MandiTool } from "@/components/tools/mandi";

export const metadata = serviceMeta("mandi-bhav");

export default function Page() {
  return <ServicePage slug="mandi-bhav"><MandiTool /></ServicePage>;
}
