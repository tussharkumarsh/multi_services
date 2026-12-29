import { ServicePage, serviceMeta } from "@/components/service-page";
import { GoldTool } from "@/components/tools/gold";

export const metadata = serviceMeta("gold-silver-rate");

export default function Page() {
  return <ServicePage slug="gold-silver-rate"><GoldTool /></ServicePage>;
}
