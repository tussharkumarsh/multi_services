import { ServicePage, serviceMeta } from "@/components/service-page";
import { CalculatorTool } from "@/components/tools/calculator";

export const metadata = serviceMeta("calculator");

export default function Page() {
  return <ServicePage slug="calculator"><CalculatorTool /></ServicePage>;
}
