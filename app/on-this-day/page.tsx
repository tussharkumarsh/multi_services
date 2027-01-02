import { ServicePage, serviceMeta } from "@/components/service-page";
import { HistoryTool } from "@/components/tools/history";

export const metadata = serviceMeta("on-this-day");

export default function Page() {
  return <ServicePage slug="on-this-day"><HistoryTool /></ServicePage>;
}
