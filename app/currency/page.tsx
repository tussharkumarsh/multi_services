import { ServicePage, serviceMeta } from "@/components/service-page";
import { CurrencyTool } from "@/components/tools/currency";

export const metadata = serviceMeta("currency");

export default function Page() {
  return <ServicePage slug="currency"><CurrencyTool /></ServicePage>;
}
