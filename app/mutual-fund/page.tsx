import { ServicePage, serviceMeta } from "@/components/service-page";
import { FundTool } from "@/components/tools/fund";

export const metadata = serviceMeta("mutual-fund");

export default function Page() {
  return <ServicePage slug="mutual-fund"><FundTool /></ServicePage>;
}
